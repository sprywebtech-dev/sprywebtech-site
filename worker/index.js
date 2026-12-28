/**
 * worker/index.js
 * ---------------------------------------------------------------------------
 * Cloudflare Worker for sprywebtech.com (same pattern as the ACR site).
 *
 * Every page, image and file is served straight from the static build (dist/)
 * by Cloudflare. This Worker only runs for the paths listed in
 * `assets.run_worker_first` in wrangler.jsonc:
 *
 *   /forms/*  →  the form handler
 *
 * FORM HANDLER (POST /forms/submit/)
 *   1. Spam checks: honeypot field, minimum fill time, Cloudflare Turnstile, known form name,
 *      per-IP rate limit.
 *   2. Validates the email address and the form's required fields.
 *   3. Emails the lead through Brevo's API (FORM_RECIPIENTS secret).
 *   4. Saves every lead to the D1 database "sprywebtech-leads" (table `leads`),
 *      so a lead is never lost even if the email fails.
 *   5. Replies with JSON (JavaScript forms) or redirects (no-JS fallback) to
 *      the form's `redirect_to` page or /thank-you/.
 *
 * SETTINGS
 *   Secrets (`npx wrangler secret put NAME`, or Cloudflare dashboard → Worker →
 *   Settings → Variables and Secrets):
 *     BREVO_API_KEY     Brevo API key (xkeysib-...)
 *     FORM_RECIPIENTS   comma-separated addresses that receive leads
 *     TURNSTILE_SECRET  secret key of the Turnstile widget
 *   Plain variables (wrangler.jsonc → vars): FROM_EMAIL, FROM_NAME, SUBJECT,
 *     TURNSTILE_HOSTNAMES  comma-separated hostnames the forms may be sent from. Empty = Turnstile off.
 *       Set = on, and it fails closed: a missing/empty TURNSTILE_SECRET rejects every lead.
 * ---------------------------------------------------------------------------
 */

/** Fields allowed in the email, in display order, with friendly labels. */
const FIELD_LABELS = {
  form_name: 'Form',
  name: 'Name',
  first_name: 'First Name',
  last_name: 'Last Name',
  company: 'Company / Organization',
  email: 'Email',
  phone: 'Phone',
  service: 'How can we help you?',
  services: 'Services Wanted',
  details: 'Details',
  message: 'Message',
  page_url: 'Submitted From Page',
};

/** Fields that must not be empty, per form (form_name values from src/components). */
const REQUIRED = {
  'Quick Quote': ['name', 'email', 'services'],
  'Footer Contact Form': ['name', 'email', 'message'],
  'Free Consultation Request': ['first_name', 'email', 'message'],
  'Local SEO Guide Download': ['first_name', 'email'],
  'Portfolio Page Contact Form': ['name', 'email', 'message'],
};

const MIN_SECONDS = 3; // reject forms completed faster than this
const RATE_LIMIT = 5; // max leads per IP...
const RATE_WINDOW = 600; // ...within this many seconds (10 minutes)
const THANK_YOU = '/thank-you/';
const TURNSTILE_ACTION = 'contact'; // data-action on every Form.astro widget
const SITE = 'sprywebtech.com';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/forms/submit/' || url.pathname === '/forms/submit') {
      return handleForm(request, env);
    }
    // Anything else under /forms/ does not exist: the static assets answer with the 404 page.
    return env.ASSETS.fetch(request);
  },
};

// ---------------------------------------------------------------------------

async function handleForm(request, env) {
  const wantsJson = (request.headers.get('Accept') || '').includes('application/json');
  let successUrl = THANK_YOU;
  const respond = (ok, message, status = 200) => {
    if (wantsJson) {
      return new Response(JSON.stringify({ ok, message }), {
        status,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
      });
    }
    if (ok) return new Response(null, { status: 303, headers: { Location: successUrl } });
    return new Response(
      '<!doctype html><meta charset="utf-8"><title>Form error</title>' +
        '<p style="font-family:sans-serif;max-width:40rem;margin:4rem auto">' +
        escapeHtml(message) +
        ' <a href="javascript:history.back()">Go back</a>.</p>',
      { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
    );
  };

  if (request.method !== 'POST') {
    return new Response('Method not allowed.', { status: 405, headers: { Allow: 'POST' } });
  }

  let form;
  try {
    form = await request.formData();
  } catch {
    return respond(false, 'Invalid form submission.', 400);
  }
  const field = (k) => {
    const v = form.get(k);
    return typeof v === 'string' ? v : '';
  };

  // Where a no-JS visitor goes after success: same-site paths only.
  const redirectTo = field('redirect_to');
  if (/^\/[a-z0-9\-/]*$/i.test(redirectTo) && !redirectTo.startsWith('//')) successUrl = redirectTo;

  // --- Spam checks ----------------------------------------------------------
  // 1. Honeypot: bots fill every field. Pretend success so they don't retry.
  if (field('swt_hp')) return respond(true, 'Thank you!');

  // 2. Minimum time on form.
  const now = Math.floor(Date.now() / 1000);
  const started = parseInt(field('started_at'), 10) || 0;
  if (started > 0 && now - started < MIN_SECONDS) return respond(true, 'Thank you!');

  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';

  // 3. Cloudflare Turnstile. The site's script always sends the start time, so a post without it is not from a form.
  if ((env.TURNSTILE_HOSTNAMES || '').trim() && (!started || !(await verifyTurnstile(env, field('cf-turnstile-response'), ip)))) {
    return respond(false, 'We could not confirm you are not a robot. Please reload the page and try again.', 403);
  }

  // 4. Only the site's own forms.
  if (!Object.hasOwn(REQUIRED, clean(field('form_name')))) return respond(false, 'Invalid form submission.', 400);

  // 5. Rate limit per IP, counted from the leads already saved in D1.
  if (env.DB) {
    try {
      const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM leads WHERE ip = ? AND created_at > ?')
        .bind(ip, now - RATE_WINDOW)
        .first();
      if (row && row.n >= RATE_LIMIT) {
        return respond(false, 'Too many submissions. Please wait a few minutes.', 429);
      }
    } catch (err) {
      console.error('[SWT forms] Rate-limit check failed:', err);
    }
  }

  // --- Collect & validate ---------------------------------------------------
  const data = {};
  for (const key of Object.keys(FIELD_LABELS)) {
    // Checkbox groups send the same name several times.
    const values = form.getAll(key).filter((v) => typeof v === 'string').map((v) => clean(v)).filter(Boolean);
    if (values.length) data[key] = values.join(', ');
  }

  const formName = data.form_name;
  for (const req of REQUIRED[formName]) {
    if (!data[req]) return respond(false, 'Please fill in all required fields.', 422);
  }
  if (!isEmail(data.email || '')) {
    return respond(false, 'Please enter a valid email address.', 422);
  }

  // --- Email through Brevo --------------------------------------------------
  const lines = Object.entries(FIELD_LABELS)
    .filter(([key]) => data[key])
    .map(([key, label]) => `${label}:\n${data[key]}\n`);
  const submitted = new Date().toLocaleString('en-US', { timeZone: 'America/Chicago', timeZoneName: 'short' });
  lines.push(`Submitted: ${submitted}`, `IP Address: ${ip}`);
  const body = `A new lead was submitted on ${SITE}.\n\n${lines.join('\n')}`;

  const recipients = (env.FORM_RECIPIENTS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(isEmail);
  const replyName = (data.name || `${data.first_name || ''} ${data.last_name || ''}`).trim();

  let sent = false;
  if (!recipients.length) {
    console.error('[SWT forms] FORM_RECIPIENTS is not set; lead saved to D1 only.');
  } else if (!env.BREVO_API_KEY) {
    console.error('[SWT forms] BREVO_API_KEY is not set; lead saved to D1 only.');
  } else {
    sent = await sendViaBrevo(env, {
      recipients,
      subject: `${env.SUBJECT || 'New Lead - Spry Web Tech'} (${formName})`,
      body,
      replyTo: data.email,
      replyName,
    });
  }

  // --- Save to D1 -----------------------------------------------------------
  let stored = false;
  if (env.DB) {
    try {
      await env.DB.prepare(
        `INSERT INTO leads (created_at, form_name, name, first_name, last_name, company, email, phone,
           service, services, details, message, page_url, ip, email_sent)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
        .bind(
          now,
          formName,
          data.name || null,
          data.first_name || null,
          data.last_name || null,
          data.company || null,
          data.email,
          data.phone || null,
          data.service || null,
          data.services || null,
          data.details || null,
          data.message || null,
          data.page_url || null,
          ip,
          sent ? 1 : 0,
        )
        .run();
      stored = true;
    } catch (err) {
      console.error('[SWT forms] Could not save lead to D1:', err);
    }
  }

  if (!sent && !stored) {
    console.error('[SWT forms] Could not email or store a submission from', ip);
    return respond(false, 'Sorry, your message could not be sent.', 500);
  }
  return respond(true, 'Thank you! Your message has been received.');
}

/** Send a plain-text email with Brevo's transactional API. */
async function sendViaBrevo(env, { recipients, subject, body, replyTo, replyName }) {
  const replyToObj = { email: replyTo };
  if (replyName) replyToObj.name = replyName;
  try {
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': env.BREVO_API_KEY,
      },
      body: JSON.stringify({
        sender: {
          name: env.FROM_NAME || 'Spry Web Tech Website',
          email: env.FROM_EMAIL || 'noreply@sprywebtech.com',
        },
        to: recipients.map((email) => ({ email })),
        replyTo: replyToObj,
        subject,
        textContent: body,
      }),
    });
    if (res.ok) return true;
    console.error('[SWT forms] Brevo send failed:', res.status, await res.text());
  } catch (err) {
    console.error('[SWT forms] Brevo request error:', err);
  }
  return false;
}

/**
 * Check a Turnstile token with Cloudflare's siteverify API. True only when the token is valid, came from a
 * Form.astro widget (action) and from one of TURNSTILE_HOSTNAMES. Any error counts as a failure.
 */
async function verifyTurnstile(env, token, ip) {
  const hostnames = new Set(
    (env.TURNSTILE_HOSTNAMES || '')
      .split(',')
      .map((h) => h.trim())
      .filter(Boolean),
  );
  if (!env.TURNSTILE_SECRET) {
    console.error('[SWT forms] TURNSTILE_HOSTNAMES is set but TURNSTILE_SECRET is missing or empty; rejecting submission.');
    return false;
  }
  if (!token || token.length > 2048) return false;

  let result;
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      signal: AbortSignal.timeout(10_000),
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token, remoteip: ip }),
    });
    if (!res.ok) throw new Error(`siteverify HTTP ${res.status}`);
    result = await res.json();
  } catch (err) {
    console.error('[SWT forms] Turnstile siteverify failed:', err);
    return false;
  }
  // Cloudflare's always-pass test keys (local testing only) return no action and hostname "example.com".
  const actionOk = result.action === TURNSTILE_ACTION || result.metadata?.result_with_testing_key === true;
  if (result.success === true && actionOk && hostnames.has(result.hostname)) return true;
  console.warn(
    '[SWT forms] Turnstile rejected:',
    JSON.stringify({ success: result.success, errors: result['error-codes'], action: result.action, hostname: result.hostname }),
  );
  return false;
}

/** Remove control characters (keep newlines/tabs), trim, cap length. */
function clean(value, max = 5000) {
  return value.replace(/[^\P{Cc}\n\t]/gu, '').trim().slice(0, max);
}

function isEmail(s) {
  return /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]{2,}$/.test(s) && s.length <= 254;
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

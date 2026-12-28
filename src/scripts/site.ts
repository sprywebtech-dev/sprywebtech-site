/**
 * Site behavior: header menu, popups, forms, FAQ accordions and entrance animations.
 * Bundled by Astro from BaseLayout. Scroll motion lives in motion.ts.
 */
import { initMotion } from './motion';

const lock = (on: boolean) => document.dispatchEvent(new CustomEvent('swt:lock', { detail: on }));

/* ---------------- Header menu ---------------- */
function initMenu() {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  if (!header) return;
  const toggle = header.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const nav = header.querySelector<HTMLElement>('[data-menu]');

  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    header.classList.toggle('is-open', open);
    lock(open);
  });

  // The bar gets a backdrop after scrolling, and slides away while reading down the page.
  let last = scrollY;
  const onScroll = () => {
    header.classList.toggle('is-scrolled', scrollY > 30);
    if (Math.abs(scrollY - last) > 6) {
      header.classList.toggle('is-hidden', scrollY > last && scrollY > 500 && !header.contains(document.activeElement));
      last = scrollY;
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
  onScroll();

  header.querySelectorAll<HTMLButtonElement>('[data-submenu-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      btn.closest('li')?.classList.toggle('is-open', open);
    });
  });

  // Close menus with Escape or a click outside.
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    header.querySelectorAll('[aria-expanded="true"]').forEach((el) => el.setAttribute('aria-expanded', 'false'));
    if (header.classList.contains('is-open')) lock(false);
    header.classList.remove('is-open');
    header.querySelectorAll('.is-open').forEach((el) => el.classList.remove('is-open'));
  });
  document.addEventListener('click', (e) => {
    if (nav && !header.contains(e.target as Node)) {
      header.querySelectorAll('li.is-open').forEach((li) => {
        li.classList.remove('is-open');
        li.querySelector('[data-submenu-toggle]')?.setAttribute('aria-expanded', 'false');
      });
    }
  });
}

/* ---------------- Popups (native <dialog>) ---------------- */
function openPopup(id: string) {
  const dialog = document.getElementById(`popup-${id}`) as HTMLDialogElement | null;
  if (!dialog || dialog.open) return;
  if (dialog.dataset.modal === 'false') dialog.show();
  else dialog.showModal();
  lock(true);
}

function initPopups() {
  document.addEventListener('click', (e) => {
    const trigger = (e.target as HTMLElement).closest<HTMLElement>('[data-popup]');
    if (trigger) {
      e.preventDefault();
      openPopup(trigger.dataset.popup!);
      return;
    }
  });

  document.querySelectorAll<HTMLDialogElement>('dialog.popup').forEach((dialog) => {
    dialog.querySelector('[data-popup-close]')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => lock(false));
    // Click on the dimmed backdrop closes the popup.
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  });

  // Guide slide-in: shown when a visitor scrolls 90% down a page, at most twice per session.
  const slideIn = document.getElementById('popup-guide-slide');
  if (slideIn) {
    const key = 'swt-guide-slide-count';
    const shown = () => Number(sessionStorage.getItem(key) || 0);
    let done = shown() >= 2;
    const onScroll = () => {
      if (done) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= 0.9) {
        done = true;
        sessionStorage.setItem(key, String(shown() + 1));
        openPopup('guide-slide');
        window.removeEventListener('scroll', onScroll);
      }
    };
    if (!done) window.addEventListener('scroll', onScroll, { passive: true });
  }
}

/* ---------------- Forms ----------------
 * Every form posts to /forms/submit/, the Cloudflare Worker in worker/index.js, which emails the lead
 * through Brevo and saves it to D1. Here the form is sent in the background and the result is shown
 * inline (or the visitor is sent to the form's data-redirect page). `started_at` lets the Worker
 * reject bots that submit instantly.
 * In `astro dev` there is no Worker, so submissions are simulated. Use `npm run preview:worker`
 * to test the real handler locally.
 *
 * Cloudflare Turnstile: its script is NOT loaded with the page (there are forms in every footer). It loads
 * the first time a visitor focuses or touches a form, then renders one widget per form. The token goes with
 * the form as `cf-turnstile-response` and worker/index.js verifies it. Tokens are single-use, so a form's
 * widget is reset after every send. */
type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id: string) => void;
  getResponse: (id: string) => string | undefined;
};
const tsWindow = window as Window & { turnstile?: TurnstileApi };
const widgets = new Map<HTMLFormElement, { id?: string; waiters: ((token: string) => void)[] }>();
let turnstileScript: Promise<void> | undefined;
const usesTurnstile = (form: HTMLFormElement) => !!form.querySelector('[data-turnstile]');
const turnstileForms = () =>
  [...document.querySelectorAll<HTMLFormElement>('form[data-form-name]')].filter(usesTurnstile);

function loadTurnstile(): Promise<void> {
  turnstileScript ??= new Promise<void>((resolve, reject) => {
    if (tsWindow.turnstile) return resolve();
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      turnstileScript = undefined; // allow a retry
      reject(new Error('Could not load the spam check.'));
    };
    document.head.appendChild(s);
  }).then(() => turnstileForms().forEach(renderWidget));
  return turnstileScript;
}

function renderWidget(form: HTMLFormElement) {
  const slot = form.querySelector<HTMLElement>('[data-turnstile]');
  const entry = widgets.get(form) ?? { waiters: [] };
  widgets.set(form, entry);
  if (!slot || entry.id !== undefined || !tsWindow.turnstile) return;
  entry.id = tsWindow.turnstile.render(slot, {
    sitekey: slot.dataset.sitekey,
    action: slot.dataset.action,
    appearance: 'interaction-only',
    size: 'flexible',
    callback: (token: string) => entry.waiters.splice(0).forEach((resolve) => resolve(token)),
  });
}

/** Resolve with a fresh Turnstile token for this form (waits for the check to finish). */
async function getToken(form: HTMLFormElement): Promise<string> {
  await loadTurnstile();
  const entry = widgets.get(form);
  if (!entry || entry.id === undefined) throw new Error('Could not load the spam check.');
  const now = tsWindow.turnstile?.getResponse(entry.id);
  if (now) return now;
  return new Promise<string>((resolve, reject) => {
    const done = (token: string) => {
      clearTimeout(timer);
      resolve(token);
    };
    const timer = setTimeout(() => {
      entry.waiters = entry.waiters.filter((w) => w !== done);
      reject(new Error('The spam check did not finish.'));
    }, 60_000);
    entry.waiters.push(done);
  });
}

function resetWidget(form: HTMLFormElement) {
  const id = widgets.get(form)?.id;
  if (id !== undefined) tsWindow.turnstile?.reset(id);
}

function showMessage(form: HTMLFormElement, text: string, type: 'success' | 'error') {
  form.querySelector('.form__message')?.remove();
  const node = document.createElement('div');
  node.className = `form__message form__message--${type}`;
  node.setAttribute('role', type === 'error' ? 'alert' : 'status');
  node.textContent = text;
  form.append(node);
}

function stampStart(form: HTMLFormElement) {
  const startedAt = form.querySelector<HTMLInputElement>('[data-started-at]');
  if (startedAt) startedAt.value = String(Math.floor(Date.now() / 1000));
}

async function submit(form: HTMLFormElement) {
  if (import.meta.env.DEV) {
    console.warn('[forms] Dev server: no Worker here, simulating success.', Object.fromEntries(new FormData(form)));
    return;
  }
  const body = new FormData(form);
  if (usesTurnstile(form)) body.set('cf-turnstile-response', await getToken(form));
  let res: Response;
  try {
    res = await fetch(form.action, { method: 'POST', body, headers: { Accept: 'application/json' } });
  } catch {
    throw new Error('Network error.');
  } finally {
    resetWidget(form); // a token can only be used once
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) throw new Error(data.message || 'Something went wrong.');
}

function initForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-form-name]').forEach((form) => {
    stampStart(form);
    const pageUrl = form.querySelector<HTMLInputElement>('[data-page-url]');
    if (pageUrl) pageUrl.value = location.pathname;
    if (usesTurnstile(form) && !import.meta.env.DEV) {
      const start = () => loadTurnstile().catch(() => {});
      form.addEventListener('focusin', start, { once: true });
      form.addEventListener('pointerdown', start, { once: true });
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      form.querySelector('.form__message')?.remove();
      // At least one box must be checked in a required checkbox group.
      for (const group of form.querySelectorAll<HTMLFieldSetElement>('fieldset[data-required]')) {
        if (!group.querySelector('input:checked')) {
          showMessage(form, `Please choose at least one option for "${group.dataset.label}".`, 'error');
          group.querySelector('input')?.focus();
          return;
        }
      }
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      button?.setAttribute('disabled', '');
      form.setAttribute('aria-busy', 'true');
      try {
        await submit(form);
        (window as any).zaraz?.track('generate_lead', { form_name: form.dataset.formName }); // GA4 via Cloudflare Zaraz
        if (form.dataset.redirect) {
          window.location.href = form.dataset.redirect;
          return;
        }
        form.reset();
        stampStart(form);
        showMessage(form, form.dataset.success || 'Your message has been received!', 'success');
      } catch (err) {
        showMessage(form, `${(err as Error).message} Please try again, email info@sprywebtech.com or call (563) 279-4361.`, 'error');
      } finally {
        button?.removeAttribute('disabled');
        form.removeAttribute('aria-busy');
      }
    });
  });
}

/* ---------------- Service rows (homepage): one open at a time ---------------- */
function initRows() {
  document.querySelectorAll<HTMLElement>('[data-rows]').forEach((root) => {
    const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-row-button]')];
    const set = (btn: HTMLButtonElement, open: boolean) => {
      btn.setAttribute('aria-expanded', String(open));
      document.getElementById(btn.getAttribute('aria-controls')!)?.toggleAttribute('inert', !open);
    };
    buttons.forEach((btn, i) => {
      set(btn, i === 0);
      btn.addEventListener('click', () => {
        const open = btn.getAttribute('aria-expanded') !== 'true';
        buttons.forEach((b) => set(b, b === btn && open));
      });
    });
  });
}

/* ---------------- FAQ accordions ---------------- */
function initAccordions() {
  document.querySelectorAll<HTMLButtonElement>('[data-accordion-button]').forEach((button) => {
    const panel = document.getElementById(button.getAttribute('aria-controls')!);
    if (!panel) return;
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
    });
  });
}

/* ---------------- Entrance animations ---------------- */
function initReveal() {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-revealed'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  items.forEach((el) => io.observe(el));
}

initMenu();
initPopups();
initForms();
initAccordions();
initRows();
initReveal();
initMotion();
(window as any).__swtReady = true; // BaseLayout shows everything if this never runs

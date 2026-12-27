/**
 * Scroll motion: smooth scrolling (Lenis), heading word reveals, scroll-lit text, counters, parallax,
 * the pinned process rail, stacked work cards, drag rails, magnetic buttons and the
 * WebGL smoke background. All of it is progressive: without JavaScript, or with "reduce motion"
 * turned on, the page is complete and static.
 *
 * Hooks: data-split, data-lit, data-count, data-parallax, data-hscroll, data-stack, data-drag,
 * data-smoke.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const all = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];

/** Wraps every word of an element in <span class="word"><span>…</span></span>, keeping inline tags. */
function splitWords(el: HTMLElement) {
  let i = 0;
  const walk = (node: Node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        for (const part of child.textContent!.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { frag.append(' '); continue; }
          const outer = document.createElement('span');
          const inner = document.createElement('span');
          outer.className = 'word';
          outer.style.setProperty('--i', String(i++));
          inner.textContent = part;
          outer.append(inner);
          frag.append(outer);
        }
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && !(child as Element).matches('br, svg, img')) walk(child);
    }
  };
  walk(el);
}

function initSplit() {
  const heads = all('main h2, [data-split]').filter((el) => !el.closest('.prose, dialog, .title-in') && !el.matches('.sr-only, [data-reveal]') && !el.querySelector('a, button'));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -12% 0px' });
  heads.forEach((el) => { splitWords(el); el.classList.add('is-split'); io.observe(el); });
}

function initLit() {
  all('[data-lit]').forEach((el) => {
    splitWords(el);
    gsap.fromTo(all('.word', el), { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: 0.6 } });
  });
}

function initCounters() {
  all('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const from = Number(el.dataset.from ?? 0);
    const o = { v: from };
    gsap.to(o, { v: end, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true }, onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
  });
}

function initParallax() {
  all('[data-parallax]').forEach((el) => {
    const amount = Number(el.dataset.parallax || 60);
    gsap.fromTo(el, { y: el.closest('[data-hero]') ? 0 : amount }, { y: -amount, ease: 'none', scrollTrigger: { trigger: el.closest('section, footer') ?? el, start: el.closest('[data-hero]') ? 'top top' : 'top bottom', end: 'bottom top', scrub: true } });
  });
}

function initProcess(mm: gsap.MatchMedia) {
  mm.add('(min-width: 1024px)', () => {
    all('[data-hscroll]').forEach((root) => {
      const track = root.querySelector<HTMLElement>('[data-hscroll-track]')!;
      const bar = root.querySelector<HTMLElement>('[data-hscroll-bar]');
      const now = root.querySelector<HTMLElement>('[data-hscroll-now]');
      const count = track.children.length;
      root.classList.add('is-pinned');
      const dist = () => Math.max(0, track.scrollWidth - track.clientWidth);
      const tw = gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: root, start: 'top top', end: () => '+=' + (dist() + innerHeight * 0.35), pin: true, scrub: 0.6, invalidateOnRefresh: true,
          onUpdate: (s) => {
            if (bar) bar.style.transform = `scaleX(${s.progress})`;
            if (now) now.textContent = String(Math.min(count, Math.floor(s.progress * count) + 1)).padStart(2, '0');
          },
        },
      });
      return () => { tw.kill(); root.classList.remove('is-pinned'); };
    });
  });
}

function initStack(mm: gsap.MatchMedia) {
  mm.add('(min-width: 768px)', () => {
    all('[data-stack]').forEach((list) => {
      const items = [...list.children] as HTMLElement[];
      items.slice(0, -1).forEach((item, i) => {
        gsap.to(item.firstElementChild, { scale: 0.9, '--dim': 0.6, ease: 'none', transformOrigin: '50% 0%', scrollTrigger: { trigger: items[i + 1], start: 'top bottom', end: 'top 110px', scrub: true } });
      });
    });
  });
}

function initDrag() {
  all('[data-drag]').forEach((el) => {
    let startX = 0, startLeft = 0, down = false, moved = false;
    el.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = false; startX = e.clientX; startLeft = el.scrollLeft;
    });
    addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) { moved = true; el.classList.add('is-dragging'); }
      if (moved) el.scrollLeft = startLeft - dx;
    });
    addEventListener('pointerup', () => { down = false; el.classList.remove('is-dragging'); });
    el.addEventListener('dragstart', (e) => e.preventDefault());
    el.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  });
}

function initPointer() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  // Buttons lean slightly toward the pointer.
  all('.btn--primary').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      gsap.to(btn, { x: (e.clientX - r.left - r.width / 2) * 0.16, y: (e.clientY - r.top - r.height / 2) * 0.28, duration: 0.5, ease: 'power3.out' });
    });
    btn.addEventListener('pointerleave', () => gsap.to(btn, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' }));
  });

  // Layers in the hero drift with the pointer.
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (hero) {
    const layers = all('[data-depth]', hero).map((el) => ({ d: Number(el.dataset.depth), x: gsap.quickTo(el, 'x', { duration: 1.1, ease: 'power3.out' }), r: gsap.quickTo(el, 'rotationY', { duration: 1.1, ease: 'power3.out' }) }));
    hero.addEventListener('pointermove', (e) => {
      const px = e.clientX / innerWidth - 0.5;
      layers.forEach((l) => { l.x(px * l.d); l.r(px * l.d * 0.18); });
    });
  }
}

/** Slow blue smoke drawn on a small canvas. Falls back to the still texture image underneath. */
function initSmoke(still: boolean) {
  const canvas = document.querySelector<HTMLCanvasElement>('canvas[data-smoke]');
  const gl = canvas?.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!canvas || !gl) return;
  const frag = `precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float f(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
  void main(){vec2 u=gl_FragCoord.xy/r;vec2 p=(gl_FragCoord.xy-.5*r)/r.y*1.7;p+=m*.12;
  vec2 q=vec2(f(p+t*.05),f(p+vec2(5.2,1.3)-t*.04));vec2 w=vec2(f(p+3.*q+vec2(1.7,9.2)+t*.07),f(p+3.*q+vec2(8.3,2.8)-t*.05));float v=f(p+2.6*w);
  float side=smoothstep(.12,.95,u.x+.12*sin(t*.2));
  vec3 c=vec3(.018,.027,.06);c+=vec3(.01,.2,.92)*pow(v,2.1)*1.15*side;c+=vec3(.12,.55,1.)*pow(max(v*w.x*2.1-.42,0.),1.6)*1.5*side;c+=vec3(.0,.06,.3)*q.x*.35;
  c*=.55+.45*smoothstep(0.,.35,u.y);c=mix(vec3(.0196,.0275,.0588),c,smoothstep(0.,.3,u.y));c+=(h(gl_FragCoord.xy+t)-.5)*.016;gl_FragColor=vec4(c,1.);}`;
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, frag));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(prog, 0, 'a');
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const ur = gl.getUniformLocation(prog, 'r'), ut = gl.getUniformLocation(prog, 't'), um = gl.getUniformLocation(prog, 'm');
  const mouse = { x: 0, y: 0 };
  let last = 0;
  const draw = (ms: number) => { gl.uniform1f(ut, 20 + ms / 1000); gl.uniform2f(um, mouse.x, mouse.y); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  // Drawn at about a third of the screen resolution: smoke is soft, so nobody can tell, and it stays cheap.
  const size = () => {
    const scale = Math.min(0.42, 640 / canvas.clientWidth);
    canvas.width = Math.max(2, Math.round(canvas.clientWidth * scale));
    canvas.height = Math.max(2, Math.round(canvas.clientHeight * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(ur, canvas.width, canvas.height);
    draw(last);
  };
  size();
  canvas.classList.add('is-live');
  addEventListener('resize', size);
  if (still) return;
  addEventListener('pointermove', (e) => { gsap.to(mouse, { x: e.clientX / innerWidth - 0.5, y: 0.5 - e.clientY / innerHeight, duration: 2, overwrite: true }); }, { passive: true });
  let raf = 0;
  const loop = (ms: number) => { if (ms - last > 32) { last = ms; draw(ms); } raf = requestAnimationFrame(loop); };
  new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(loop); }).observe(canvas);
}

export function initMotion() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  initSmoke(reduce);
  initDrag();
  if (reduce) return;

  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -100 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  // Popups and the phone menu hold the page still while they are open.
  document.addEventListener('swt:lock', (e) => ((e as CustomEvent<boolean>).detail ? lenis.stop() : lenis.start()));

  const mm = gsap.matchMedia();
  initSplit();
  initLit();
  initProcess(mm);
  initStack(mm);
  initCounters();
  initParallax();
  initPointer();
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  // Anything that changes the page height (service rows, "Read more", late images) moves the pinned sections.
  let height = document.body.scrollHeight, timer = 0;
  new ResizeObserver(() => {
    const now = document.body.scrollHeight;
    if (Math.abs(now - height) < 2) return;
    height = now;
    clearTimeout(timer);
    timer = window.setTimeout(() => { ScrollTrigger.refresh(); height = document.body.scrollHeight; }, 200);
  }).observe(document.body);
}

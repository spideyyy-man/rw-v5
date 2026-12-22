/* 3D campus tour: the place where the real tour will go.
 * When it exists, set data-tour-src on #campus-tour-mount (src/pages/campus-tour.html) to an ES module URL, e.g.
 * "../tour/main.js" (resolved against this file), and rebuild. The module exports `default async function mount(el)`: it fills `el`, and must
 * bring its own keyboard controls, a reduced-motion mode and a text alternative. If it fails, the placeholder stays.
 */
import { gsap, ScrollTrigger, film, MQ } from './motion.js';

const mount = document.getElementById('campus-tour-mount'), waiting = document.querySelector('[data-tour-placeholder]');
if (mount.dataset.tourSrc) {
  try { await (await import(mount.dataset.tourSrc)).default(mount); waiting.hidden = true; }
  catch (e) { console.error('Campus tour did not start:', e); mount.replaceChildren(); }
}

// The mark set out like a drawing: guide lines first, then each stroke.
gsap.matchMedia().add(MQ.motion, () => {
  gsap.timeline({ defaults: { ease: 'power2.inOut' } })
    .from('.tour__plan .guide', { drawSVG: '0%', duration: 1.1, stagger: 0.12 })
    .from('.tour__plan .line', { drawSVG: '0%', duration: 1.8, stagger: 0.22 }, 0.5);
});
// Walk in on film: scrolling plays one clip per stop, then wipes to the next.
const walk = document.querySelector('.walk'), stops = [...walk.querySelectorAll('.walk__stop')], WIPE = 0.22;
gsap.matchMedia().add(MQ.motion, () => {
  walk.classList.add('is-live');
  let trigger; const clips = [], need = (i) => { // a clip downloads only when the visitor is about to reach it
    if (!stops[i] || clips[i]) return; const c = stops[i].querySelector('canvas'); clips[i] = {};
    film(c, c.dataset.film).then((f) => { clips[i] = f; show(trigger.progress); }).catch(() => {}); // the photograph underneath stays
  };
  const show = (p) => {
    const at = p * stops.length;
    stops.forEach((s, i) => {
      const k = i ? gsap.utils.clamp(0, 1, (at - i + WIPE) / WIPE) : 1; s.style.clipPath = `inset(0 0 0 ${(1 - k) * 100}%)`; s.style.visibility = k ? '' : 'hidden';
      clips[i]?.set?.(at - i + (i ? WIPE : 0));
    });
    if (trigger?.isActive) { need(Math.floor(at)); need(Math.floor(at + 0.7)); }
  };
  trigger = ScrollTrigger.create({ trigger: '.walk__run', start: 'top top', end: 'bottom bottom', onUpdate: (s) => show(s.progress) });
  const near = ScrollTrigger.create({ trigger: walk, start: 'top 150%', once: true, onEnter: () => need(0) });
  show(trigger.progress);
  return () => { walk.classList.remove('is-live'); near.kill(); stops.forEach((s) => { s.style.clipPath = s.style.visibility = ''; }); };
});

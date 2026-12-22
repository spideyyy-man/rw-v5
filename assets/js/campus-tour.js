/* 3D campus tour: the place where the real tour will go.
 * When it exists, set data-tour-src on #campus-tour-mount (src/pages/campus-tour.html) to an ES module URL, e.g.
 * "../tour/main.js" (resolved against this file), and rebuild. The module exports `default async function mount(el)`: it fills `el`, and must
 * bring its own keyboard controls, a reduced-motion mode and a text alternative. If it fails, the placeholder stays.
 */
import { gsap, MQ } from './motion.js';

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

import { gsap } from 'gsap';

/**
 * Makes an element glitch: copies of its content are laid over it, and during a burst each copy shows
 * only a random horizontal band, shoved sideways, for a few frames. Returns the burst trigger and a cleanup.
 */
export function glitchable(target: HTMLElement, layers = 3) {
  const html = target.innerHTML;
  const slices = Array.from({ length: layers }, () => {
    const slice = document.createElement('div');
    slice.className = 'glitch-slice';
    slice.setAttribute('aria-hidden', 'true');
    slice.innerHTML = html;
    target.appendChild(slice);
    return slice;
  });

  const FRAMES = 7;
  const FRAME = 0.055;

  const burst = () => {
    const tl = gsap.timeline();
    for (let f = 0; f < FRAMES; f++) {
      tl.call(
        () => {
          slices.forEach((slice) => {
            const top = Math.random() * 88;
            const height = 3 + Math.random() * 15;
            gsap.set(slice, {
              visibility: 'visible',
              clipPath: `inset(${top}% 0 ${Math.max(0, 100 - top - height)}% 0)`,
              x: (Math.random() - 0.5) * 34,
            });
          });
          gsap.set(target, { x: (Math.random() - 0.5) * 6 });
        },
        undefined,
        f * FRAME
      );
    }
    tl.call(
      () => {
        gsap.set(slices, { visibility: 'hidden', x: 0 });
        gsap.set(target, { x: 0 });
      },
      undefined,
      FRAMES * FRAME
    );
    return tl;
  };

  return {
    burst,
    cleanup: () => slices.forEach((slice) => slice.remove()),
  };
}

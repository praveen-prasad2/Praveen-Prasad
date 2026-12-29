'use client';

import { useEffect, useRef } from 'react';
import './motion.css';

/**
 * Plays something once, the first time it comes into view. The server sends the finished state; only if the
 * element is still below the screen does this mark it `data-view="wait"`, then `"in"` on arrival. motion.css
 * decides what that looks like, so without JavaScript or with reduced motion nothing is ever hidden.
 */
export default function InView({ children, ...rest }: React.ComponentProps<'div'>) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.dataset.view = 'wait';
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.view = 'in';
        io.disconnect();
      },
      { rootMargin: '0px 0px -22% 0px' },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      delete el.dataset.view;
    };
  }, []);
  return (
    <div ref={ref} {...rest}>
      {children}
    </div>
  );
}

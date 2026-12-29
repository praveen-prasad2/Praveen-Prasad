'use client';

import Link from 'next/link';
import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { buttonClass } from './button';

const MotionLink = motion.create(Link);

type Props = {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  external?: boolean;
};

/** A button or link with a subtle pull toward the cursor. */
export default function MagneticButton({ children, variant = 'primary', className, href, onClick, type = 'button', disabled, external }: Props) {
  const ref = useRef<HTMLElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.22);
    y.set((e.clientY - r.top - r.height / 2) * 0.3);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };
  const shared = { onPointerMove: move, onPointerLeave: leave, style: { x, y }, className: buttonClass(variant, className) };

  if (href) {
    return external || href.startsWith('mailto:') ? (
      <motion.a ref={ref as React.Ref<HTMLAnchorElement>} href={href} {...(external && { target: '_blank', rel: 'noopener noreferrer' })} {...shared}>
        {children}
      </motion.a>
    ) : (
      <MotionLink ref={ref as React.Ref<HTMLAnchorElement>} href={href} {...shared}>
        {children}
      </MotionLink>
    );
  }
  return (
    <motion.button ref={ref as React.Ref<HTMLButtonElement>} type={type} onClick={onClick} disabled={disabled} {...shared}>
      {children}
    </motion.button>
  );
}

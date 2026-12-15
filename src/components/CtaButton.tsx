import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PUBLIX_APP_URL } from '../data/landingContent';
import { useFinePointer } from './MotionPrimitives';

interface PrimaryCtaProps {
  label?: string;
  size?: 'sm' | 'lg';
  className?: string;
}

export const PrimaryCtaButton: React.FC<PrimaryCtaProps> = ({
  label = 'Coba PUBLIX!',
  size = 'lg',
  className = '',
}) => {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isFinePointer = useFinePointer();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 280, damping: 20, mass: 0.4 });

  const canMagnetize = !shouldReduceMotion && isFinePointer;

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!canMagnetize || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-7, Math.min(7, offsetX * 0.18)));
    rawY.set(Math.max(-5, Math.min(5, offsetY * 0.22)));
  };

  const handleMouseLeave = () => {
    if (!canMagnetize) return;
    rawX.set(0);
    rawY.set(0);
  };

  const sizeClasses =
    size === 'sm'
      ? 'px-4 py-2 text-sm gap-2'
      : 'px-6 py-3.5 text-base gap-3';

  return (
    <motion.a
      ref={buttonRef}
      href={PUBLIX_APP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
      style={canMagnetize ? { x, y } : undefined}
      className={`group inline-flex items-center justify-center rounded-full bg-[#141414] font-semibold text-white shadow-[0_8px_24px_rgba(20,20,20,0.14)] transition-[background-color,box-shadow] duration-200 hover:bg-[#262626] hover:shadow-[0_14px_30px_rgba(20,20,20,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414] whitespace-nowrap shrink-0 will-change-transform ${sizeClasses} ${className}`}
    >
      <span>{label}</span>
      <span
        className={`inline-flex items-center justify-center rounded-full bg-white/15 transition-transform duration-200 group-hover:translate-x-0.5 ${
          size === 'sm' ? 'h-5 w-5' : 'h-6 w-6'
        }`}
        aria-hidden="true"
      >
        <ArrowRight className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
      </span>
    </motion.a>
  );
};

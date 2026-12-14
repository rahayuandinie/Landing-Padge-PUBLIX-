import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PUBLIX_APP_URL } from '../data/landingContent';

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
  const sizeClasses =
    size === 'sm'
      ? 'px-4 py-2 text-sm gap-2'
      : 'px-6 py-3.5 text-base gap-3';

  return (
    <a
      href={PUBLIX_APP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center rounded-full bg-[#141414] font-semibold text-white shadow-[0_8px_24px_rgba(20,20,20,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#262626] hover:shadow-[0_12px_28px_rgba(20,20,20,0.2)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414] whitespace-nowrap shrink-0 ${sizeClasses} ${className}`}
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
    </a>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

interface PillButtonProps {
  label: string;
  to?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

/**
 * Capsule pill CTA inspired by LeftClick's clean roll-and-slide micro-interaction,
 * styled for Deep Charcoal + Brand Sage.
 */
export function PillButton({
  label,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
}: PillButtonProps) {
  const sizeClasses = {
    sm: 'pl-4 pr-1 py-1 text-[13px] gap-2.5',
    md: 'pl-5 pr-1.5 py-1.5 text-[15px] gap-3',
    lg: 'pl-6 pr-1.5 py-1.5 text-base gap-3.5',
  }[size];

  const badgeSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-11 h-11',
  }[size];

  const iconSize = size === 'sm' ? 14 : 16;

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#6EC1A5] hover:bg-[#82D0B6] text-[#0B0E0D] font-medium'
      : 'bg-[#1A1F26] hover:bg-[#232933] text-[#F2F4F3] border border-white/10 font-medium';

  const badgeClasses =
    variant === 'primary'
      ? 'bg-[#0B0E0D] text-[#6EC1A5]'
      : 'bg-[#F2F4F3] text-[#0D0F12]';

  const inner = (
    <>
      <span className="pill-cta-label-wrap">
        <span className="pill-cta-label-primary">{label}</span>
        <span className="pill-cta-label-secondary" aria-hidden="true">
          {label}
        </span>
      </span>
      <span className={`pill-cta-arrow-wrap rounded-full shrink-0 ${badgeSizes} ${badgeClasses}`}>
        <ArrowUpRight size={iconSize} className="pill-cta-arrow-primary" />
        <ArrowUpRight size={iconSize} className="pill-cta-arrow-secondary" aria-hidden="true" />
      </span>
    </>
  );

  const baseClass = `pill-cta inline-flex items-center justify-between rounded-full transition-colors duration-200 cursor-pointer select-none whitespace-nowrap ${sizeClasses} ${variantClasses} ${className}`;

  if (to) {
    return (
      <Link to={to} onClick={onClick as any} className={baseClass}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} onClick={onClick as any} className={baseClass}>
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick as any} disabled={disabled} className={`${baseClass} disabled:opacity-50`}>
      {inner}
    </button>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'copper' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: (e?: React.MouseEvent) => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  href?: string;
  to?: string;
  title?: string;
  'aria-label'?: string;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  disabled = false,
  type = 'button',
  href,
  to,
  title,
  'aria-label': ariaLabel,
}) => {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-all duration-300 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';

  const variants: Record<string, string> = {
    primary:
      'bg-[#0E0E0E] dark:bg-white text-white dark:text-[#0E0E0E] hover:bg-[#2A2A2A] dark:hover:bg-neutral-200 focus-visible:ring-[#0E0E0E]',
    secondary:
      'bg-transparent border border-[#0E0E0E] dark:border-white text-[#0E0E0E] dark:text-white hover:bg-[#0E0E0E]/5 dark:hover:bg-white/10 focus-visible:ring-[#0E0E0E]',
    ghost:
      'bg-transparent text-[#0E0E0E] dark:text-white hover:bg-[#0E0E0E]/5 dark:hover:bg-white/5 focus-visible:ring-[#0E0E0E]',
    copper:
      'bg-gradient-to-r from-[#FFB692] to-[#B15D2E] text-white hover:opacity-90 focus-visible:ring-[#B15D2E]',
    outline:
      'border border-[#B15D2E] text-[#B15D2E] dark:text-[#FFB692] dark:border-[#FFB692] bg-transparent hover:bg-[#B15D2E]/10 focus-visible:ring-[#B15D2E]',
  };

  const sizes: Record<string, string> = {
    sm: 'px-4 py-2 text-sm rounded-full',
    md: 'px-6 py-3 text-sm rounded-full',
    lg: 'px-8 py-4 text-base rounded-full',
  };

  const disabledStyles = disabled
    ? 'opacity-50 cursor-not-allowed pointer-events-none'
    : '';

  const finalClassName = cn(baseStyles, variants[variant], sizes[size], disabledStyles, className);

  const content = children;

  if (to) {
    return (
      <Link to={to} className={finalClassName} title={title} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={finalClassName}
        title={title}
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={finalClassName}
      title={title}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
};

export default Button;

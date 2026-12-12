import { type ButtonHTMLAttributes, type ReactNode } from 'react';

interface GradientPillButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

/**
 * Signature gradient pill CTA button with static hover positioning,
 * surface illumination, and a left-to-right diagonal sheen sweep.
 */
const GradientPillButton = ({
  children,
  className = '',
  type = 'button',
  ...props
}: GradientPillButtonProps) => {
  return (
    <button
      type={type}
      className={`
        group gradient-pill-btn
        inline-flex items-center justify-center gap-2 rounded-full
        font-semibold uppercase tracking-widest text-[#D7E2EA] hover:text-white cursor-pointer
        outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B600A8]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C]
        disabled:opacity-70 disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    >
      <span aria-hidden="true" className="pill-hover-glow" />
      <span aria-hidden="true" className="pill-sheen-ambient" />
      <span aria-hidden="true" className="pill-sheen-hover" />
      <span className="relative z-10 inline-flex items-center justify-center gap-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
        {children}
      </span>
    </button>
  );
};

export default GradientPillButton;

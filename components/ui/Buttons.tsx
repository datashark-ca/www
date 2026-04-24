'use client';

import { useRef, useEffect } from 'react';

export function PrimaryButton({
  children,
  href,
  onClick,
  className = '',
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handler = (e: Event) => {
      const mouseEvent = e as unknown as MouseEvent;
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--x', `${((mouseEvent.clientX - rect.left) / rect.width) * 100}%`);
      el.style.setProperty('--y', `${((mouseEvent.clientY - rect.top) / rect.height) * 100}%`);
    };
    el.addEventListener('mousemove', handler);
    return () => el.removeEventListener('mousemove', handler);
  }, []);

  const styles =
    'relative inline-flex items-center gap-2 bg-accent text-black px-[22px] py-3 rounded-lg text-sm font-medium cursor-pointer transition-all duration-200 ease-out hover:-translate-y-px hover:shadow-[0_0_24px_rgba(0,229,255,0.35)] no-underline';

  const glowStyle: React.CSSProperties = {
    position: 'absolute',
    inset: '-1px',
    borderRadius: '9px',
    background:
      'radial-gradient(circle at var(--x, 50%) var(--y, 50%), rgba(0,229,255,0.35), transparent 70%)',
    opacity: 0,
    transition: 'opacity 220ms',
    pointerEvents: 'none',
    zIndex: -1,
    filter: 'blur(12px)',
  };

  const content = (
    <>
      {children}
      <span className="group-hover:[&>span]:opacity-100" style={glowStyle} />
    </>
  );

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={`${styles} group ${className}`}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onClick={onClick}
      className={`${styles} group ${className}`}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  href,
  onClick,
  className = '',
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}) {
  const styles =
    'inline-flex items-center gap-2 bg-transparent text-fg-primary px-[18px] py-3 rounded-lg text-sm border border-border-default cursor-pointer no-underline transition-all duration-200 ease-out hover:border-border-strong hover:bg-white/[0.02]';

  if (href) {
    return (
      <a href={href} className={`${styles} ${className}`}>
        {children}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={`${styles} ${className}`}>
      {children}
    </button>
  );
}

export function ArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

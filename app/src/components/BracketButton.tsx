import React from 'react';

interface BracketButtonProps {
  label: string;
  isCurrent?: boolean;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  cursorText?: string;
  className?: string;
  ariaExpanded?: boolean;
}

export function BracketButton({
  label,
  isCurrent = false,
  href,
  onClick,
  cursorText = 'CLICK',
  className = '',
  ariaExpanded,
}: BracketButtonProps) {
  const classes = `${isCurrent ? 'is-current ' : ''}${className}`.trim();

  if (href) {
    return (
      <a
        href={href}
        data-brackets=""
        data-hover-text={cursorText}
        aria-current={isCurrent ? 'page' : undefined}
        aria-expanded={ariaExpanded}
        className={classes}
        onClick={onClick}
      >
        <span className="bracket-mark">[</span>
        <span className="bracket-label">{label}</span>
        <span className="bracket-mark">]</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      data-brackets=""
      data-hover-text={cursorText}
      aria-current={isCurrent ? 'page' : undefined}
      aria-expanded={ariaExpanded}
      className={classes}
      onClick={onClick}
    >
      <span className="bracket-mark">[</span>
      <span className="bracket-label">{label}</span>
      <span className="bracket-mark">]</span>
    </button>
  );
}

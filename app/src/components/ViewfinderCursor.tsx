import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface ViewfinderCursorProps {
  holdTargetRef?: React.RefObject<HTMLElement | null>;
  enableHoldLens?: boolean;
}

export function ViewfinderCursor({ holdTargetRef, enableHoldLens = false }: ViewfinderCursorProps) {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const squareRef = useRef<HTMLDivElement | null>(null);

  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [holdLensActive, setHoldLensActive] = useState(false);
  const [hoverLabel, setHoverLabel] = useState('');

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) return;

    document.body.classList.add('has-custom-cursor');

    const cursorEl = cursorRef.current;
    const squareEl = squareRef.current;
    if (!cursorEl) return;

    const xTo = gsap.quickTo(cursorEl, 'x', { duration: 0.14, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursorEl, 'y', { duration: 0.14, ease: 'power3.out' });
    const sqXTo = squareEl ? gsap.quickTo(squareEl, 'x', { duration: 0.2, ease: 'power3.out' }) : null;
    const sqYTo = squareEl ? gsap.quickTo(squareEl, 'y', { duration: 0.2, ease: 'power3.out' }) : null;

    const onMove = (e: PointerEvent) => {
      if (!visible) setVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);
      sqXTo?.(e.clientX);
      sqYTo?.(e.clientY);

      const target = e.target as HTMLElement | null;
      const hoverTextEl = target?.closest('[data-hover-text]') as HTMLElement | null;
      const interactiveEl = target?.closest('a, button, [role="button"], input, select, textarea') as HTMLElement | null;

      if (interactiveEl) {
        setInteractive(true);
        setHoverLabel(hoverTextEl?.dataset.hoverText || 'CLICK');
      } else if (hoverTextEl) {
        setInteractive(false);
        setHoverLabel(hoverTextEl.dataset.hoverText || '');
      } else {
        setInteractive(false);
        setHoverLabel('');
      }
    };

    const onDown = (e: PointerEvent) => {
      setPressed(true);
      if (enableHoldLens && holdTargetRef?.current) {
        const target = e.target as HTMLElement | null;
        const insideStage = holdTargetRef.current.contains(target);
        const onControl = Boolean(target?.closest('.filmstrip-stage, button, a, input, select, textarea'));
        if (insideStage && !onControl) {
          setHoldLensActive(true);
        }
      }
    };

    const onUp = () => {
      setPressed(false);
      setHoldLensActive(false);
    };

    const onLeave = () => {
      setVisible(false);
      setPressed(false);
      setHoldLensActive(false);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enableHoldLens, holdTargetRef, visible]);

  return (
    <>
      <div
        id="custom-cursor"
        ref={cursorRef}
        aria-hidden="true"
        className={`${visible ? 'is-visible ' : ''}${interactive ? 'is-interactive ' : ''}${pressed ? 'is-pressed' : ''}`.trim()}
      >
        <div className="cursor-frame">
          <div className="cursor-corner top-left" />
          <div className="cursor-corner top-right" />
          <div className="cursor-corner bottom-left" />
          <div className="cursor-corner bottom-right" />
          <div className="cursor-line vertical top" />
          <div className="cursor-line vertical bottom" />
          <div className="cursor-line horizontal left" />
          <div className="cursor-line horizontal right" />
        </div>
        {hoverLabel && (
          <span className="cursor-hover-text" key={hoverLabel}>
            {hoverLabel.split('').map((ch, idx) => (
              <span className="cursor-char" key={`${hoverLabel}-${idx}`}>
                <span style={{ animationDelay: `${idx * 18}ms` }}>
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              </span>
            ))}
          </span>
        )}
      </div>

      {enableHoldLens && (
        <div
          ref={squareRef}
          className={`moving-square ${holdLensActive ? 'is-active' : ''}`.trim()}
          aria-hidden="true"
        >
          <span className="moving-square__pin tl" />
          <span className="moving-square__pin tr" />
          <span className="moving-square__pin bl" />
          <span className="moving-square__pin br" />
        </div>
      )}
    </>
  );
}

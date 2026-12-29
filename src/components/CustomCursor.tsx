import { useEffect, useRef, useState } from 'react';

type CursorMode = 'default' | 'pointer' | 'view' | 'view-project' | 'explore';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  useEffect(() => {
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateAvailability = () => {
      const canUse = pointerQuery.matches && !motionQuery.matches && window.innerWidth >= 1024;
      setEnabled(canUse);
      if (canUse) {
        document.body.classList.add('has-custom-cursor');
      } else {
        document.body.classList.remove('has-custom-cursor');
      }
    };

    updateAvailability();
    pointerQuery.addEventListener('change', updateAvailability);
    motionQuery.addEventListener('change', updateAvailability);
    window.addEventListener('resize', updateAvailability);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      pointerQuery.removeEventListener('change', updateAvailability);
      motionQuery.removeEventListener('change', updateAvailability);
      window.removeEventListener('resize', updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      if (!target) {
        setMode('default');
        return;
      }

      const customEl = target.closest('[data-cursor]') as HTMLElement | null;
      if (customEl) {
        const cursorType = customEl.dataset.cursor;
        if (cursorType === 'view-project') {
          setMode('view-project');
          return;
        }
        if (cursorType === 'view') {
          setMode('view');
          return;
        }
        if (cursorType === 'explore') {
          setMode('explore');
          return;
        }
      }

      const clickable = target.closest('a, button, [role="button"], input, select, textarea');
      setMode(clickable ? 'pointer' : 'default');
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isLabeled = mode === 'view' || mode === 'view-project' || mode === 'explore';
  const labelText =
    mode === 'view-project' ? 'VIEW PROJECT' : mode === 'view' ? 'VIEW' : mode === 'explore' ? 'EXPLORE' : '';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Central dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 rounded-full bg-[#A88350] transition-[width,height,opacity] duration-200 ${
          isLabeled ? 'h-0 w-0 opacity-0' : mode === 'pointer' ? 'h-2 w-2 opacity-90' : 'h-1.5 w-1.5 opacity-100'
        }`}
      />

      {/* Trailing circular outline / label */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-300 ease-out ${
          mode === 'view-project'
            ? 'h-24 w-24 border-[#A88350] bg-[#1C1814]/85 backdrop-blur-sm'
            : isLabeled
              ? 'h-20 w-20 border-[#A88350] bg-[#1C1814]/80 backdrop-blur-sm'
              : mode === 'pointer'
                ? 'h-12 w-12 border-[#A88350] bg-[#A88350]/10'
                : 'h-9 w-9 border-[#A88350]/65 bg-transparent'
        }`}
      >
        {isLabeled && (
          <span className="px-2 text-center font-sans text-[9px] font-medium tracking-[0.2em] text-[#EEEAE2]">
            {labelText}
          </span>
        )}
      </div>
    </div>
  );
}

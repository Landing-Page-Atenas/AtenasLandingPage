import { useEffect, useRef, useState } from 'react';
import SectionHeading from './ui/SectionHeading';

const AUTO_SPEED_PX_PER_SEC = 42;
const DRAG_THRESHOLD_PX = 6;

function wrapOffset(offset, halfWidth) {
  if (!halfWidth) return 0;
  let next = offset % halfWidth;
  if (next > 0) next -= halfWidth;
  if (next <= -halfWidth) next += halfWidth;
  return next;
}

function GalleryTrack({ items, interactive, onSelectImage }) {
  return (
    <div
      className="flex shrink-0 gap-[10px] pr-[10px] sm:gap-[14px] sm:pr-[14px]"
      aria-hidden={!interactive}
    >
      {items.map((item, index) => {
        const isVideo = item.mediaType === 'video';
        return (
          <figure
            key={`${item.caption}-${index}`}
            className="group relative w-[76vw] flex-none select-none max-[380px]:w-[82vw] sm:w-[clamp(220px,40vw,330px)] lg:w-[clamp(220px,29vw,390px)]"
          >
            <div className="relative overflow-hidden">
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                draggable={false}
                className="aspect-square w-full object-cover transition-transform duration-600 group-hover:scale-[1.025]"
              />
              {isVideo && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#17171738] transition-colors duration-300 group-hover:bg-[#17171758]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/80 bg-[#252522]/75 text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5 fill-current">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </span>
              )}
            </div>

            {interactive && (
              <button
                type="button"
                onClick={() => onSelectImage(item)}
                aria-label={
                  isVideo
                    ? `Reproducir ${item.caption}`
                    : `Ampliar ${item.alt.toLowerCase()}`
                }
                className="absolute inset-0 w-full cursor-grab border-0 bg-transparent active:cursor-grabbing"
              />
            )}
            <figcaption className="pt-[13px] pb-[3px] text-[10px] tracking-[3px] text-muted uppercase">
              {item.caption}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

export default function GalleryCarousel({
  id,
  label,
  titlePrefix,
  titleBold,
  items,
  direction = 'right',
  tinted = false,
  ariaLabel,
  tabs = null,
  activeTabId = null,
  onChangeTab = null,
  onSelectImage,
}) {
  const marqueeRef = useRef(null);
  const offsetRef = useRef(0);
  const halfWidthRef = useRef(0);
  const dragStateRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    lastX: 0,
    moved: false,
  });
  const isHoveredRef = useRef(false);
  const suppressClickRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  const applyTransform = (nextOffset) => {
    const el = marqueeRef.current;
    if (!el) return;
    const wrapped = wrapOffset(nextOffset, halfWidthRef.current);
    offsetRef.current = wrapped;
    el.style.transform = `translate3d(${wrapped}px, 0, 0)`;
  };

  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return undefined;

    const measure = () => {
      halfWidthRef.current = el.scrollWidth / 2;
      if (offsetRef.current === 0 && halfWidthRef.current > 0) {
        offsetRef.current = -halfWidthRef.current * 0.5;
      }
      applyTransform(offsetRef.current);
    };

    offsetRef.current = 0;
    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(el);

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sign = direction === 'left' ? -1 : 1;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!motionQuery.matches && !dragStateRef.current.active && !isHoveredRef.current) {
        applyTransform(offsetRef.current + sign * AUTO_SPEED_PX_PER_SEC * dt);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [direction, activeTabId, items]);

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    dragStateRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      lastX: event.clientX,
      moved: false,
    };
    suppressClickRef.current = false;
    setIsDragging(true);
  };

  useEffect(() => {
    const handlePointerMove = (event) => {
      const drag = dragStateRef.current;
      if (!drag.active || drag.pointerId !== event.pointerId) return;

      const dx = event.clientX - drag.lastX;
      drag.lastX = event.clientX;

      if (!drag.moved && Math.abs(event.clientX - drag.startX) > DRAG_THRESHOLD_PX) {
        drag.moved = true;
        suppressClickRef.current = true;
      }

      if (drag.moved) {
        applyTransform(offsetRef.current + dx);
      }
    };

    const endDrag = (event) => {
      const drag = dragStateRef.current;
      if (!drag.active || drag.pointerId !== event.pointerId) return;

      const didMove = drag.moved;
      dragStateRef.current = {
        active: false,
        pointerId: null,
        startX: 0,
        lastX: 0,
        moved: false,
      };
      setIsDragging(false);

      if (didMove) {
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 0);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
    };
  }, []);

  const handleSelectWithDragGuard = (item) => {
    if (suppressClickRef.current) return;
    onSelectImage(item);
  };

  return (
    <section
      id={id}
      className={`overflow-hidden ${
        tinted
          ? 'bg-sand py-[52px] sm:py-[60px] sm:pb-[65px]'
          : 'pt-[28px] pb-[48px] sm:pt-[34px] sm:pb-[56px]'
      }`}
    >
      <div className="mx-auto mb-7 flex max-w-[1120px] flex-col gap-5 px-[7%] sm:mb-[38px] sm:flex-row sm:items-end sm:justify-between sm:px-[8%]">
        <SectionHeading
          eyebrow={label}
          titlePrefix={titlePrefix}
          titleBold={titleBold}
          indentBold
          compact
        />

        {tabs && tabs.length > 0 && (
          <div
            role="tablist"
            aria-label={`Categorías de ${titlePrefix} ${titleBold}`}
            className="flex flex-wrap gap-2"
          >
            {tabs.map((tab) => {
              const isActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChangeTab?.(tab.id)}
                  className={`cursor-pointer rounded-[30px] px-4 py-2 text-[10px] tracking-[1.5px] uppercase transition-colors duration-200 ${
                    isActive
                      ? 'border border-salmon bg-salmon text-white shadow-[0_4px_14px_rgba(206,148,133,0.3)]'
                      : 'border border-[#cfc8c2] bg-transparent text-muted hover:border-coral hover:text-dark'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div
        className={`relative touch-pan-y overflow-hidden select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        onPointerDown={handlePointerDown}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') isHoveredRef.current = true;
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') isHoveredRef.current = false;
        }}
        onFocusCapture={(e) => {
          if (e.target.matches?.(':focus-visible')) {
            isHoveredRef.current = true;
          }
        }}
        onBlurCapture={() => {
          isHoveredRef.current = false;
        }}
      >
        <div
          ref={marqueeRef}
          className="flex w-max pb-4 will-change-transform"
          aria-label={ariaLabel}
        >
          <GalleryTrack items={items} interactive onSelectImage={handleSelectWithDragGuard} />
          <GalleryTrack items={items} interactive={false} onSelectImage={handleSelectWithDragGuard} />
        </div>
      </div>
    </section>
  );
}

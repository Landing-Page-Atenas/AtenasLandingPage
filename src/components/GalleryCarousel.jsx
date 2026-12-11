import { useState } from 'react';
import SectionHeading from './ui/SectionHeading';

function GalleryTrack({ items, interactive, onSelectImage }) {
  return (
    <div className="flex shrink-0 gap-[10px] sm:gap-[14px]" aria-hidden={!interactive}>
      {items.map((item, index) => {
        const isVideo = item.mediaType === 'video';
        return (
          <figure
            key={`${item.caption}-${index}`}
            className="group relative w-[76vw] flex-none max-[380px]:w-[82vw] sm:w-[clamp(220px,40vw,330px)] lg:w-[clamp(220px,29vw,390px)]"
          >
            <div className="relative overflow-hidden">
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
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
                className={`absolute inset-0 w-full border-0 bg-transparent ${
                  isVideo ? 'cursor-pointer' : 'cursor-zoom-in'
                }`}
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
  const [isPaused, setIsPaused] = useState(false);

  const animationClass =
    direction === 'left' ? 'carousel-track-animate-left' : 'carousel-track-animate-right';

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
        className={`carousel-wrap relative overflow-hidden ${isPaused ? 'is-paused' : ''}`}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        <div
          key={activeTabId || id}
          className={`carousel-marquee flex w-max gap-[10px] px-[8%] pb-4 will-change-transform sm:gap-[14px] ${animationClass}`}
          aria-label={ariaLabel}
        >
          <GalleryTrack items={items} interactive onSelectImage={onSelectImage} />
          <GalleryTrack items={items} interactive={false} onSelectImage={onSelectImage} />
        </div>
      </div>
    </section>
  );
}

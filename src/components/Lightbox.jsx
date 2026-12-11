import { useEffect, useRef } from 'react';

export default function Lightbox({ image, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!image) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      }
    };
  }, [image, onClose]);

  if (!image) return null;

  const isVideo = image.mediaType === 'video';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isVideo ? image.caption : 'Imagen ampliada'}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#171717ed] p-6 sm:p-[35px]"
    >
      <button
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
        aria-label="Cerrar"
        className="absolute top-[18px] right-[25px] cursor-pointer border-0 bg-transparent text-[38px] leading-none text-white"
      >
        &times;
      </button>

      {isVideo ? (
        <div className="flex w-full max-w-[920px] flex-col items-center gap-3">
          <div className="aspect-video w-full overflow-hidden rounded bg-black shadow-2xl">
            <video
              key={image.videoUrl}
              src={image.videoUrl}
              poster={image.src}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="h-full w-full bg-black object-contain"
            />
          </div>
          {image.caption && (
            <p className="text-[11px] tracking-[2px] text-white/85 uppercase">
              {image.caption}
            </p>
          )}
        </div>
      ) : (
        <>
          <img
            src={image.src}
            alt={image.alt}
            className="max-h-[84vh] max-w-[92%] object-contain"
          />
          {(image.caption || image.label) && (
            <p className="mt-3 text-[11px] tracking-[2.5px] text-white/80 uppercase">
              {image.caption || image.label}
            </p>
          )}
        </>
      )}
    </div>
  );
}

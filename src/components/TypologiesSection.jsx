import { useEffect, useState } from 'react';
import { TYPOLOGIES } from '../data/landingData';
import PillLink from './ui/PillLink';
import SectionHeading from './ui/SectionHeading';

const FLAT_TYPOLOGIES = TYPOLOGIES.filter((t) => t.group === 'flat');
const DUPLEX_TYPOLOGIES = TYPOLOGIES.filter((t) => t.group === 'duplex');

function resolveImageSrc(typology, levelId) {
  if (typology.levels?.length) {
    const level = typology.levels.find((l) => l.id === levelId) || typology.levels[0];
    return level.src;
  }
  return typology.src;
}

export default function TypologiesSection({ onSelectMedia }) {
  const [selectedId, setSelectedId] = useState(TYPOLOGIES[0].id);
  const [selectedLevelId, setSelectedLevelId] = useState('n1');
  const [displayed, setDisplayed] = useState({
    id: TYPOLOGIES[0].id,
    levelId: 'n1',
    src: resolveImageSrc(TYPOLOGIES[0], 'n1'),
    alt: TYPOLOGIES[0].alt,
    label: TYPOLOGIES[0].label,
  });
  const [isFading, setIsFading] = useState(false);

  const activeTypology = TYPOLOGIES.find((item) => item.id === selectedId) || TYPOLOGIES[0];

  useEffect(() => {
    const targetSrc = resolveImageSrc(activeTypology, selectedLevelId);
    if (displayed.src === targetSrc) return undefined;

    setIsFading(true);
    const timer = window.setTimeout(() => {
      const levelSuffix = activeTypology.levels?.length
        ? ` · ${selectedLevelId === 'n2' ? 'Nivel 2' : 'Nivel 1'}`
        : '';
      setDisplayed({
        id: activeTypology.id,
        levelId: selectedLevelId,
        src: targetSrc,
        alt: `${activeTypology.alt}${levelSuffix}`,
        label: `${activeTypology.label}${levelSuffix}`,
      });
      setIsFading(false);
    }, 150);

    return () => window.clearTimeout(timer);
  }, [activeTypology, selectedLevelId, displayed.src]);

  const handleSelectTypology = (nextId) => {
    setSelectedId(nextId);
    setSelectedLevelId('n1');
  };

  return (
    <section
      id="tipologias"
      className="grid grid-cols-1 items-center gap-[30px] px-[7%] py-[65px] sm:grid-cols-2 sm:gap-[8%] sm:px-[max(7%,calc((100%-1120px)/2))] sm:py-[clamp(65px,8vw,110px)]"
    >
      <div className="flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={() => onSelectMedia?.(displayed)}
          aria-label={`Ampliar ${displayed.alt}`}
          className="grid min-h-[240px] w-full min-w-0 cursor-zoom-in place-items-center border-0 bg-surface p-3 sm:min-h-[340px] sm:p-5"
        >
          <img
            src={displayed.src}
            alt={displayed.alt}
            className={`max-h-[340px] w-full max-w-[540px] object-contain transition-opacity duration-200 sm:max-h-[480px] ${
              isFading ? 'opacity-0' : 'opacity-100'
            }`}
          />
        </button>

        {activeTypology.levels?.length > 0 && (
          <div role="tablist" aria-label="Nivel del dúplex" className="flex gap-2">
            {activeTypology.levels.map((level) => {
              const isActive = level.id === selectedLevelId;
              return (
                <button
                  key={level.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedLevelId(level.id)}
                  className={`cursor-pointer rounded-[30px] px-4 py-1.5 text-[10px] tracking-[1.5px] uppercase transition-colors duration-200 ${
                    isActive
                      ? 'border border-salmon bg-salmon text-white'
                      : 'border border-[#cfc8c2] bg-transparent text-muted hover:border-coral hover:text-dark'
                  }`}
                >
                  {level.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="text-left sm:text-right">
        <SectionHeading
          eyebrow="Encuentra tu espacio"
          titlePrefix="Espacios"
          titleBold="para ti"
        />

        <p className="my-[18px] max-w-[540px] text-[13px] leading-[2] text-muted sm:mt-5 sm:mb-6 sm:ml-auto">
          Ambientes diseñados para adaptarse a tu estilo de vida. Selecciona una tipología y
          descubre su distribución.
        </p>

        <label
          htmlFor="typologySelect"
          className="mb-[9px] block text-[11px] font-normal tracking-[4px] text-salmon uppercase"
        >
          Selecciona una tipología
        </label>
        <select
          id="typologySelect"
          value={selectedId}
          onChange={(e) => handleSelectTypology(e.target.value)}
          className="w-full border border-[#c9bdb5] bg-transparent px-4 py-[13px] text-[12px] tracking-[1px] text-dark outline-offset-3 sm:w-[min(100%,340px)]"
        >
          <optgroup label="Departamentos Flat">
            {FLAT_TYPOLOGIES.map((typology) => (
              <option key={typology.id} value={typology.id}>
                {typology.label}
              </option>
            ))}
          </optgroup>
          <optgroup label="Departamentos Dúplex">
            {DUPLEX_TYPOLOGIES.map((typology) => (
              <option key={typology.id} value={typology.id}>
                {typology.label}
              </option>
            ))}
          </optgroup>
        </select>

        <div>
          <PillLink href={activeTypology.brochureUrl} className="mt-[22px]">
            Solicitar brochure
          </PillLink>
        </div>
      </div>
    </section>
  );
}

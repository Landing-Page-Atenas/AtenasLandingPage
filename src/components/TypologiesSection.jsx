import { useEffect, useState } from 'react';
import { BROCHURE_URL, TYPOLOGIES } from '../data/landingData';
import PillLink from './ui/PillLink';
import SectionHeading from './ui/SectionHeading';

const FLAT_TYPOLOGIES = TYPOLOGIES.filter((t) => t.group === 'flat');
const DUPLEX_TYPOLOGIES = TYPOLOGIES.filter((t) => t.group === 'duplex');

export default function TypologiesSection({ onSelectMedia }) {
  const [selectedId, setSelectedId] = useState(TYPOLOGIES[0].id);
  const [displayed, setDisplayed] = useState(TYPOLOGIES[0]);
  const [isFading, setIsFading] = useState(false);

  const activeTypology = TYPOLOGIES.find((item) => item.id === selectedId) || TYPOLOGIES[0];

  useEffect(() => {
    if (displayed.id === activeTypology.id) return undefined;

    setIsFading(true);
    const timer = window.setTimeout(() => {
      setDisplayed(activeTypology);
      setIsFading(false);
    }, 150);

    return () => window.clearTimeout(timer);
  }, [activeTypology, displayed.id]);

  return (
    <section
      id="tipologias"
      className="grid grid-cols-1 items-center gap-[30px] px-[7%] pt-[46px] pb-[34px] sm:grid-cols-[1.2fr_0.8fr] sm:gap-[6%] sm:px-[max(7%,calc((100%-1120px)/2))] sm:pt-[52px] sm:pb-[38px]"
    >
      <button
        type="button"
        onClick={() => onSelectMedia?.(displayed)}
        aria-label={`Ampliar ${displayed.alt}`}
        className="grid min-h-[240px] w-full min-w-0 cursor-zoom-in place-items-center border-0 bg-surface p-2 sm:min-h-[340px] sm:p-4"
      >
        <img
          src={displayed.src}
          alt={displayed.alt}
          className={`max-h-[380px] w-full max-w-[600px] object-contain transition-opacity duration-200 sm:max-h-[500px] ${
            isFading ? 'opacity-0' : 'opacity-100'
          }`}
        />
      </button>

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
          onChange={(e) => setSelectedId(e.target.value)}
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
          <PillLink href={BROCHURE_URL} className="mt-[22px]">
            Solicitar brochure ↗
          </PillLink>
        </div>
      </div>
    </section>
  );
}

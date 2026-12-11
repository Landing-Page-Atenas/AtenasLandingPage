import { PROJECT_FACTS } from '../data/landingData';
import { assetUrl } from '../utils/assetUrl';

export default function AboutSection() {
  return (
    <section
      id="proyecto"
      className="grid grid-cols-1 items-start gap-[35px] px-[7%] pt-[48px] pb-[32px] sm:grid-cols-[1.35fr_0.65fr] sm:gap-[6%] sm:px-[max(7%,calc((100%-1120px)/2))] sm:pt-[56px] sm:pb-[36px] lg:gap-[8%]"
    >
      <div className="sm:pt-2">
        <a className="mb-5 inline-flex items-center" href="#" aria-label="Atenas, inicio">
          <img
            src={assetUrl('assets/atenaslogo color.png')}
            alt="Atenas"
            className="max-h-[34px] w-[112px] object-contain object-left sm:max-h-[42px] sm:w-[clamp(105px,12vw,155px)]"
          />
        </a>
        <p className="max-w-[540px] text-[13px] leading-[1.95] text-muted sm:text-[14px]">
          Un proyecto pensado para quienes buscan equilibrio, tranquilidad y una nueva forma de
          vivir. Arquitectura contemporánea, espacios funcionales y una ubicación privilegiada frente
          a un entorno natural.
        </p>

        <div className="mt-6 flex flex-wrap gap-6 border-t border-[#ddd8d2] pt-5 sm:mt-7 sm:gap-10 sm:pt-6">
          {PROJECT_FACTS.map((fact) => (
            <div key={fact.label} className="text-center">
              <strong className="block text-[24px] font-normal leading-none tracking-tight text-dark sm:text-[28px]">
                {fact.value}
              </strong>
              <small className="mt-1.5 block text-[9.5px] font-medium tracking-[1.8px] text-salmon sm:text-[10px]">
                {fact.label}
              </small>
            </div>
          ))}
        </div>
      </div>

      <img
        src={assetUrl('assets/Layer 5.png')}
        alt="Plano del edificio Atenas"
        className="w-full max-w-[170px] justify-self-center object-contain opacity-80 sm:max-w-[215px]"
      />
    </section>
  );
}

import { assetUrl } from '../utils/assetUrl';

export default function Hero() {
  return (
    <section
      className="relative flex h-[82svh] min-h-[540px] max-h-[1000px] items-end bg-cover bg-center bg-no-repeat px-[5%] pt-[90px] pb-9 text-left text-white sm:h-svh sm:min-h-[650px] sm:px-[6%] sm:pb-12"
      style={{
        backgroundImage: `linear-gradient(to top, rgba(18, 18, 16, 0.62) 0%, rgba(18, 18, 16, 0.25) 45%, rgba(18, 18, 16, 0.14) 100%), url('${assetUrl('assets/atenasheader.png')}')`,
      }}
    >
      <div className="max-w-[780px]">
        <h1 className="text-[clamp(24px,6.5vw,34px)] font-light leading-[1.35] tracking-[3.5px] uppercase sm:text-[clamp(26px,3.6vw,48px)] sm:tracking-[clamp(4px,0.7vw,9px)]">
          Vive frente a un
          <br />
          parque privado
        </h1>
        <p className="mt-4 text-[9px] tracking-[2.5px] uppercase sm:mt-5 sm:text-[11px] sm:tracking-[4px]">
          Jr. República del Líbano 161, Surco
        </p>
      </div>
    </section>
  );
}

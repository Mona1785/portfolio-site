import Image from "next/image";

/** All marquee logos render at this height (px); width follows aspect ratio. */
const TRUSTED_LOGO_HEIGHT_PX = 30;

const LOGOS = [
  { src: "/logos/samphire.svg", alt: "Samphire" },
  { src: "/logos/gaia.png", alt: "Gaia" },
  { src: "/logos/sudostudy.svg", alt: "SudoStudy" },
  { src: "/logos/unation.svg", alt: "UNATION" },
  { src: "/logos/gitstart.png", alt: "GitStart" },
  { src: "/logos/fundfluent.svg", alt: "FundFluent" },
  { src: "/logos/finovance.svg", alt: "Finovance" },
  { src: "/logos/bee.png", alt: "Bee" },
  { src: "/logos/alivebeam.svg", alt: "AliveBeam" },
  { src: "/logos/tablepointer.png", alt: "Tablepointer" },
  { src: "/logos/smart-works.svg", alt: "Smart Works" },
];

const fadeMask =
  "linear-gradient(to right, transparent 0, #000 12%, #000 88%, transparent 100%)";

const marqueeKeyframes = `
@keyframes mona-marquee {
  0% { transform: translate3d(0, 0, 0); }
  100% { transform: translate3d(-50%, 0, 0); }
}
`;

export function TrustedBy() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 md:px-10">
      <style dangerouslySetInnerHTML={{ __html: marqueeKeyframes }} />
      <p className="text-lg italic text-[#151515]/60">Trusted by</p>

      <div
        className="relative mt-6 overflow-hidden"
        style={{
          WebkitMaskImage: fadeMask,
          maskImage: fadeMask,
        }}
      >
        <div
          className="flex w-max items-center gap-12"
          style={{
            animation: "mona-marquee 70s linear infinite",
            willChange: "transform",
          }}
        >
          {[...LOGOS, ...LOGOS].map((logo, i) => (
            <div
              key={`${logo.src}-${i}`}
              className="flex shrink-0 items-center justify-center"
              style={{ height: TRUSTED_LOGO_HEIGHT_PX }}
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={240}
                height={TRUSTED_LOGO_HEIGHT_PX}
                sizes="240px"
                style={{
                  height: TRUSTED_LOGO_HEIGHT_PX,
                  width: "auto",
                  maxHeight: TRUSTED_LOGO_HEIGHT_PX,
                  filter: "grayscale(1) brightness(0) invert(58%)",
                }}
                className="w-auto object-contain"
                aria-hidden={i >= LOGOS.length ? true : undefined}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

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
  { src: "/logos/alivebeam.svg", alt: "AliveBeam" },
  { src: "/logos/tablepointer.png", alt: "Tablepointer" },
  { src: "/logos/smart-works.svg", alt: "Smart Works" },
];

const fadeMask =
  "linear-gradient(to right, transparent 0, #000 12%, #000 88%, transparent 100%)";

export function TrustedBy() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 md:px-10">
      <p className="text-lg italic text-[#151515]/60">Trusted by</p>

      <div
        className="logo-marquee relative mt-6 overflow-hidden"
        style={{
          WebkitMaskImage: fadeMask,
          maskImage: fadeMask,
        }}
      >
        <div
          className="logo-marquee-track flex w-max items-center gap-12 [backface-visibility:hidden] [transform:translateZ(0)]"
          style={{
            animationDuration: "70s",
          }}
        >
          {[...LOGOS, ...LOGOS].map((logo, i) => (
            <div
              key={`${logo.src}-${i}`}
              className="flex h-[30px] w-[140px] shrink-0 items-center justify-center"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                unoptimized={logo.src.endsWith(".svg")}
                width={140}
                height={TRUSTED_LOGO_HEIGHT_PX}
                sizes="140px"
                style={{
                  height: TRUSTED_LOGO_HEIGHT_PX,
                  width: 140,
                }}
                className="object-contain grayscale opacity-60"
                aria-hidden={i >= LOGOS.length ? true : undefined}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

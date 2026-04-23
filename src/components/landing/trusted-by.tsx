import Image from "next/image";

const LOGOS = [
  { src: "/logos/samphire.svg", alt: "Samphire" },
  { src: "/logos/gaia.png", alt: "Gaia" },
  { src: "/logos/sudostudy.svg", alt: "SudoStudy" },
  { src: "/logos/unation.svg", alt: "UNATION" },
  { src: "/logos/gitstart.png", alt: "GitStart" },
  { src: "/logos/fundfluent.svg", alt: "FundFluent" },
  { src: "/logos/finovance.png", alt: "Finovance" },
  { src: "/logos/bee.png", alt: "Bee" },
  { src: "/logos/alivebeam.svg", alt: "AliveBeam" },
  { src: "/logos/blue-wind.png", alt: "Blue Wind Consulting" },
  { src: "/logos/tablepointer.png", alt: "Tablepointer" },
  { src: "/logos/smart-works.png", alt: "Smart Works" },
  { src: "/logos/vault.png", alt: "Vault Exchange" },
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
              className="flex h-[30px] shrink-0 items-center justify-center"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={120}
                height={30}
                style={{ height: "auto", width: "auto", maxHeight: 30 }}
                className="object-contain opacity-80"
                aria-hidden={i >= LOGOS.length ? true : undefined}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

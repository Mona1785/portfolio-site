import Image from "next/image";

/** Every logo sits in a box this size (px) and keeps its own proportions. */
const LOGO_WIDTH_PX = 92;
const LOGO_HEIGHT_PX = 20;

const LOGOS: { src: string; alt: string; light?: boolean }[] = [
  // `light` logos are already drawn in white, so they are greyed but not inverted.
  { src: "/logos/kla.png", alt: "KLA", light: true },
  { src: "/logos/samphire-full.svg", alt: "Samphire", light: true },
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

export function TrustedBy() {
  return (
    <section aria-labelledby="trusted-by-heading">
      <h2 id="trusted-by-heading" className="text-sm text-white/55">
        Trusted by
      </h2>

      <div className="logo-marquee relative mt-4 overflow-hidden">
        {/* Each logo carries its own right margin, so half the track is exactly
            one set and the loop has no jump. */}
        <div className="logo-marquee-track flex w-max items-center">
          {[...LOGOS, ...LOGOS].map((logo, i) => (
            <Image
              key={`${logo.src}-${i}`}
              src={logo.src}
              alt={i < LOGOS.length ? logo.alt : ""}
              aria-hidden={i >= LOGOS.length ? true : undefined}
              unoptimized={logo.src.endsWith(".svg")}
              width={LOGO_WIDTH_PX}
              height={LOGO_HEIGHT_PX}
              sizes={`${LOGO_WIDTH_PX}px`}
              style={{ width: LOGO_WIDTH_PX, height: LOGO_HEIGHT_PX }}
              className={`${logo.light ? "logo-light" : "logo-on-dark"} mr-9 max-w-none shrink-0 object-contain`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

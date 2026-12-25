import Image from "next/image";
import { CardVideo } from "@/components/landing/card-video";
import { Reveal } from "@/components/landing/reveal";

/**
 * The looping thumbnail video at the top of a case study. `poster` should match
 * the clip's first frame, and stays in place when reduced motion is on.
 */
export function CaseStudyCover({
  name,
  video,
  poster,
  alt,
}: {
  name: string;
  video: string;
  poster: string;
  alt: string;
}) {
  return (
    <Reveal
      immediate
      className="mx-auto w-full max-w-4xl px-5 pt-6 sm:px-8 md:px-10 md:pt-10"
    >
      <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#e5e5e3]">
        <Image
          src={poster}
          alt={alt}
          width={1600}
          height={1200}
          preload
          sizes="(max-width: 896px) 100vw, 816px"
          className="h-full w-full object-cover"
        />
        <CardVideo src={video} name={name} zoomOnHover={false} />
      </div>
    </Reveal>
  );
}

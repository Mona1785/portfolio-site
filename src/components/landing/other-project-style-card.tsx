"use client";

import Image from "next/image";
import Link from "next/link";
import { CardVideo } from "@/components/landing/card-video";
import { landingPillCtaButtonClass } from "@/components/landing/pill-cta-button";

export type OtherProjectStyleCardProps = {
  href: string;
  brandName: string;
  brandLogo: string;
  hideBrand?: boolean;
  title: string;
  description: string;
  coverImage: string;
  coverImageAlt: string;
  /** Silent loop that plays over `coverImage`, which should match its first frame. */
  coverVideo?: string;
  ctaLabel: "View project" | "View case study";
  /** Heading line clamp; defaults to 3. */
  headingMaxLines?: 2 | 3;
  /**
   * When false, Next.js will not run its own scroll-to-top on navigation (avoids
   * `scroll-behavior: smooth` on `html` animating). Pair with a route-level instant
   * scroll reset (e.g. root `template.tsx`) so the new page still starts at the top.
   */
  scroll?: boolean;
};

function BrandChip({ logo, name }: { logo: string; name: string }) {
  return (
    <div className="flex items-center gap-2">
      <Image
        src={logo}
        alt=""
        unoptimized={logo.endsWith(".svg")}
        width={24}
        height={24}
        aria-hidden="true"
        className="h-6 w-6 object-contain"
      />
      <span className="text-sm font-medium text-[#151515]">{name}</span>
    </div>
  );
}

export function OtherProjectStyleCard({
  href,
  brandName,
  brandLogo,
  hideBrand = false,
  title,
  description,
  coverImage,
  coverImageAlt,
  coverVideo,
  ctaLabel,
  headingMaxLines = 3,
  scroll = true,
}: OtherProjectStyleCardProps) {
  return (
    <article className="group relative flex h-full min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border-solid border-[0.2px] border-[#C8C8C8] bg-white">
      <div className="relative aspect-[2/1] w-full shrink-0 overflow-hidden bg-[#e5e5e3]">
        <Image
          src={coverImage}
          alt={coverImageAlt}
          fill
          sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 300px"
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
        />
        {coverVideo ? (
          <CardVideo src={coverVideo} name={brandName} outline={false} />
        ) : null}
      </div>
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-6 pt-7 pb-[30px] sm:px-7 sm:pt-8">
        <div className="flex min-h-0 min-w-0 flex-col gap-3 overflow-hidden">
          {hideBrand ? null : <BrandChip logo={brandLogo} name={brandName} />}
          <h3
            className={`${headingMaxLines === 2 ? "line-clamp-2" : "line-clamp-3"} text-lg font-medium leading-snug tracking-tight text-[#151515]`}
          >
            {/* The link stretches over the whole card, so the video's pause
                button can sit on top of it instead of inside it. */}
            <Link
              href={href}
              scroll={scroll}
              title={title}
              onClick={
                scroll
                  ? undefined
                  : () => {
                      document.documentElement.style.scrollBehavior = "auto";
                      document.body.style.scrollBehavior = "auto";
                    }
              }
              className="after:absolute after:inset-0 after:z-10 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-[#1A25C5]"
            >
              {title}
            </Link>
          </h3>
          <p className="line-clamp-3 text-base leading-7 text-[#151515]/75">
            {description}
          </p>
        </div>
        <div className="mt-auto shrink-0 pt-[20px]">
          <span className={landingPillCtaButtonClass}>{ctaLabel}</span>
        </div>
      </div>
    </article>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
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
  ctaLabel,
  headingMaxLines = 3,
  scroll = true,
}: OtherProjectStyleCardProps) {
  return (
    <Link
      href={href}
      scroll={scroll}
      onClick={
        scroll
          ? undefined
          : () => {
              document.documentElement.style.scrollBehavior = "auto";
              document.body.style.scrollBehavior = "auto";
            }
      }
      className="group flex h-full min-h-0 flex-1 flex-col rounded-2xl"
    >
      <article className="flex h-full min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border-solid border-[0.2px] border-[#C8C8C8] bg-white">
        <div className="relative aspect-[2/1] w-full shrink-0 overflow-hidden bg-[#e5e5e3]">
          <Image
            src={coverImage}
            alt={coverImageAlt}
            fill
            sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 300px"
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
          />
        </div>
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-6 pt-7 pb-[30px] sm:px-7 sm:pt-8">
          <div className="flex min-h-0 min-w-0 flex-col gap-3 overflow-hidden">
            {hideBrand ? null : <BrandChip logo={brandLogo} name={brandName} />}
            <h3
              title={title}
              className={`${headingMaxLines === 2 ? "line-clamp-2" : "line-clamp-3"} text-lg font-medium leading-snug tracking-tight text-[#151515]`}
            >
              {title}
            </h3>
            <p
              title={description}
              className="line-clamp-3 text-base leading-7 text-[#151515]/75"
            >
              {description}
            </p>
          </div>
          <div className="mt-auto shrink-0 pt-[20px]">
            <span className={landingPillCtaButtonClass}>{ctaLabel}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

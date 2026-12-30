import React from "react";
import Image from "next/image";
import { displayFont } from "@/components/ui/display-font";

export function StepImage({
  src,
  alt,
  caption,
  width,
  height,
  maxWidth,
}: {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  maxWidth?: string;
}) {
  return (
    <figure className="flex flex-col items-center gap-4 text-center text-white/60">
      <figcaption className="text-xs italic leading-[150%]">
        {caption}
      </figcaption>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 640px"
        className="h-auto w-full object-contain"
        style={maxWidth ? { maxWidth } : undefined}
      />
    </figure>
  );
}

export function StepImagePair({ children }: { children: React.ReactNode }) {
  return (
    <div className="md:relative md:left-1/2 md:-translate-x-1/2 md:w-[min(100vw,80rem)] md:px-10">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">{children}</div>
    </div>
  );
}

export function Placeholder({
  label,
  aspect = "16/9",
  className = "",
}: {
  label?: string;
  aspect?: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div
        className="flex w-full items-center justify-center rounded-2xl bg-white/5"
        style={{ aspectRatio: aspect }}
        aria-hidden="true"
      />
      {label ? (
        <figcaption className="mt-3 text-center text-sm italic text-white/60">
          {label}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function Metric({
  value,
  label,
}: {
  value: string;
  label: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        {value}
      </p>
      <p className="mt-3 text-sm leading-5 text-white/75">{label}</p>
    </div>
  );
}

type Result = { value: React.ReactNode; label: React.ReactNode };

/** A project's results: one leads, and the rest read as plain lines below it. */
export function Results({ lead, rest }: { lead: Result; rest: Result[] }) {
  return (
    <dl>
      <div className="flex flex-col-reverse gap-x-6 gap-y-2 sm:flex-row-reverse sm:items-end sm:justify-end">
        <dt className="max-w-[16rem] text-lg leading-[1.35] text-white/75 sm:pb-3">
          {lead.label}
        </dt>
        <dd
          className={`${displayFont.className} text-[min(5rem,21vw)] leading-[0.85] tracking-[-0.03em] text-foreground sm:text-[7.5rem]`}
        >
          {lead.value}
        </dd>
      </div>
      <div className="mt-10 max-w-[38rem] divide-y divide-white/15 border-y border-white/15">
        {rest.map((result, index) => (
          <div key={index} className="flex flex-wrap items-baseline gap-x-6 py-4">
            <dt className="order-last min-w-0 flex-[1_1_12rem] text-base leading-6 text-white/75">
              {result.label}
            </dt>
            <dd className="min-w-[5.5rem] text-2xl leading-8 font-medium tracking-tight text-foreground">
              {result.value}
            </dd>
          </div>
        ))}
      </div>
    </dl>
  );
}

export function Divider() {
  return (
    <hr className="!mt-[3.75rem] !mb-[3.75rem] w-full border-0 border-t border-white/15" />
  );
}

export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[1.75rem] leading-[1.15] font-medium tracking-tight sm:text-4xl">
      {children}
    </h2>
  );
}

export function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-2xl leading-[1.2] font-medium tracking-tight sm:text-3xl">
      {children}
    </h3>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-5 text-base leading-7 text-white/75">
      {children}
    </div>
  );
}

export function Quote({
  children,
  attribution,
}: {
  children: React.ReactNode;
  attribution: string;
}) {
  return (
    <blockquote className="border-l-2 border-white/25 pl-5">
      <p className="text-lg leading-8 text-foreground">{children}</p>
      <footer className="mt-3 text-sm italic text-white/60">
        - {attribution}
      </footer>
    </blockquote>
  );
}

export function CaseQuote({
  children,
  attribution,
}: {
  children: React.ReactNode;
  attribution: string;
}) {
  return (
    <div className="max-w-[27.5rem]">
      <blockquote
        className="relative pl-10 text-[1.125rem] leading-[120%]"
        style={{
          marginBottom: 0,
          textBoxTrim: "trim-start",
          textBoxEdge: "cap",
        }}
      >
        <span
          aria-hidden="true"
          className="absolute left-0 -top-[0.05em] text-[3.36rem] leading-none text-[#CFCFFF]"
        >
          &ldquo;
        </span>
        {children}
        <br />
        <em className="text-xs leading-[150%]">-{attribution}</em>
      </blockquote>
    </div>
  );
}

export function NumberedBet({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="scroll-mt-24">
      <div
        aria-hidden="true"
        className="flex items-center justify-center rounded-full border border-white/40 text-[1.25rem] font-medium text-foreground"
        style={{ width: "2.25rem", height: "2.25rem", marginBottom: "0.75rem" }}
      >
        {number}
      </div>
      <h3 className="text-2xl font-medium leading-[140%] text-foreground">
        {title}
      </h3>
      <div className="mt-8 space-y-10">{children}</div>
    </section>
  );
}

export function LabeledBlock({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="text-lg font-medium tracking-tight text-foreground">
        {label}
      </h4>
      <div className="mt-3 space-y-3 text-base leading-7 text-white/75">
        {children}
      </div>
    </div>
  );
}

/** Extra detail that stays closed until the reader asks for it. */
export function MoreDetail({
  summary,
  children,
}: {
  summary: string;
  children: React.ReactNode;
}) {
  return (
    <details className="more-detail border-y border-white/15">
      <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 text-base font-medium text-foreground">
        {summary}
        <span aria-hidden="true" className="more-detail-icon" />
      </summary>
      <div className="pb-8 pt-2 text-base leading-7 text-white/75">
        {children}
      </div>
    </details>
  );
}

/** Lets a visual run wider than the text column on larger screens. */
export function Wide({ children }: { children: React.ReactNode }) {
  return (
    <div className="md:relative md:left-1/2 md:w-[min(100vw,80rem)] md:-translate-x-1/2 md:px-10">
      {children}
    </div>
  );
}

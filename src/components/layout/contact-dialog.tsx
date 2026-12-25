"use client";

import { useEffect, useRef, useState } from "react";
import { LiquidGlass } from "@/components/ui/liquid-glass";

const DIALOG_ID = "contact-dialog";
const EMAIL = "info@hello-mona.com";
const PHONE = "+447414244888";

/** Opens the pop-up from anywhere on a page that has the site header. */
export function openContactDialog() {
  const dialog = document.getElementById(DIALOG_ID) as HTMLDialogElement | null;
  if (dialog && !dialog.open) dialog.showModal();
}

export function ContactButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={openContactDialog}
      className={`cursor-pointer ${className ?? ""}`}
    >
      Contact me
    </button>
  );
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${label}`}
        className="mr-2 flex cursor-pointer h-11 w-[4.5rem] max-[23rem]:mr-0 max-[23rem]:w-14 shrink-0 items-center justify-center rounded-full text-sm font-medium text-white transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
      >
        {status === "copied" ? "Copied" : status === "failed" ? "Failed" : "Copy"}
      </button>
      <span role="status" className="sr-only">
        {status === "copied"
          ? `Copied ${label}`
          : status === "failed"
            ? `Couldn't copy the ${label}`
            : ""}
      </span>
    </>
  );
}

const rowClass =
  "flex items-center rounded-2xl border border-white/15 bg-white/[0.07] transition-colors hover:border-white/30 hover:bg-white/[0.12]";
const linkClass =
  "flex min-w-0 flex-1 items-center gap-3.5 rounded-2xl py-4 pl-4 max-[23rem]:gap-2.5 max-[23rem]:pl-3 focus-visible:outline-2 focus-visible:outline-white";

export function ContactDialog() {
  const ref = useRef<HTMLDialogElement | null>(null);
  // Selecting text and letting go outside the pop-up shouldn't close it.
  const pressedOutside = useRef(false);

  return (
    <dialog
      ref={ref}
      id={DIALOG_ID}
      aria-labelledby="contact-dialog-title"
      onPointerDown={(event) => {
        pressedOutside.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (pressedOutside.current && event.target === event.currentTarget) {
          ref.current?.close();
        }
      }}
      className="contact-dialog"
    >
      <div className="relative isolate rounded-[1.75rem] text-white">
        <LiquidGlass radius={28} blur={14} />
        <div className="contact-dialog-content p-4 min-[23rem]:p-5 sm:p-6">
          <h2
            id="contact-dialog-title"
            className="pr-12 text-2xl font-medium tracking-tight"
          >
            Contact me
          </h2>

          <div className="mt-6 flex flex-col gap-3">
            <div className={rowClass}>
              <a href={`mailto:${EMAIL}`} className={linkClass}>
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <rect x="2.5" y="4.5" width="19" height="15" rx="3" />
                  <path d="m3.5 7 7.3 5.6a2 2 0 0 0 2.4 0L20.5 7" />
                </svg>
                <span className="min-w-0">
                  <span className="block text-sm text-[#eef1f8]">
                    Contact via email
                  </span>
                  <span className="block font-medium [overflow-wrap:anywhere] max-[23rem]:text-[0.9375rem]">
                    {EMAIL}
                  </span>
                </span>
              </a>
              <CopyButton value={EMAIL} label="email address" />
            </div>

            <div className={rowClass}>
              <a
                href={`https://wa.me/${PHONE.slice(1)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- a small SVG has nothing to optimise */}
                <img
                  src="/icons/whatsapp.svg"
                  alt="WhatsApp"
                  width={28}
                  height={28}
                  className="shrink-0"
                />
                <span className="min-w-0">
                  <span className="block text-sm text-[#eef1f8]">
                    Contact via phone
                  </span>
                  <span className="block font-medium [overflow-wrap:anywhere] max-[23rem]:text-[0.9375rem]">
                    {PHONE}
                  </span>
                </span>
              </a>
              <CopyButton value={PHONE} label="phone number" />
            </div>
          </div>

          {/* Last, so that opening the pop-up puts focus on the email link. */}
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close"
            className="absolute top-3.5 right-3.5 flex cursor-pointer h-11 w-11 items-center justify-center rounded-full transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </dialog>
  );
}

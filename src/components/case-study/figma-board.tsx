"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const LOAD_LIMIT_MS = 15000;

type Status = "closed" | "loading" | "ready" | "failed";

/**
 * A live FigJam board for use inside a `MoreDetail` row. Nothing is requested
 * from Figma until the row is opened. A snapshot shows until the board is up,
 * and stays if Figma can't be reached.
 *
 * Visitors only see the board if the file is shared with anyone with the link.
 * Figma gives the page no way to tell when it shows its sign-in screen instead.
 */
export function FigmaBoard({
  fileKey,
  fileName,
  nodeId,
  title,
  snapshot,
  snapshotAlt,
}: {
  fileKey: string;
  fileName: string;
  nodeId: string;
  title: string;
  snapshot: string;
  snapshotAlt: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<Status>("closed");
  const [reachable, setReachable] = useState(false);

  const path = `board/${fileKey}/${fileName}?node-id=${nodeId}`;
  const embedUrl = `https://embed.figma.com/${path}&embed-host=portfolio&page-selector=false`;

  useEffect(() => {
    const row = ref.current?.closest("details");
    if (!row) return;

    const abort = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;

    const start = () => {
      if (!row.open || timer) return;
      setStatus("loading");
      const fail = () => {
        if (!abort.signal.aborted) {
          setStatus((now) => (now === "ready" ? now : "failed"));
        }
      };
      timer = setTimeout(fail, LOAD_LIMIT_MS);
      // A blocked iframe still reports that it loaded, so check Figma first.
      fetch(embedUrl, {
        mode: "no-cors",
        credentials: "omit",
        signal: abort.signal,
      }).then(() => {
        if (!abort.signal.aborted) setReachable(true);
      }, fail);
    };

    start();
    row.addEventListener("toggle", start);
    return () => {
      row.removeEventListener("toggle", start);
      abort.abort();
      clearTimeout(timer);
    };
  }, [embedUrl]);

  const live = status === "ready";

  return (
    <div ref={ref}>
      <div
        className="relative h-[min(70svh,42rem)] w-full overflow-clip rounded-lg bg-[#f5f5f5] sm:rounded-2xl"
        style={{ border: "1px solid rgb(255 255 255 / 0.14)" }}
      >
        <Image
          src={snapshot}
          alt={live ? "" : snapshotAlt}
          fill
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="object-contain"
        />
        {reachable && status !== "failed" ? (
          <iframe
            src={embedUrl}
            title={title}
            allowFullScreen
            onLoad={() => setStatus("ready")}
            className={`absolute inset-0 h-full w-full bg-[#f5f5f5] transition-opacity duration-500 ${
              live ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          />
        ) : null}
      </div>
      <div className="mt-2 flex items-center justify-between gap-6">
        <p
          role="status"
          className="text-xs italic leading-[150%] text-white/60"
        >
          {live
            ? "Drag to look around and zoom in to read the notes."
            : status === "failed"
              ? "The live board didn’t load, so here’s a snapshot."
              : "Loading the live board…"}
        </p>
        <a
          href={`https://www.figma.com/${path}`}
          target="_blank"
          rel="noopener noreferrer"
          className="-mx-3 inline-flex min-h-11 shrink-0 items-center px-3 text-sm font-medium text-foreground underline decoration-[#888FFF] decoration-2 underline-offset-4 transition-colors hover:decoration-white"
        >
          Open in FigJam
        </a>
      </div>
    </div>
  );
}

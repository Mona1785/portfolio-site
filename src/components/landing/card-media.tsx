"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type RefObject } from "react";
import { CardVideo } from "@/components/landing/card-video";
import { HoverEnlarge, useEnlargedOpen } from "@/components/ui/hover-enlarge";

type VideoRef = RefObject<HTMLVideoElement | null>;

/** The card clips are this wide. Bigger screens get the sharper copy. */
const CARD_CLIP_WIDTH = 1280;

/** Each card clip has a larger copy beside it, loaded only when it is enlarged. */
function clipForScreen(src: string) {
  const pixels = window.innerWidth * window.devicePixelRatio;
  return pixels > CARD_CLIP_WIDTH ? src.replace(/\.mp4$/, "-large.mp4") : src;
}

/**
 * The card's clip at full size. It picks up at the frame the card was showing,
 * and hands its place back when it closes.
 */
function EnlargedVideo({
  src,
  name,
  poster,
  sizes,
  cardVideo,
}: {
  src: string;
  name: string;
  poster: string;
  /** Same as on the card, so the picture is already downloaded. */
  sizes: string;
  cardVideo: VideoRef;
}) {
  const open = useEnlargedOpen();
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLCanvasElement>(null);
  // Only mounts in the browser, so it can read the screen size.
  const [clip] = useState(() => clipForScreen(src));
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const card = cardVideo.current;
    const frame = frameRef.current;
    if (!open || !video || !card) return;

    // Covers the moment before the enlarged clip has its first frame.
    if (frame && card.readyState >= 2 && card.currentTime > 0) {
      frame.width = card.videoWidth;
      frame.height = card.videoHeight;
      frame.getContext("2d")?.drawImage(card, 0, 0);
    }
    const wasPaused = card.dataset.stopped === "true";
    card.pause();
    video.currentTime = card.currentTime;
    if (!wasPaused) video.play().catch(() => {});

    return () => {
      const played = !video.paused;
      video.pause();
      if (video.readyState >= 2) card.currentTime = video.currentTime;
      if (played) card.play().catch(() => {});
      card.dataset.stopped = String(!played);
    };
  }, [open, cardVideo]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      <Image src={poster} alt="" fill sizes={sizes} className="object-cover" />
      <canvas ref={frameRef} className="absolute inset-0 h-full w-full" />
      <video
        ref={videoRef}
        src={clip}
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => {
          setStarted(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 h-full w-full object-cover ${started ? "" : "opacity-0"}`}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"} ${name} video`}
        className="group/toggle absolute top-2 right-[3.25rem] z-20 grid h-11 w-11 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#888FFF]"
      >
        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#151515]/70 text-white transition-colors group-hover/toggle:bg-[#151515]">
          <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
            {playing ? (
              <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" />
            ) : (
              <path d="M3 1.2v9.6L10.5 6z" />
            )}
          </svg>
        </span>
      </button>
    </>
  );
}

type Props = {
  href: string;
  name: string;
  image: string;
  imageAlt: string;
  video?: string;
  /** Shape of the clip, which can be cropped on the card but not when enlarged. */
  shape: "4:3" | "2:1";
  /** Size and corners of the picture on the card. */
  className: string;
  sizes: string;
  /** The thin edge drawn over the picture, on desktop only. */
  outlineOnDesktop?: boolean;
  scroll?: boolean;
};

/** The picture on a project card. Resting the mouse on its clip enlarges it. */
export function CardMedia({
  href,
  name,
  image,
  imageAlt,
  video,
  shape,
  className,
  sizes,
  outlineOnDesktop = false,
  scroll,
}: Props) {
  const cardVideo = useRef<HTMLVideoElement>(null);
  const box = `w-full overflow-hidden bg-white/5 ${className}`;
  const picture = (
    <>
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
      />
      {video ? (
        <CardVideo src={video} name={name} outline={false} videoRef={cardVideo} />
      ) : null}
      {outlineOnDesktop ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] lg:block"
        />
      ) : null}
    </>
  );

  if (!video) return <div className={`relative ${box}`}>{picture}</div>;

  return (
    <HoverEnlarge
      label={`${name} video`}
      ratio={shape === "4:3" ? 4 / 3 : 2}
      href={href}
      scroll={scroll}
      className={box}
      enlarged={
        <EnlargedVideo
          src={video}
          name={name}
          poster={image}
          sizes={sizes}
          cardVideo={cardVideo}
        />
      }
    >
      {picture}
    </HoverEnlarge>
  );
}

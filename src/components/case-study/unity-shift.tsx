import React from "react";

const ACCENT = "#CFCFFF";

/** The outline every phone in the drawings shares. It runs off the bottom. */
function Phone({ children }: { children: React.ReactNode }) {
  return (
    <>
      <path
        d="M96 170V26a16 16 0 0 1 16-16h96a16 16 0 0 1 16 16v144"
        fill="rgb(255 255 255 / 0.04)"
        stroke="rgb(255 255 255 / 0.35)"
        strokeWidth="1.5"
      />
      {children}
    </>
  );
}

function Drawing({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 320 160"
      aria-hidden="true"
      className="h-28 w-full sm:h-auto [mask-image:linear-gradient(to_bottom,#000_65%,transparent)]"
    >
      {children}
    </svg>
  );
}

function EndlessForm() {
  return (
    <Drawing>
      <Phone>
        {Array.from({ length: 9 }, (_, row) => (
          <g key={row} transform={`translate(108 ${24 + row * 17})`}>
            <rect
              width={[34, 48, 28][row % 3]}
              height="3"
              rx="1.5"
              fill="rgb(255 255 255 / 0.45)"
            />
            <rect
              y="5.5"
              width="104"
              height="7"
              rx="2"
              fill="rgb(255 255 255 / 0.14)"
            />
          </g>
        ))}
      </Phone>
    </Drawing>
  );
}

function GuidedSteps() {
  return (
    <Drawing>
      <Phone>
        <path d="M118 32h84" stroke="rgb(255 255 255 / 0.3)" strokeWidth="2" />
        <path d="M118 32h42" stroke={ACCENT} strokeWidth="2" />
        <circle cx="118" cy="32" r="6" fill={ACCENT} />
        <circle cx="160" cy="32" r="6" fill={ACCENT} />
        <circle
          cx="202"
          cy="32"
          r="5.25"
          fill="#1c1c22"
          stroke="rgb(255 255 255 / 0.4)"
          strokeWidth="1.5"
        />
        <rect x="108" y="54" width="40" height="4" rx="2" fill="rgb(255 255 255 / 0.55)" />
        <rect x="108" y="63" width="104" height="18" rx="4" fill="rgb(255 255 255 / 0.16)" />
        <rect x="108" y="93" width="104" height="18" rx="9" fill={ACCENT} />
      </Phone>
    </Drawing>
  );
}

const PLATFORMS = ["Web", "iOS", "Android"];

function Platforms({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 36 320 100" aria-hidden="true" className="h-auto w-full">
      {PLATFORMS.map((name, index) => (
        <text
          key={name}
          x={60 + index * 100}
          y="118"
          textAnchor="middle"
          fontSize="13"
          fill="rgb(255 255 255 / 0.7)"
        >
          {name}
        </text>
      ))}
      {children}
    </svg>
  );
}

function MismatchedButtons() {
  return (
    <Platforms>
      <rect x="22" y="58" width="76" height="26" fill="rgb(255 255 255 / 0.3)" />
      <rect
        x="126"
        y="52"
        width="68"
        height="38"
        rx="19"
        fill="none"
        stroke="rgb(255 255 255 / 0.55)"
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />
      <rect x="236" y="62" width="48" height="18" rx="5" fill="rgb(255 255 255 / 0.6)" />
    </Platforms>
  );
}

function MatchingButtons() {
  return (
    <Platforms>
      <path d="M60 71h200" stroke={ACCENT} strokeOpacity="0.5" strokeWidth="1.5" />
      {PLATFORMS.map((name, index) => (
        <rect
          key={name}
          x={24 + index * 100}
          y="56"
          width="72"
          height="30"
          rx="15"
          fill={ACCENT}
        />
      ))}
    </Platforms>
  );
}

function ShiftCard({
  drawing,
  title,
  children,
}: {
  drawing: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="glass-card glass-card-top rounded-2xl p-5">
      {drawing}
      <h3 className="mt-4 text-xl font-medium tracking-tight text-foreground">
        {title}
      </h3>
      <p className="mt-2 text-base leading-6 text-white/75">{children}</p>
    </div>
  );
}

/** Points right between two cards, or down once they stack on a phone. */
function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-6 rotate-90 place-self-center sm:rotate-0"
      fill="none"
      stroke={ACCENT}
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

const PAIR = "grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:gap-4";

/** What was broken in UNATION, and the bet made on each part. */
export function UnityShift() {
  return (
    <div className="space-y-10 sm:space-y-5">
      <div className={PAIR}>
        <ShiftCard drawing={<EndlessForm />} title="One endless form">
          Most creators built events on their phones, with no progress
          indicator. People abandoned drafts or opened support tickets.
        </ShiftCard>
        <Arrow />
        <ShiftCard drawing={<GuidedSteps />} title="The bet: guided steps">
          Progressive disclosure and clear copy, so creators finish faster and
          open fewer support tickets.
        </ShiftCard>
      </div>
      <div className={PAIR}>
        <ShiftCard drawing={<MismatchedButtons />} title="Fragmentation everywhere">
          No shared tokens, inconsistent components. Hard to scale.
        </ShiftCard>
        <Arrow />
        <ShiftCard drawing={<MatchingButtons />} title="The bet: one system">
          Unify the components across web, iOS and Android.
        </ShiftCard>
      </div>
    </div>
  );
}

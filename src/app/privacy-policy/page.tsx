import type { Metadata } from "next";
import type React from "react";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { BackToHomeSection } from "@/components/layout/back-to-home-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ChangeCookieChoice } from "@/components/privacy/change-cookie-choice";

export const metadata: Metadata = {
  title: { absolute: "Privacy policy | Momina Rehman" },
  description:
    "What Momina Rehman’s portfolio collects about visitors, why, and how to change your cookie choice.",
};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="text-xl font-medium tracking-tight text-foreground sm:text-2xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

function TextLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      className="text-foreground underline decoration-[#888FFF] decoration-2 underline-offset-4 transition-colors hover:decoration-white"
    >
      {children}
    </a>
  );
}

const cookies = [
  {
    name: "_clck",
    from: "Microsoft Clarity",
    purpose: "Recognises your browser when you come back",
  },
  {
    name: "_clsk",
    from: "Microsoft Clarity",
    purpose: "Joins the pages you open into one visit",
  },
  {
    name: "_ga",
    from: "Google Analytics",
    purpose: "Tells one visitor from another",
  },
  {
    name: "_ga_2QDK457Q47",
    from: "Google Analytics",
    purpose: "Keeps track of your current visit",
  },
];

export default function PrivacyPolicy() {
  return (
    <div id="top" className="page-backdrop">
      <SmoothScroll />
      <SiteHeader />

      <main className="mx-auto w-full max-w-2xl px-5 pt-12 pb-8 text-base leading-7 text-white/75 sm:px-8 md:px-10 md:pt-20">
        <h1 className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          Privacy policy
        </h1>
        <p className="mt-4 text-sm text-white/60">
          Last updated 27 December 2026
        </p>
        <p className="mt-8">
          I’m Momina Rehman, and this is my portfolio. I’m responsible for the
          information it collects. If you have a question about it, email{" "}
          <TextLink href="mailto:info@hello-mona.com">
            info@hello-mona.com
          </TextLink>
          .
        </p>

        <Section title="Your cookie choice">
          <p>
            Analytics cookies are off unless you accept them. The site works the
            same either way, and you can change your mind whenever you like.
          </p>
          <ChangeCookieChoice />
          <p>
            If you switch from Accept to Decline, the page reloads without the
            analytics tools and the cookies listed below are deleted.
          </p>
        </Section>

        <Section title="What I collect if you accept">
          <p>I use two tools to see what works on my site and what doesn’t.</p>
          <ul className="list-disc space-y-3 pl-5">
            <li>
              <strong className="font-medium text-foreground">
                Microsoft Clarity
              </strong>{" "}
              records how you use the site: the pages you open, where you click,
              how far you scroll and how your mouse moves. I see this as
              heatmaps and as replays of visits.
            </li>
            <li>
              <strong className="font-medium text-foreground">
                Google Analytics
              </strong>{" "}
              counts visits, and shows which pages people open and which site or
              search brought them here.
            </li>
          </ul>
          <p>
            Both also collect your type of device and browser, and use your IP
            address to work out roughly where you are. I don’t use any of this
            to find out who you are, and I don’t use it for advertising.
          </p>
          <p>
            The legal basis for this is your consent, which you give by choosing
            Accept.
          </p>
        </Section>

        <Section title="The cookies">
          <ul className="divide-y divide-white/15 border-y border-white/15">
            {cookies.map(({ name, from, purpose }) => (
              <li key={name} className="py-3">
                <code className="text-sm text-foreground">{name}</code>
                <span className="block text-sm leading-6">
                  {from}. {purpose}.
                </span>
              </li>
            ))}
          </ul>
          <p>
            Clarity also contacts Microsoft’s own servers, where Microsoft may
            set cookies of its own, such as MUID and CLID, to recognise your
            browser. My site can’t delete those, but you can in your browser’s
            settings.
          </p>
          <p>
            Your answer to the cookie question is also saved in your browser, so
            the site doesn’t ask on every page. It stays there until you clear
            your browser’s data for this site.
          </p>
        </Section>

        <Section title="Who handles it, and for how long">
          <p>
            Microsoft and Google process this information, and may do so outside
            the UK, including in the United States. Their own policies explain
            how they use and protect it:{" "}
            <TextLink href="https://www.microsoft.com/privacy/privacystatement">
              Microsoft Privacy Statement
            </TextLink>{" "}
            and{" "}
            <TextLink href="https://policies.google.com/privacy">
              Google Privacy Policy
            </TextLink>
            .
          </p>
          <p>
            Clarity deletes most replays after 30 days, and heatmaps and any
            replays I save after 9 months. Google Analytics deletes data linked
            to its cookies after 14 months at most.
          </p>
        </Section>

        <Section title="What happens without analytics">
          <p>
            Whatever you choose, the company that hosts this site receives your
            IP address, because it needs it to send you the pages. The site is
            hosted on GitHub Pages, and the{" "}
            <TextLink href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
              GitHub Privacy Statement
            </TextLink>{" "}
            covers this.
          </p>
          <p>
            Two case studies have a FigJam board inside a section that starts
            closed. If you open that section, the board loads from Figma, which
            may set its own cookies. The{" "}
            <TextLink href="https://www.figma.com/legal/privacy/">
              Figma Privacy Policy
            </TextLink>{" "}
            covers this.
          </p>
        </Section>

        <Section title="Your rights">
          <p>
            You can ask me for a copy of the information I hold about you, or
            ask me to correct or delete it. Email{" "}
            <TextLink href="mailto:info@hello-mona.com">
              info@hello-mona.com
            </TextLink>
            . If you’re unhappy with how I’ve handled it, you can complain to
            the{" "}
            <TextLink href="https://ico.org.uk/make-a-complaint/">
              Information Commissioner’s Office
            </TextLink>
            , the UK’s data protection regulator.
          </p>
        </Section>
      </main>

      <BackToHomeSection />

      <SiteFooter />
    </div>
  );
}

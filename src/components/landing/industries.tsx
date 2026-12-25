/** Industries of the companies and products Mona has designed for, newest first. */
const INDUSTRIES = [
  "Semiconductors", // KLA
  "HealthTech and neurotechnology", // Samphire Neuroscience
  "Recruitment and HR tech", // Gaia
  "EdTech", // SudoStudy
  "Events and entertainment", // UNATION
  "Developer tools", // GitStart
  "FinTech", // FundFluent
  "Parenting and family wellbeing", // Parentify
  "Food delivery", // Freakn Fast
  "Freelance marketplaces", // Smarta Work
  "Market research", // FWIW
];

export function Industries() {
  return (
    <section aria-labelledby="industries-heading">
      <h2 id="industries-heading" className="text-sm text-white/55">
        Industries I’ve worked with
      </h2>
      <ul className="mt-3 grid grid-cols-1 gap-x-8 gap-y-1 text-base leading-6 text-white/90 sm:grid-cols-2 lg:grid-cols-1">
        {INDUSTRIES.map((industry) => (
          <li key={industry}>{industry}</li>
        ))}
      </ul>
    </section>
  );
}

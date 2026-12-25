export type Testimonial = {
  name: string;
  role: string;
  /** How they worked with Mona. */
  relationship: string;
  photo: string;
  /** Their own words from LinkedIn. "…" marks where sentences are left out. */
  quote: string;
};

export const LINKEDIN_RECOMMENDATIONS_URL =
  "https://www.linkedin.com/in/mominarehman/details/recommendations/?detailScreenTabIndex=0";

export const testimonials: Testimonial[] = [
  {
    name: "Dan Purvis",
    role: "Senior B2B Marketing Leader",
    relationship: "Managed me at Gaia",
    photo: "/testimonials/dan-purvis.png",
    quote:
      "I had the pleasure of managing Momina at Gaia, and I can say with complete confidence that she is one of the most talented, thoughtful and high-quality creatives I have worked with. … She has a rare ability to combine strong creative instincts with real commercial awareness, always balancing speed, clarity and quality.",
  },
  {
    name: "Arslan Arshad",
    role: "Building @Google",
    relationship: "Managed me at SudoStudy",
    photo: "/testimonials/arslan-arshad.png",
    quote:
      "Beyond the metrics, Momina’s crystal-clear documentation and regular design walkthroughs became essential touchpoints for developers, product managers, and our marketing team, ensuring everyone moved in lockstep. Her blend of user-centered research, analytical rigor, and hands-on collaboration makes her an invaluable asset to any product team.",
  },
  {
    name: "Jenny Au",
    role: "Founder & CEO, FundFluent",
    relationship: "Client",
    photo: "/other-projects/Fund_Fluent/jenny-au.avif",
    quote:
      "Momina's work ethic is unmatched. She took the time to understand the core problems we wanted to solve, going above and beyond the project brief. Her thought-provoking questions and genuine interest in the problem, not just the solution, were truly appreciated.",
  },
  {
    name: "Gregory Milano",
    role: "Product Manager",
    relationship: "Managed me at UNATION",
    photo: "/testimonials/gregory-milano.png",
    quote:
      "Momina is a truly spectacular product designer. She has in-depth knowledge and passion for an intuitive user experience and has very advanced UI skills, always keeping up with design trends. … She is an invaluable asset to any product team that values aesthetics and first-class design 🙌.",
  },
  {
    name: "Saima Omar",
    role: "Content Marketing Lead & SEO Strategist",
    relationship: "Worked on the same team",
    photo: "/testimonials/saima-omar.png",
    quote:
      "An absolutely phenomenal UX designer. … She’s exceptional. Not every designer has her level of care and detail. … Overall, she’s a fantastic team player, she works fast and her end result is breathtakingly beautiful.",
  },
  {
    name: "Nathan Patton",
    role: "Founder, Anyday.design",
    relationship: "Client",
    photo: "/testimonials/nathan-patton.png",
    quote:
      "Momina's ability to perceive the needs of our business and convert their ideas into concrete, visually pleasing results has been an invaluable asset to us. She has a keen eye for aesthetics and detail, and she is always up-to-date with the latest trends and advancements in design.",
  },
  {
    name: "Hamza Zia",
    role: "Tinkering with Agents",
    relationship: "Client at GitStart",
    photo: "/testimonials/hamza-zia.png",
    quote:
      "I had the pleasure of working with Momina as our first in-house designer at GitStart. She went on to revamp our marketing site and developed the MVP for our dashboard. Working with her was a blast. She is a natural team player, and takes feedback very seriously. She would be an amazing asset for any company and we wish her all the best!",
  },
];

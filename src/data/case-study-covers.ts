/**
 * The picture and silent loop on each case study's card. The homepage and the
 * "Explore more" carousel both read this, so they always match. Projects under
 * /projects keep theirs in other-projects.ts, which both read too.
 */
export type CardCover = {
  coverImage: string;
  coverImageAlt: string;
  /** Plays over `coverImage`, which should match its first frame. */
  coverVideo?: string;
};

export const caseStudyCovers = {
  sudostudy: {
    coverImage: "/case-studies/cards/sudostudy-loop-poster.jpg",
    coverImageAlt:
      "The redesigned SudoStudy Physics dashboard, with scores and recommended topics",
    coverVideo: "/case-studies/cards/sudostudy-loop.mp4",
  },
  unation: {
    coverImage: "/case-studies/cards/unation-loop-poster.jpg",
    coverImageAlt:
      "The Unity design system on desktop beside UNATION's redesigned create event screen on a phone",
    coverVideo: "/case-studies/cards/unation-loop.mp4",
  },
  parentify: {
    coverImage: "/case-studies/cards/parentify-loop-poster.jpg",
    coverImageAlt:
      "The Parentify home screen, with a mood check-in and quizzes for parents",
    coverVideo: "/case-studies/cards/parentify-loop.mp4",
  },
} satisfies Record<string, CardCover>;

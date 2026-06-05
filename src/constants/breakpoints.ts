/** Responsive layout breakpoints — phone-first, tablet content column. */
export const breakpoints = {
  tablet: 600,
  contentMaxWidth: 720,
} as const;

export type Breakpoints = typeof breakpoints;

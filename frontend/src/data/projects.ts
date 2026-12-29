export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  href?: string;
}

/**
 * Selected work archive.
 * Intentionally empty while ARJUNA 00AM is completing its initial client engagements.
 * Add verified case studies here to populate the Selected Work section automatically.
 */
export const SELECTED_PROJECTS: ProjectCaseStudy[] = [];

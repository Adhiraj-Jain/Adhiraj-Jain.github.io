export type Profile = { network: string; username: string; url: string };

export type SiteContent = {
  name: string;
  role: string;
  location: string;
  url: string;
  headline: string;
  tagline: string;
  statusLine: string;
  lead: string;
  roleNarrative: string;
  resumePdf: string;
  profiles: Profile[];
  focusAreas: { title: string; text: string }[];
  photoIntro: string;
};

export type Position = {
  title: string;
  period: string;
  location: string;
  summary: string;
  highlights?: string[];
};
export type Company = { company: string; positions: Position[] };

export type ProjectCategory = "ai" | "technical" | "finance";
export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  featured: boolean;
  date: string;
  summary: string[];
  aim?: string;
  details?: string[];
  tech?: string[];
  image: string;
  links?: Partial<Record<"website" | "github" | "report" | "prototype", string>>;
  linkLabel?: string;
};

export type SkillTool = { name: string; icon?: string };
export type SkillsContent = {
  aiModels: { name: string; vendor?: string; icon?: string; primary?: boolean }[];
  aiTooling: { label: string; tools: SkillTool[] }[];
  awsServiceCount: number;
  awsServices: { label: string; skills: string[] }[];
  engineering: Record<string, { label: string; skills: string[] }>;
};

export type EducationContent = {
  education: { institution: string; degree: string; period: string }[];
  certifications: { name: string; institution: string; year: string }[];
  awards: { name: string; institution: string; year: string }[];
};

export type CommunityItem = {
  company: string;
  positions: { title?: string; period?: string; location?: string; summary?: string }[];
};

export type GalleryCategory = "landscapes" | "photowalks";
export type GalleryPhoto = {
  id: string;
  category: GalleryCategory;
  title: string;
  src: string;
  thumb: string;
  width: number;
  height: number;
  blur?: string;
  taken?: string;
  exif?: { focal?: string; aperture?: string; shutter?: string; iso?: string; camera?: string };
};

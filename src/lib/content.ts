import site from "../../content/site.json";
import about from "../../content/about.json";
import work from "../../content/work.json";
import projects from "../../content/projects.json";
import skills from "../../content/skills.json";
import education from "../../content/education.json";
import community from "../../content/community.json";
import gallery from "../content/gallery.generated.json";
import type {
  Company,
  CommunityItem,
  EducationContent,
  GalleryPhoto,
  Project,
  SiteContent,
  SkillsContent,
} from "./types";

// All editable content lives in /content/*.json. Edit those files, not this one.
export const siteContent = site as SiteContent;
export const aboutContent = about as { paragraphs: string[] };
export const workContent = work as Company[];
export const projectsContent = projects as Project[];
export const skillsContent = skills as SkillsContent;
export const educationContent = education as EducationContent;
export const communityContent = community as CommunityItem[];
export const galleryPhotos = gallery as GalleryPhoto[];

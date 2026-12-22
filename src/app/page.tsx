import { Nav } from "@/components/Nav";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Viewfinder } from "@/components/Viewfinder";
import { Background, Contact, FocusAreas, Hero, Skills } from "@/components/Sections";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { galleryPhotos, projectsContent, siteContent } from "@/lib/content";

export default function Home() {
  const featured = projectsContent.filter((p) => p.featured);
  const rest = projectsContent.filter((p) => !p.featured);
  return (
    <>
      <Nav />
      <main className="home rel">
        <Hero />
        <FocusAreas />
        <section className="cols" id="experience">
          <ExperienceTimeline />
          <Background />
        </section>
        <section id="projects">
          <h2 className="t">Featured projects</h2>
          <ProjectsSection featured={featured} rest={rest} />
        </section>
        <Skills />
        <Viewfinder photos={galleryPhotos} intro={siteContent.photoIntro} />
        <Contact />
      </main>
    </>
  );
}

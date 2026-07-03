import Image from "next/image";
import HeroSection from "@/components/portfolio/HeroSection";
import ProjectCard from "@/components/portfolio/ProjectCard";
import SkillBadge from "@/components/portfolio/SkillBadge";
import ExperienceCard from "@/components/portfolio/ExperienceCard";
import { getColorPalette, paletteToCssVars } from "@/lib/colorPalettes";
import type { PublicPortfolio, SkillCategory } from "@/types";

const CATEGORIES: SkillCategory[] = ["Frontend", "Backend", "Tools"];

export default function SidebarTemplate({
  data,
}: {
  data: PublicPortfolio;
}): React.JSX.Element {
  const { user, portfolio, projects, experience } = data;
  const { sections } = portfolio;
  const palette = getColorPalette(portfolio.colorScheme);

  const navItems = [
    sections.showHero ? { id: "hero", label: "About" } : null,
    sections.showProjects && projects.length > 0
      ? { id: "projects", label: "Projects" }
      : null,
    sections.showSkills && user.skills.length > 0
      ? { id: "skills", label: "Skills" }
      : null,
    sections.showExperience && experience.length > 0
      ? { id: "experience", label: "Experience" }
      : null,
    sections.showContact ? { id: "contact", label: "Contact" } : null,
  ].filter(Boolean) as Array<{ id: string; label: string }>;

  return (
    <div
      className="min-h-screen bg-[var(--df-bg)] text-[var(--df-text)] lg:flex"
      style={paletteToCssVars(palette)}
    >
      <aside className="border-b border-[color:var(--df-accent)]/15 bg-[var(--df-surface)] px-6 py-10 lg:fixed lg:inset-y-0 lg:w-72 lg:border-b-0 lg:border-r lg:px-8">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          {user.avatar ? (
            <Image
              src={user.avatar}
              alt={user.name}
              width={88}
              height={88}
              className="rounded-full border-2 border-[color:var(--df-accent)]/30"
            />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[color:var(--df-accent)]/10 text-3xl font-bold text-[var(--df-accent)]">
              {user.name.charAt(0).toUpperCase()}
            </div>
          )}
          <h1 className="mt-4 text-xl font-bold text-[var(--df-text)]">
            {user.name}
          </h1>
          {user.location ? (
            <p className="mt-1 text-sm text-[var(--df-muted)]">{user.location}</p>
          ) : null}
        </div>

        <nav className="mt-8 hidden flex-col gap-2 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-md px-3 py-2 text-sm text-[var(--df-muted)] transition-colors hover:bg-[color:var(--df-accent)]/10 hover:text-[var(--df-accent)]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </aside>

      <main className="flex-1 lg:ml-72">
        <div className="container max-w-4xl px-6 py-12 lg:px-10">
          {sections.showHero ? (
            <section id="hero" className="mb-16 scroll-mt-8">
              <HeroSection user={user} variant="sidebar" />
            </section>
          ) : null}

          {sections.showProjects && projects.length > 0 ? (
            <section id="projects" className="mb-16 scroll-mt-8">
              <h2 className="mb-6 text-2xl font-bold text-[var(--df-text)]">
                Projects
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {projects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    variant="sidebar"
                  />
                ))}
              </div>
            </section>
          ) : null}

          {sections.showSkills && user.skills.length > 0 ? (
            <section id="skills" className="mb-16 scroll-mt-8">
              <h2 className="mb-6 text-2xl font-bold text-[var(--df-text)]">
                Skills
              </h2>
              <div className="space-y-6">
                {CATEGORIES.map((category) => {
                  const skills = user.skills.filter(
                    (skill) => skill.category === category
                  );
                  if (skills.length === 0) {
                    return null;
                  }
                  return (
                    <div key={category}>
                      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--df-muted)]">
                        {category}
                      </h3>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {skills.map((skill) => (
                          <SkillBadge
                            key={skill.name}
                            skill={skill}
                            variant="sidebar"
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ) : null}

          {sections.showExperience && experience.length > 0 ? (
            <section id="experience" className="mb-16 scroll-mt-8">
              <h2 className="mb-6 text-2xl font-bold text-[var(--df-text)]">
                Experience &amp; Education
              </h2>
              <div className="max-w-2xl">
                {experience.map((entry) => (
                  <ExperienceCard
                    key={entry.id}
                    experience={entry}
                    variant="sidebar"
                  />
                ))}
              </div>
            </section>
          ) : null}

          {sections.showContact ? (
            <section id="contact" className="scroll-mt-8">
              <h2 className="mb-4 text-2xl font-bold text-[var(--df-text)]">
                Contact
              </h2>
              <a
                href={`mailto:${user.email}`}
                className="text-[var(--df-accent)] hover:text-[var(--df-accent-secondary)]"
              >
                {user.email}
              </a>
            </section>
          ) : null}
        </div>
      </main>
    </div>
  );
}

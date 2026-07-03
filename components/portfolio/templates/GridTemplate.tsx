import HeroSection from "@/components/portfolio/HeroSection";
import ProjectCard from "@/components/portfolio/ProjectCard";
import SkillBadge from "@/components/portfolio/SkillBadge";
import ExperienceCard from "@/components/portfolio/ExperienceCard";
import { getColorPalette, paletteToCssVars } from "@/lib/colorPalettes";
import type { PublicPortfolio, SkillCategory } from "@/types";

const CATEGORIES: SkillCategory[] = ["Frontend", "Backend", "Tools"];

export default function GridTemplate({
  data,
}: {
  data: PublicPortfolio;
}): React.JSX.Element {
  const { user, portfolio, projects, experience } = data;
  const { sections } = portfolio;
  const palette = getColorPalette(portfolio.colorScheme);
  const featuredProjects = projects.filter((project) => project.featured);
  const regularProjects = projects.filter((project) => !project.featured);
  const displayProjects =
    featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 3);

  return (
    <div
      className="min-h-screen bg-[var(--df-bg)] text-[var(--df-text)]"
      style={paletteToCssVars(palette)}
    >
      <div className="container max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:auto-rows-[minmax(140px,auto)]">
          {sections.showHero ? (
            <section
              className="rounded-2xl border border-[color:var(--df-accent)]/20 bg-[var(--df-surface)] p-8 md:col-span-7 md:row-span-2"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, color-mix(in srgb, var(--df-accent) 12%, var(--df-surface)), var(--df-surface))",
              }}
            >
              <HeroSection user={user} variant="grid" />
            </section>
          ) : null}

          {sections.showProjects && displayProjects.length > 0 ? (
            <>
              {displayProjects.slice(0, 1).map((project) => (
                <section
                  key={project.id}
                  className="md:col-span-5 md:row-span-2"
                >
                  <ProjectCard project={project} variant="grid" />
                </section>
              ))}
              {displayProjects.slice(1, 3).map((project) => (
                <section key={project.id} className="md:col-span-6">
                  <ProjectCard project={project} variant="grid" />
                </section>
              ))}
            </>
          ) : null}

          {sections.showSkills && user.skills.length > 0 ? (
            <section className="rounded-2xl border border-[color:var(--df-accent)]/20 bg-[var(--df-surface)] p-6 md:col-span-4">
              <h2 className="mb-4 text-lg font-bold text-[var(--df-accent)]">
                Skills
              </h2>
              <div className="space-y-4">
                {CATEGORIES.map((category) => {
                  const skills = user.skills.filter(
                    (skill) => skill.category === category
                  );
                  if (skills.length === 0) {
                    return null;
                  }
                  return (
                    <div key={category}>
                      <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--df-muted)]">
                        {category}
                      </h3>
                      <div className="space-y-2">
                        {skills.slice(0, 3).map((skill) => (
                          <SkillBadge
                            key={skill.name}
                            skill={skill}
                            variant="grid"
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
            <section className="rounded-2xl border border-[color:var(--df-accent)]/20 bg-[var(--df-surface)] p-6 md:col-span-8">
              <h2 className="mb-4 text-lg font-bold text-[var(--df-accent)]">
                Experience
              </h2>
              <div className="max-w-xl">
                {experience.slice(0, 3).map((entry) => (
                  <ExperienceCard
                    key={entry.id}
                    experience={entry}
                    variant="grid"
                  />
                ))}
              </div>
            </section>
          ) : null}

          {sections.showContact ? (
            <section className="flex flex-col justify-center rounded-2xl border border-[color:var(--df-accent)]/20 bg-[var(--df-surface)] p-6 md:col-span-4">
              <h2 className="mb-2 text-lg font-bold text-[var(--df-accent)]">
                Contact
              </h2>
              <a
                href={`mailto:${user.email}`}
                className="text-sm text-[var(--df-text)] hover:text-[var(--df-accent)]"
              >
                {user.email}
              </a>
            </section>
          ) : null}
        </div>

        {sections.showProjects && regularProjects.length > 0 ? (
          <section className="mt-8">
            <h2 className="mb-6 text-2xl font-bold text-[var(--df-accent)]">
              More projects
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {regularProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  variant="grid"
                />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}

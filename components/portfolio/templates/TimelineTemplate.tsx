import HeroSection from "@/components/portfolio/HeroSection";
import ProjectCard from "@/components/portfolio/ProjectCard";
import SkillBadge from "@/components/portfolio/SkillBadge";
import ExperienceCard from "@/components/portfolio/ExperienceCard";
import PortfolioBackgroundFX from "@/components/portfolio/PortfolioBackgroundFX";
import { getColorPalette, paletteToCssVars } from "@/lib/colorPalettes";
import type { PublicPortfolio, SkillCategory } from "@/types";

const CATEGORIES: SkillCategory[] = ["Frontend", "Backend", "Tools"];

export default function TimelineTemplate({
  data,
}: {
  data: PublicPortfolio;
}): React.JSX.Element {
  const { user, portfolio, projects, experience } = data;
  const { sections } = portfolio;
  const palette = getColorPalette(portfolio.colorScheme);

  return (
    <div
      className="min-h-screen bg-[var(--df-bg)] text-[var(--df-text)]"
      style={paletteToCssVars(palette)}
    >
      {sections.showHero ? (
        <section className="relative overflow-hidden border-b border-[color:var(--df-accent)]/15 bg-[var(--df-surface)] py-16">
          <PortfolioBackgroundFX accentColor={palette.accent} />
          <div className="container relative z-10 max-w-3xl">
            <HeroSection user={user} variant="timeline" />
          </div>
        </section>
      ) : null}

      <div className="container max-w-3xl py-16">
        {sections.showExperience && experience.length > 0 ? (
          <section className="mb-20">
            <h2 className="mb-10 font-mono text-2xl font-bold text-[var(--df-accent)]">
              Timeline
            </h2>
            <div className="relative border-l border-[color:var(--df-accent)]/30 pl-8">
              {experience.map((entry) => (
                <ExperienceCard
                  key={entry.id}
                  experience={entry}
                  variant="timeline"
                />
              ))}
            </div>
          </section>
        ) : null}

        {sections.showProjects && projects.length > 0 ? (
          <section className="mb-20">
            <h2 className="mb-8 font-mono text-2xl font-bold text-[var(--df-accent)]">
              Projects
            </h2>
            <div className="space-y-6">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  variant="timeline"
                />
              ))}
            </div>
          </section>
        ) : null}

        {sections.showSkills && user.skills.length > 0 ? (
          <section className="mb-20">
            <h2 className="mb-8 font-mono text-2xl font-bold text-[var(--df-accent)]">
              Skills
            </h2>
            <div className="space-y-8">
              {CATEGORIES.map((category) => {
                const skills = user.skills.filter(
                  (skill) => skill.category === category
                );
                if (skills.length === 0) {
                  return null;
                }
                return (
                  <div key={category}>
                    <h3 className="mb-3 font-mono text-sm uppercase tracking-wider text-[var(--df-muted)]">
                      {category}
                    </h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {skills.map((skill) => (
                        <SkillBadge
                          key={skill.name}
                          skill={skill}
                          variant="timeline"
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ) : null}

        {sections.showContact ? (
          <section className="text-center">
            <h2 className="mb-4 font-mono text-2xl font-bold text-[var(--df-accent)]">
              Contact
            </h2>
            <a
              href={`mailto:${user.email}`}
              className="font-mono text-[var(--df-accent)] hover:text-[var(--df-accent-secondary)]"
            >
              {user.email}
            </a>
          </section>
        ) : null}
      </div>
    </div>
  );
}

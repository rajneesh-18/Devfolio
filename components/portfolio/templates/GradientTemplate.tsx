import HeroSection from "@/components/portfolio/HeroSection";
import ProjectCard from "@/components/portfolio/ProjectCard";
import SkillBadge from "@/components/portfolio/SkillBadge";
import ExperienceCard from "@/components/portfolio/ExperienceCard";
import PortfolioBackgroundFX from "@/components/portfolio/PortfolioBackgroundFX";
import { getColorPalette, paletteToCssVars } from "@/lib/colorPalettes";
import type { PublicPortfolio, SkillCategory } from "@/types";

const CATEGORIES: SkillCategory[] = ["Frontend", "Backend", "Tools"];

export default function GradientTemplate({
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
        <section
          className="relative overflow-hidden py-20"
          style={{
            backgroundImage: `linear-gradient(135deg, var(--df-accent), var(--df-accent-secondary))`,
          }}
        >
          <PortfolioBackgroundFX accentColor={palette.text} />
          <div className="container relative z-10 max-w-5xl">
            <HeroSection user={user} variant="gradient" />
          </div>
        </section>
      ) : null}

      <div className="container max-w-5xl py-16">
        {sections.showSkills && user.skills.length > 0 ? (
          <section className="mb-20">
            <h2 className="mb-8 text-center text-3xl font-extrabold text-[var(--df-accent)]">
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
                    <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-[var(--df-accent-secondary)]">
                      {category}
                    </h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                      {skills.map((skill) => (
                        <SkillBadge
                          key={skill.name}
                          skill={skill}
                          variant="gradient"
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ) : null}

        {sections.showProjects && projects.length > 0 ? (
          <section className="mb-20">
            <h2 className="mb-8 text-center text-3xl font-extrabold text-[var(--df-accent)]">
              Projects
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  variant="gradient"
                />
              ))}
            </div>
          </section>
        ) : null}

        {sections.showExperience && experience.length > 0 ? (
          <section className="mb-20">
            <h2 className="mb-8 text-center text-3xl font-extrabold text-[var(--df-accent)]">
              Experience &amp; Education
            </h2>
            <div className="mx-auto max-w-2xl">
              {experience.map((entry) => (
                <ExperienceCard
                  key={entry.id}
                  experience={entry}
                  variant="gradient"
                />
              ))}
            </div>
          </section>
        ) : null}

        {sections.showContact ? (
          <section className="text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-[var(--df-accent)]">
              Get in touch
            </h2>
            <a
              href={`mailto:${user.email}`}
              className="text-lg font-semibold text-[var(--df-accent)] hover:text-[var(--df-accent-secondary)]"
            >
              {user.email}
            </a>
          </section>
        ) : null}
      </div>
    </div>
  );
}

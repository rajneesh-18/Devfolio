import HeroSection from "@/components/portfolio/HeroSection";
import ProjectCard from "@/components/portfolio/ProjectCard";
import SkillBadge from "@/components/portfolio/SkillBadge";
import ExperienceCard from "@/components/portfolio/ExperienceCard";
import PortfolioBackgroundFX from "@/components/portfolio/PortfolioBackgroundFX";
import type { PublicPortfolio, SkillCategory } from "@/types";

const CATEGORIES: SkillCategory[] = ["Frontend", "Backend", "Tools"];

export default function MinimalTemplate({
  data,
}: {
  data: PublicPortfolio;
}): React.JSX.Element {
  const { user, portfolio, projects, experience } = data;
  const { sections } = portfolio;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="container max-w-5xl py-16">
        {sections.showHero ? (
          <section className="relative mb-20 overflow-hidden rounded-3xl border bg-slate-50 py-16">
            <PortfolioBackgroundFX variant="minimal" />
            <div className="relative z-10">
              <HeroSection user={user} variant="minimal" />
            </div>
          </section>
        ) : null}

        {sections.showSkills && user.skills.length > 0 ? (
          <section className="mb-20">
            <h2 className="mb-8 text-center text-2xl font-bold tracking-tight">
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
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-500">
                      {category}
                    </h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                      {skills.map((skill) => (
                        <SkillBadge
                          key={skill.name}
                          skill={skill}
                          variant="minimal"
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
            <h2 className="mb-8 text-center text-2xl font-bold tracking-tight">
              Projects
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  variant="minimal"
                />
              ))}
            </div>
          </section>
        ) : null}

        {sections.showExperience && experience.length > 0 ? (
          <section className="mb-20">
            <h2 className="mb-8 text-center text-2xl font-bold tracking-tight">
              Experience &amp; Education
            </h2>
            <div className="mx-auto max-w-2xl">
              {experience.map((entry) => (
                <ExperienceCard
                  key={entry.id}
                  experience={entry}
                  variant="minimal"
                />
              ))}
            </div>
          </section>
        ) : null}

        {sections.showContact ? (
          <section className="text-center">
            <h2 className="mb-4 text-2xl font-bold tracking-tight">
              Get in touch
            </h2>
            <a
              href={`mailto:${user.email}`}
              className="text-lg text-slate-900 underline underline-offset-4 hover:text-slate-600"
            >
              {user.email}
            </a>
          </section>
        ) : null}
      </div>
    </div>
  );
}

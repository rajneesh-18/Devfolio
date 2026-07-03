import HeroSection from "@/components/portfolio/HeroSection";
import ProjectCard from "@/components/portfolio/ProjectCard";
import SkillBadge from "@/components/portfolio/SkillBadge";
import ExperienceCard from "@/components/portfolio/ExperienceCard";
import PortfolioBackgroundFX from "@/components/portfolio/PortfolioBackgroundFX";
import type { PublicPortfolio, SkillCategory } from "@/types";

const CATEGORIES: SkillCategory[] = ["Frontend", "Backend", "Tools"];

export default function GradientTemplate({
  data,
}: {
  data: PublicPortfolio;
}): React.JSX.Element {
  const { user, portfolio, projects, experience } = data;
  const { sections } = portfolio;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {sections.showHero ? (
        <section className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500 py-20">
          <PortfolioBackgroundFX variant="gradient" />
          <div className="container relative z-10 max-w-5xl">
            <HeroSection user={user} variant="gradient" />
          </div>
        </section>
      ) : null}

      <div className="container max-w-5xl py-16">
        {sections.showSkills && user.skills.length > 0 ? (
          <section className="mb-20">
            <h2 className="mb-8 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-center text-3xl font-extrabold text-transparent">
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
                    <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-purple-500">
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
            <h2 className="mb-8 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-center text-3xl font-extrabold text-transparent">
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
            <h2 className="mb-8 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-center text-3xl font-extrabold text-transparent">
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
            <h2 className="mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-3xl font-extrabold text-transparent">
              Get in touch
            </h2>
            <a
              href={`mailto:${user.email}`}
              className="text-lg font-semibold text-purple-600 hover:text-blue-600"
            >
              {user.email}
            </a>
          </section>
        ) : null}
      </div>
    </div>
  );
}

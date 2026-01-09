import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';

export default function Home() {
  return (
    <div>
      <Hero />
      <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-slate-50 mb-12">
            Mes Projets
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard
              title="Projet 1"
              description="Description du projet 1"
              link="#"
            />
            <ProjectCard
              title="Projet 2"
              description="Description du projet 2"
              link="#"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
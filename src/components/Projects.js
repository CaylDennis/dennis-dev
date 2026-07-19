const projects = [
  {
    title: "E-Commerce Dashboard Layout",
    description:
      "A functional UI container mockup featuring responsive grids and persistent state sidebar navigation elements.",
    tags: ["React", "Tailwind CSS"],
    image: "/assets/img/project1.PNG",
  },
  {
    title: "Interactive Data Visualization Canvas",
    description:
      "Front-end layout engineered for rendering dynamic charts, dark mode toggles, and performance optimization.",
    tags: ["JavaScript", "Sass"],
  },
  {
    title: "Interactive Data Visualization Canvas",
    description:
      "Front-end layout engineered for rendering dynamic charts, dark mode toggles, and performance optimization.",
    tags: ["JavaScript", "Sass"],
  },
  {
    title: "Interactive Data Visualization Canvas",
    description:
      "Front-end layout engineered for rendering dynamic charts, dark mode toggles, and performance optimization.",
    tags: ["JavaScript", "Sass"],
  },
];

function ProjectCard({ project }) {
  return (
    <div className="bg-bg-card rounded-lg overflow-hidden border border-white/5 transition-transform duration-300 hover:-translate-y-1 hover:border-sky-blue/30">
      <div className="h-[200px] project-image-placeholder flex items-center justify-center text-white/20 font-semibold">
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        ) : (
          "Project Preview Thumbnail"
        )}
      </div>
      <div className="p-6">
        <h4 className="text-xl mb-2">{project.title}</h4>
        <p className="text-text-muted text-sm mb-4">{project.description}</p>
        <div className="flex gap-2 flex-wrap">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-sky-blue/10 text-sky-blue py-1 px-2.5 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 border-b border-sky-blue/10">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-4xl mb-12 border-l-4 border-sky-blue pl-4">
          Featured <span className="text-sky-blue">Projects</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

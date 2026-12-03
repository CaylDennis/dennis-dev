const projects = [
  {
    title: "E-Commerce Platform Development",
    description:
      "A functional UI container mockup featuring responsive grids and persistent state sidebar navigation elements.",
    tags: ["Liquid", "Sass", "JavaScript"],
    image: "/images/project1.jpg",
  },
  {
    title: "Real Estate Websites",
    description:
      "A dynamic property listing platform featuring responsive layouts, property showcases, and intuitive navigation for browsing real estate listings.",
    tags: ["Laravel", "JavaScript", "Sass"],
    image: "/images/project2.jpg",
  },
  {
    title: "Cleaning Business Websites",
    description:
      "A professional business website showcasing cleaning services, company information, and responsive layouts with clear service navigation.",
    tags: ["PHP", "Sass", "JavaScript"],
    image: "/images/project3.jpg",
  },
  {
    title: "IT Industry Websites",
    description:
      "A modern corporate website featuring technology-focused content, responsive components, and streamlined navigation for IT services and solutions.",
    tags: ["Next.js", "React", "Tailwind CSS", "JavaScript"],
    image: "/images/project4.jpg",
  },
  {
  title: "Static Websites for Small Businesses",
  description:
    "A collection of lightweight business websites featuring responsive layouts, service showcases, and user-friendly navigation tailored for small businesses.",
  tags: ["HTML5", "JavaScript", "CSS", "Bootstrap"],
  image: "/images/project5.jpg",
  },
];

function ProjectCard({ project }) {
  return (
    <div className="bg-bg-card rounded-lg overflow-hidden border border-white/5 transition-transform duration-300 hover:border-sky-blue/30 hover:scale-105 ease-in-out">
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
        <h2 className="text-4xl mb-12 border-l-4 border-sky-blue pl-4"
        data-aos="fade-right"
        >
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

const education = [
  {
    date: "2016 - 2018",
    title: "Science, Technology, Engineering, and Mathematics (STEM)",
    place: "Senior High School - Academic Strand",
  },
  {
    date: "2018 - 2022",
    title: "Bachelor of Science Graphics and Design",
    place: "Cebu Technological University",
  },
  {
    date: "2022",
    title: "Web Development Course",
    place: "TESDA Online Program",
  },
];

const languages = ["HTML5", "PHP", "Liquid", "JavaScript (ES6+)", "TypeScript", "SQL (Basic)", "Laravel (PHP framework)", "React (Javascript Library)"]
const styling = ["CSS3", "SCSS", "Tailwind", "Bootstrap"];
const tools = ["VS Code", "Git / GitHub", "Webpack / Vite", "Postman", "Chrome DevTools", "Node.js", "NPM"];
const designTools = [
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Figma",
  "Adobe Indesign",
  "Adobe XD",
];

function SkillGrid({ items }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {items.map((item) => (
        <div
          key={item}
          className="bg-bg-dark/50 p-3 rounded text-center text-sm border border-white/5 text-text-muted"
        >
          {item}
        </div>
      ))}
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 border-b border-sky-blue/10" data-aos="fade-up">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-4xl mb-12 border-l-4 border-sky-blue pl-4">
          About <span className="text-sky-blue">Me</span>
        </h2>

        <div className="grid grid-cols-1 gap-16">
          <div className="text-text-muted text-lg">
            <p>
              I am a passionate web developer focused on translating
              complex designs into functional, pixel-perfect web interfaces.
              Below is a summary of my background and core toolkit layout.
            </p>
          </div>

          {/* Educational Attainment */}
          <div>
            <h3 className="text-xl font-semibold">Educational Attainment</h3>
          <div className="flex flex-col gap-6 mt-8">
              {education.map((item) => (
                <div
                  key={item.title}
                  className="bg-bg-card p-6 rounded-md border-l-4 border-primary-blue"
                  data-aos="fade-right"
                >
                  <span className="text-sky-blue text-sm font-semibold block">
                    {item.date}
                  </span>
                  <h4 className="text-lg font-semibold mt-1">{item.title}</h4>
                  <p className="text-text-muted">{item.place}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Skills */}
          <div>
            <h3 className="text-xl font-semibold">Professional Skills</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <div 
              className="bg-bg-card p-8 rounded-lg border border-sky-blue/5"
              data-aos="flip-left"
              >
                <h4 className="text-xl mb-6 text-sky-blue flex items-center gap-2">
                  Core technologies
                </h4>
                <SkillGrid items={languages} />
                <h4 className="text-xl mb-6 mt-6 text-sky-blue flex items-center gap-2">
                  Styling
                </h4>
                <SkillGrid items={styling} />
              </div>

              <div 
              className="bg-bg-card p-8 rounded-lg border border-sky-blue/5"
              data-aos="flip-left"
              data-aos-offset="300"
              data-aos-easing="ease-in-sine"
              >
                <h4 className="text-xl mb-6 text-sky-blue flex items-center gap-2">
                  Development Tools
                </h4>
                <SkillGrid items={tools} />
                <h4 className="text-xl mb-6 mt-6 text-sky-blue flex items-center gap-2">
                  Designing Tools
                </h4>
                <SkillGrid items={designTools} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

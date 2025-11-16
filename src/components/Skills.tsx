import { Code2, Database, Layers, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Technical Skills",
    icon: Code2,
    skills: [
      "Java",
      "SQL",
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Core Java",
      "JDBC",
      "Servlets",
      "JSP",
      "REST APIs",
      "Session Management",
    ],
  },
  {
    title: "Frameworks & Libraries",
    icon: Layers,
    skills: [
      "Spring (IOC, DI, MVC)",
      "Spring REST APIs",
      "Hibernate ORM",
      "HQL",
      "CRUD Operations",
      "React Components",
      "React Hooks",
      "React Router",
    ],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    skills: ["Axios", "MySQL", "Apache Tomcat", "Git", "GitHub"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MySQL", "Database Design", "Query Optimization", "Schema Design"],
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-background/50">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="glass-card p-8 rounded-2xl hover-lift animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <category.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-primary/5 border border-primary/20 rounded-full text-sm font-medium text-foreground/90 hover:bg-primary/10 hover:border-primary/40 transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

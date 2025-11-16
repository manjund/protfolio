import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import bookMyShowImg from "@/assets/project-bookmyshow.jpg";
import hospitalImg from "@/assets/project-hospital.jpg";
import leafDetectionImg from "@/assets/project-leaf-detection.jpg";
import sortingImg from "@/assets/project-sorting.jpg";
import carGameImg from "@/assets/project-car-game.jpg";

const projects = [
  {
    title: "BookMyShow Replica",
    description:
      "Full-stack ticket booking application with user authentication, seat selection, booking history, and real-time updates. Integrated CRUD operations across the entire stack.",
    image: bookMyShowImg,
    tags: ["Java", "Spring Boot", "React.js", "Axios", "MySQL"],
    github: "https://github.com/manjund",
  },
  {
    title: "Hospital Management System",
    description:
      "Comprehensive healthcare management system with appointment scheduling, doctor comments, admin dashboard, and specialist management with secure authentication.",
    image: hospitalImg,
    tags: ["Java", "Servlets", "JDBC", "MySQL", "HTML/CSS"],
    github: "https://github.com/manjund",
  },
  {
    title: "Apple Leaf Disease Detection",
    description:
      "CNN-based machine learning model for detecting Scab, Black Rot, and Cedar Rust in apple leaves using PlantVillage dataset with advanced augmentation techniques.",
    image: leafDetectionImg,
    tags: ["Python", "CNN", "TensorFlow", "Machine Learning"],
    github: "https://github.com/manjund",
  },
  {
    title: "Sorting Algorithms Visualizer",
    description:
      "Interactive educational tool visualizing sorting algorithms (Merge, Quick, Heap, Bubble) with dynamic animations illustrating algorithm logic flow.",
    image: sortingImg,
    tags: ["JavaScript", "HTML5", "CSS3", "Algorithms"],
    github: "https://github.com/manjund",
  },
  {
    title: "Car Animation Game",
    description:
      "Web-based racing game featuring advanced animations, sound effects, and interactive gameplay mechanics built with vanilla JavaScript.",
    image: carGameImg,
    tags: ["JavaScript", "HTML5 Canvas", "CSS3", "Game Dev"],
    github: "https://github.com/manjund",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-background/50">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A showcase of my technical expertise and problem-solving abilities
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="glass-card rounded-2xl overflow-hidden hover-lift animate-scale-in group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60" />
              </div>

              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-primary/5 border border-primary/20 rounded-full text-xs font-medium text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 pt-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 border-primary/30 hover:bg-primary hover:text-primary-foreground group/btn"
                    asChild
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

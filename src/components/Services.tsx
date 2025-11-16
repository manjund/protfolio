import {
  Code,
  Server,
  Network,
  Database,
  Globe,
  Zap,
} from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Java Full Stack Development",
    description:
      "Building complete applications integrating backend and frontend solutions with modern technologies.",
  },
  {
    icon: Server,
    title: "REST API Development",
    description:
      "Secure, scalable APIs using Spring MVC + Hibernate/JPA for seamless data exchange.",
  },
  {
    icon: Network,
    title: "Microservices Architecture",
    description:
      "Distributed, fault-tolerant microservices for enterprise-grade systems.",
  },
  {
    icon: Database,
    title: "Database Design & Integration",
    description:
      "Schema design, optimization, and seamless backend integration for efficient data management.",
  },
  {
    icon: Globe,
    title: "End-to-End Web Development",
    description:
      "Complete application lifecycle: frontend + backend + database integration.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description:
      "Debugging, efficiency improvements, and clean code practices for optimal application performance.",
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            My <span className="text-gradient">Services</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Comprehensive development services tailored to your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="glass-card p-8 rounded-2xl hover-lift animate-scale-in group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="p-4 bg-primary/10 rounded-lg w-fit mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <service.icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

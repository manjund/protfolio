import { GraduationCap, Briefcase, Award } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <div className="space-y-6 animate-slide-in-left">
            

            <div className="glass-card p-8 rounded-2xl hover-lift">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">Education</h3>
                  <p className="text-foreground/90 font-medium">
                    B.Tech in Computer Science and Engineering
                  </p>
                  <p className="text-muted-foreground">National Institute Of Technology Goa (NIT Goa)</p>
                  <p className="text-primary font-medium mt-1">Graduated: 2024</p>
                </div>
              </div>
            </div>
          </div>

          {/* Experience & Certifications */}
          <div className="space-y-6 animate-slide-in-right">
            <div className="glass-card p-8 rounded-2xl hover-lift">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">Full Stack Developer Intern</h3>
                  <p className="text-primary font-medium">Happieloop Pvt Ltd</p>
                  <p className="text-muted-foreground text-sm mb-3">June 2023 – Aug 2023</p>
                </div>
              </div>
              <ul className="space-y-2 text-foreground/90">
                <li className="flex items-start">
                  <span className="text-accent mr-2">▹</span>
                  Built dynamic UI using HTML, CSS, JavaScript
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">▹</span>
                  Created responsive, interactive web pages
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">▹</span>
                  Worked with Java and MySQL
                </li>
              </ul>
            </div>

            <div className="glass-card p-8 rounded-2xl hover-lift">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">Full Stack Developer Certification</h3>
                  <p className="text-primary font-medium">JSpider Mysuru</p>
                  <p className="text-muted-foreground text-sm mb-3">Jan 2025 – June 2025</p>
                </div>
              </div>
              <ul className="space-y-2 text-foreground/90">
                <li className="flex items-start">
                  <span className="text-accent mr-2">▹</span>
                  Strong in Core Java, OOP, exception handling, collections
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">▹</span>
                  JDBC, J2EE, Hibernate, Spring frameworks
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">▹</span>
                  Design patterns and full-stack integration
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

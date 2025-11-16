import { Mail, Phone, MapPin } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
          </p>
        </div>

        {/* SINGLE GRID CONTACT CARD */}
        <div className="glass-card p-8 rounded-2xl animate-slide-in-left space-y-8">
          <h3 className="text-2xl font-bold mb-6">Let's talk about your project</h3>
          <p className="text-muted-foreground mb-8">
            I'm available for freelance projects and full-time opportunities. Feel free
            to reach out!
          </p>

          <div className="space-y-6">
            {/* Email */}
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <a
                  href="mailto:dodmanimanjunath432@gmail.com"
                  className="text-foreground hover:text-primary transition-colors"
                >
                  dodmanimanjunath432@gmail.com
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <a
                  href="tel:+917349141474"
                  className="text-foreground hover:text-primary transition-colors"
                >
                  +91 7349141474
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="text-foreground">India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

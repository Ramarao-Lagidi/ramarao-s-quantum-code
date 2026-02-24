import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar } from "lucide-react";

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 px-6" ref={ref}>
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary text-sm tracking-[0.2em] uppercase mb-2">
            Career
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-12">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="glass rounded-xl p-8 relative overflow-hidden group hover:border-primary/30 transition-all duration-500"
        >
          {/* Accent line */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-accent" />

          <div className="pl-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Briefcase className="text-primary" size={18} />
              </div>
              <div>
                <h3 className="text-xl font-display font-semibold text-foreground">
                  Software Development Intern
                </h3>
                <p className="text-primary text-sm font-medium">
                  Cognifyz Technologies
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
              <Calendar size={14} />
              <span>Internship Completed</span>
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed">
              Gained hands-on experience in software development practices,
              contributing to real-world projects and strengthening
              problem-solving and coding skills in a professional environment.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;

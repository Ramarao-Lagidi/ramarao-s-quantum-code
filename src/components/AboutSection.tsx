import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, MapPin, Code } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-6" ref={ref}>
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary text-sm tracking-[0.2em] uppercase mb-2">
            About Me
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-12">
            Who I <span className="gradient-text">Am</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: GraduationCap,
              title: "Education",
              description:
                "3rd Year B.Tech Student at Sri Sai Institute of Technology and Science, building a strong foundation in computer science and engineering.",
            },
            {
              icon: Code,
              title: "Developer",
              description:
                "Passionate about software development with practical experience through internships. Proficient in HTML, Python, and C programming.",
            },
            {
              icon: MapPin,
              title: "Explorer",
              description:
                "Constantly exploring emerging technologies like Quantum Computing. Completed Government of Andhra Pradesh's Quantum Technologies program.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
              className="glass rounded-xl p-8 hover:border-primary/30 transition-all duration-500 group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:glow-blue transition-all duration-500">
                <item.icon className="text-primary" size={22} />
              </div>
              <h3 className="text-lg font-display font-semibold mb-3 text-foreground">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

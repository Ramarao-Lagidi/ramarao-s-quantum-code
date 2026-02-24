import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "Software Development Internship",
    issuer: "Cognifyz Technologies",
    link: "https://instasize.com/p/56c9725b6b2832e82d5a8eaffdb3eb280d8686f87ce8b9cc62f1d6112d9257d5",
    color: "primary" as const,
  },
  {
    title: "Introduction to Quantum Technologies",
    issuer: "Government of Andhra Pradesh",
    link: "https://instasize.com/p/94e6823e068527ef7490888c2ffc8b430a09ab208b7d584d1053e7a916e418ec",
    color: "accent" as const,
  },
];

const CertificationsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" className="py-24 px-6 bg-card/30" ref={ref}>
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary text-sm tracking-[0.2em] uppercase mb-2">
            Achievements
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-12">
            Certifications & <span className="gradient-text">Awards</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, i) => (
            <motion.a
              key={cert.title}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
              className={`glass rounded-xl p-8 group hover:border-${cert.color}/30 transition-all duration-500 cursor-pointer block`}
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    cert.color === "primary"
                      ? "bg-primary/10"
                      : "bg-accent/10"
                  } group-hover:${
                    cert.color === "primary" ? "glow-blue" : "glow-red"
                  } transition-all duration-500`}
                >
                  <Award
                    className={
                      cert.color === "primary"
                        ? "text-primary"
                        : "text-accent"
                    }
                    size={22}
                  />
                </div>
                <ExternalLink
                  className="text-muted-foreground group-hover:text-primary transition-colors"
                  size={16}
                />
              </div>
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                {cert.title}
              </h3>
              <p className="text-muted-foreground text-sm">{cert.issuer}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;

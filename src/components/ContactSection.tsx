import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Send, Phone, Linkedin } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 px-6" ref={ref}>
      <div className="container mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary text-sm tracking-[0.2em] uppercase mb-2">
            Reach Out
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-12 leading-relaxed">
            I'm always open to new opportunities, collaborations, and
            conversations about technology. Feel free to reach out!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap"
        >
          <a
            href="mailto:ramaraolagidi138@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:glow-blue transition-all duration-300"
          >
            <Mail size={18} />
            Email Me
          </a>
          <a
            href="tel:+918179125279"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg border border-border text-foreground hover:border-primary hover:text-primary transition-all duration-300"
          >
            <Phone size={18} />
            Call Me
          </a>
          <a
            href="https://www.linkedin.com/in/ramarao-lagidi-94375439b"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg border border-border text-foreground hover:border-accent hover:text-accent transition-all duration-300"
          >
            <Linkedin size={18} />
            LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;

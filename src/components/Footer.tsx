import { Linkedin, Mail, Phone } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-8 px-6">
    <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-muted-foreground text-sm">
        © {new Date().getFullYear()}{" "}
        <span className="gradient-text font-medium">Ramarao Lagidi</span>. All
        rights reserved.
      </p>
      <div className="flex items-center gap-5">
        <a href="mailto:ramaraolagidi138@gmail.com" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Email">
          <Mail size={18} />
        </a>
        <a href="tel:+918179125279" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Phone">
          <Phone size={18} />
        </a>
        <a href="https://www.linkedin.com/in/ramarao-lagidi-94375439b" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent transition-colors" aria-label="LinkedIn">
          <Linkedin size={18} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;

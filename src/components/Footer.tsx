const Footer = () => (
  <footer className="border-t border-border py-8 px-6">
    <div className="container mx-auto text-center">
      <p className="text-muted-foreground text-sm">
        © {new Date().getFullYear()}{" "}
        <span className="gradient-text font-medium">Ramarao Lagidi</span>. All
        rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;

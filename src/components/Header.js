export default function Header() {
  const navLinks = [
    { href: "#hero", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="fixed top-0 w-full bg-bg-dark/90 backdrop-blur-md z-[1000] border-b border-sky-blue/10">
      <div className="max-w-[1200px] mx-auto px-8 flex justify-between items-center h-20">
        <a href="#" className="text-2xl font-bold text-text-main no-underline">
          Dennis<span className="text-sky-blue">.dev</span>
        </a>
        <ul className="hidden md:flex list-none gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-text-muted no-underline font-medium transition-colors duration-300 hover:text-sky-blue"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

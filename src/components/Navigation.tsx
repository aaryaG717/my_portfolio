import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Navigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "certificates", label: "Certs" },
    { id: "resume", label: "Resume" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) element.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-white"
      style={{ borderBottom: scrolled ? '4px solid #000' : '1px solid #E5E5E5' }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="flex justify-between items-center h-16">

          {/* Logo — signature image, sharp */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center focus-visible:outline-none"
            style={{ outline: 'none' }}
            aria-label="Go to top"
          >
            <img
              src="Sign.png"
              alt="Aarya Ghimire"
              className="h-10 w-auto grayscale"
              style={{ filter: 'grayscale(1) contrast(1.2)' }}
            />
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="relative text-xs font-jetbrains tracking-widest uppercase transition-colors duration-100"
                style={{
                  fontFamily: 'var(--font-mono)',
                  color: activeSection === item.id ? '#000' : '#525252',
                  borderBottom: activeSection === item.id ? '2px solid #000' : '2px solid transparent',
                  paddingBottom: '2px',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 border border-black transition-colors duration-100 hover:bg-black hover:text-white"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            className="md:hidden border-t border-black bg-white"
            style={{ marginLeft: '-1.5rem', marginRight: '-1.5rem', padding: '0 1.5rem' }}
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left py-4 text-xs tracking-widest uppercase transition-colors duration-100"
                style={{
                  fontFamily: 'var(--font-mono)',
                  borderBottom: '1px solid #E5E5E5',
                  color: activeSection === item.id ? '#000' : '#525252',
                  fontWeight: activeSection === item.id ? '600' : '400',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;

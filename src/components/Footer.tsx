import React from "react";
import { Github, Instagram, Mail } from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socials = [
    { href: "https://github.com/aaryaG717", Icon: Github, label: "GitHub" },
    { href: "https://www.instagram.com/_aarya717_/", Icon: Instagram, label: "Instagram" },
    { href: "mailto:aaryaghimire36@gmail.com", Icon: Mail, label: "Email" },
  ];

  return (
    <footer style={{ background: "#000", color: "#fff", borderTop: "1px solid #1a1a1a" }}>
      <div
        className="max-w-6xl mx-auto"
        style={{ padding: "2rem 1.5rem" }}
      >
        {/* Single row — 3 zones */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          {/* Left — name */}
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.1rem",
              letterSpacing: "-0.01em",
              color: "#fff",
            }}
          >
            Aarya Ghimire
          </p>

          {/* Center — copyright */}
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.58rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#fff",
              textAlign: "center",
            }}
          >
            © {currentYear} All Rights Reserved
          </p>

          {/* Right — icons */}
          <div style={{ display: "flex", gap: "1.25rem", alignItems: "center" }}>
            {socials.map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                aria-label={label}
                style={{
                  color: "#fff",
                  display: "flex",
                  transition: "color 0.1s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#aaa"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#fff"; }}
              >
                <Icon size={15} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

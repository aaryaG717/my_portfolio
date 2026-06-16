import React, { useState } from "react";
import { Github, Instagram, Mail } from "lucide-react";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = { name: "", email: "", message: "" };
    let isValid = true;
    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
      isValid = false;
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email.";
      isValid = false;
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
      isValid = false;
    }
    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "3fe0d95c-9551-4dc1-b151-f177265c214a",
          ...formData,
        }),
      });
      const result = await res.json();
      if (result.success) {
        setFormData({ name: "", email: "", message: "" });
        setSubmitted(true);
      }
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="px-6 md:px-8 lg:px-12 py-24 md:py-32"
      style={{ background: "#FFFFFF" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <p
            className="mono-label mb-4"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            06 - Contact
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              lineHeight: "1",
              letterSpacing: "-0.03em",
            }}
          >
            Get In Touch
          </h2>
          <p
            className="mt-4 max-w-lg"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1rem",
              color: "#525252",
              lineHeight: "1.6",
            }}
          >
            Have a project in mind or want to collaborate? I'd love to hear from
            you.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-16">
          {/* Form */}
          <div>
            <form onSubmit={handleSubmit} noValidate>
              {/* Name */}
              <div className="mb-8">
                <label
                  htmlFor="name"
                  style={{
                    display: "block",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.7rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#525252",
                    marginBottom: "0.5rem",
                  }}
                >
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  style={{
                    width: "100%",
                    background: "transparent",
                    border: "none",
                    borderBottom: errors.name
                      ? "2px solid #000"
                      : "2px solid #000",
                    padding: "0.75rem 0",
                    fontFamily: "var(--font-body)",
                    fontSize: "1rem",
                    color: "#000",
                    outline: "none",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderBottomWidth = "4px";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderBottomWidth = "2px";
                  }}
                />
                {errors.name && (
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.7rem",
                      color: "#000",
                      marginTop: "0.25rem",
                      letterSpacing: "0.05em",
                    }}
                  >
                    ↑ {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="mb-8">
                <label
                  htmlFor="email"
                  style={{
                    display: "block",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.7rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#525252",
                    marginBottom: "0.5rem",
                  }}
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  style={{
                    width: "100%",
                    background: "transparent",
                    border: "none",
                    borderBottom: "2px solid #000",
                    padding: "0.75rem 0",
                    fontFamily: "var(--font-body)",
                    fontSize: "1rem",
                    color: "#000",
                    outline: "none",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderBottomWidth = "4px";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderBottomWidth = "2px";
                  }}
                />
                {errors.email && (
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.7rem",
                      color: "#000",
                      marginTop: "0.25rem",
                      letterSpacing: "0.05em",
                    }}
                  >
                    ↑ {errors.email}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="mb-10">
                <label
                  htmlFor="message"
                  style={{
                    display: "block",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.7rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#525252",
                    marginBottom: "0.5rem",
                  }}
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or idea..."
                  style={{
                    width: "100%",
                    background: "transparent",
                    border: "none",
                    borderBottom: "2px solid #000",
                    padding: "0.75rem 0",
                    fontFamily: "var(--font-body)",
                    fontSize: "1rem",
                    color: "#000",
                    outline: "none",
                    resize: "vertical",
                    display: "block",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderBottomWidth = "4px";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderBottomWidth = "2px";
                  }}
                />
                {errors.message && (
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.7rem",
                      color: "#000",
                      marginTop: "0.25rem",
                      letterSpacing: "0.05em",
                    }}
                  >
                    ↑ {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary"
                style={{ opacity: isSubmitting ? 0.6 : 1 }}
              >
                {isSubmitting ? "Sending..." : "Send Message →"}
              </button>

              {submitted && (
                <p
                  className="mt-6"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    borderLeft: "4px solid #000",
                    paddingLeft: "0.75rem",
                  }}
                >
                  Message sent successfully. I'll be in touch shortly.
                </p>
              )}
            </form>
          </div>

          {/* Contact info sidebar */}
          <div>
            <div
              style={{
                borderTop: "4px solid #000",
                paddingTop: "2rem",
                marginBottom: "2rem",
              }}
            >
              <p
                className="mono-label mb-6"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                Let's Connect
              </p>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "1rem",
                  lineHeight: "1.65",
                  color: "#525252",
                  marginBottom: "2rem",
                }}
              >
                I'm always open to discussing new opportunities, projects, or
                just a chat.
              </p>
            </div>

            {/* Social links */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {[
                {
                  href: "https://github.com/aaryaG717",
                  Icon: Github,
                  label: "GitHub",
                  sub: "Check out my repositories",
                },
                {
                  href: "https://www.instagram.com/_aarya717_/",
                  Icon: Instagram,
                  label: "Instagram",
                  sub: "Follow me on Instagram",
                },
                {
                  href: "mailto:aaryaghimire36@gmail.com",
                  Icon: Mail,
                  label: "Email",
                  sub: "aaryaghimire36@gmail.com",
                },
              ].map(({ href, Icon, label, sub }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={
                    href.startsWith("mailto")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    padding: "1rem 0",
                    borderBottom: "1px solid #E5E5E5",
                    textDecoration: "none",
                    color: "#000",
                    transition: "padding-left 0.1s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.paddingLeft =
                      "0.5rem";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.paddingLeft =
                      "0";
                  }}
                >
                  <Icon size={18} strokeWidth={1.5} />
                  <div>
                    <p
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.7rem",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                      }}
                    >
                      {label}
                    </p>
                    <p
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.875rem",
                        color: "#525252",
                        marginTop: "0.125rem",
                      }}
                    >
                      {sub}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Quick info — inverted card */}
            <div className="card-inverted mt-8">
              <p
                className="mono-label mb-4"
                style={{ fontFamily: "var(--font-mono)", color: "#aaa" }}
              >
                Quick Info
              </p>
              {[
                "Remote work worldwide",
                "Responds within 24 hours",
                "Open to freelance & full-time",
                "Focused on user experiences",
              ].map((item) => (
                <p
                  key={item}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.875rem",
                    color: "#ccc",
                    marginBottom: "0.5rem",
                    paddingLeft: "1rem",
                    borderLeft: "2px solid #555",
                  }}
                >
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

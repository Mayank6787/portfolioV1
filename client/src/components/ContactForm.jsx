import { useEffect, useRef, useState } from "react";
import axios from "axios";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RollButton from "./RollButton";

gsap.registerPlugin(ScrollTrigger);

const INITIAL_FORM = { name: "", email: "", message: "" };

function BlurHeadline({ lines, className = "" }) {
  return (
    <h2 className={className} aria-label={lines.join(" ")}>
      {lines.map((line, lineIdx) => {
        const words = line.split(" ");
        return (
          <span key={lineIdx} className="block" aria-hidden="true">
            {words.map((word, wordIdx) => (
              <span
                key={`${lineIdx}-${wordIdx}`}
                className="inline-block whitespace-nowrap"
              >
                {Array.from(word).map((char, charIdx) => (
                  <span
                    key={`${lineIdx}-${wordIdx}-${charIdx}`}
                    className="contact-blur-char inline-block will-change-[transform,filter,opacity]"
                  >
                    {char}
                  </span>
                ))}
                {wordIdx < words.length - 1 && (
                  <span className="inline-block">&nbsp;</span>
                )}
              </span>
            ))}
          </span>
        );
      })}
    </h2>
  );
}

export default function ContactForm() {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const chars = el.querySelectorAll(".contact-blur-char");
      const items = el.querySelectorAll(".contact-blur-item");

      // Per-character blur-to-sharp reveal (inspired by jeanrottner.com data-effect-blur)
      gsap.fromTo(
        chars,
        {
          filter: "blur(12px)",
          opacity: 0,
          y: 22,
          scale: 0.88,
          rotate: -3,
        },
        {
          filter: "blur(0px)",
          opacity: 1,
          y: 0,
          scale: 1,
          rotate: 0,
          duration: 0.9,
          stagger: 0.03,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            once: true,
          },
        },
      );

      // Gentle blur-fade nudge for subtitle & form inputs
      gsap.fromTo(
        items,
        {
          filter: "blur(8px)",
          opacity: 0,
          y: 18,
        },
        {
          filter: "blur(0px)",
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.1,
          delay: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
            once: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: "loading", message: "" });
    setFieldErrors({});

    try {
      const API_BASE = import.meta.env.VITE_API_URL || "";
      const { data } = await axios.post(`${API_BASE}/api/contact`, formData);
      setStatus({
        type: "success",
        message:
          data.message || "Message received. Thank you for reaching out.",
      });
      setFormData(INITIAL_FORM);
    } catch (error) {
      const responseData = error.response?.data;
      if (responseData?.errors) {
        setFieldErrors(responseData.errors);
      }
      setStatus({
        type: "error",
        message:
          responseData?.message ||
          "Something went wrong while sending your message. Please try again.",
      });
    }
  };

  const inputBase =
    "w-full bg-transparent border border-navy px-4 py-3.5 text-sm md:text-base text-navy placeholder:text-navy/55 focus:outline-none focus:bg-navy/[0.04] transition-colors";

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative z-10 w-full px-6 py-24 md:px-10 md:py-32"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <span className="contact-blur-item block text-xs md:text-sm uppercase tracking-widest text-navy font-medium mb-6">
            CONTACT
          </span>

          <BlurHeadline
            lines={["START A", "CONVERSATION"]}
            className="hero-word text-navy text-[clamp(2rem,9vw,3.25rem)] lg:text-[clamp(2.2rem,3.6vw,3.6rem)] leading-[0.92] mb-8"
          />

          <p className="contact-blur-item font-serif italic text-2xl md:text-3xl text-offwhite leading-snug max-w-md">
            Have a project in mind, a role to discuss, or simply want to say
            hello?
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 space-y-6"
        >
          <div className="contact-blur-item">
            <label
              htmlFor="contact-name"
              className="block text-xs uppercase tracking-widest text-navy font-medium mb-2"
            >
              NAME
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className={inputBase}
            />
            {fieldErrors.name && (
              <p className="mt-1.5 text-xs uppercase tracking-wider text-offwhite">
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div className="contact-blur-item">
            <label
              htmlFor="contact-email"
              className="block text-xs uppercase tracking-widest text-navy font-medium mb-2"
            >
              EMAIL
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={inputBase}
            />
            {fieldErrors.email && (
              <p className="mt-1.5 text-xs uppercase tracking-wider text-offwhite">
                {fieldErrors.email}
              </p>
            )}
          </div>

          <div className="contact-blur-item">
            <label
              htmlFor="contact-message"
              className="block text-xs uppercase tracking-widest text-navy font-medium mb-2"
            >
              MESSAGE
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your project or inquiry..."
              className={`${inputBase} resize-y`}
            />
            {fieldErrors.message && (
              <p className="mt-1.5 text-xs uppercase tracking-wider text-offwhite">
                {fieldErrors.message}
              </p>
            )}
          </div>

          {status.message && (
            <div
              role="status"
              className={`border px-4 py-3 text-xs md:text-sm uppercase tracking-wider ${
                status.type === "success"
                  ? "border-navy bg-navy text-offwhite"
                  : "border-navy bg-offwhite/15 text-navy"
              }`}
            >
              {status.message}
            </div>
          )}

          <div className="contact-blur-item pt-2">
            <RollButton
              type="submit"
              disabled={status.type === "loading"}
              className="px-8 py-3"
            >
              {status.type === "loading" ? "SENDING..." : "SEND MESSAGE"}
            </RollButton>
          </div>
        </form>
      </div>
    </section>
  );
}

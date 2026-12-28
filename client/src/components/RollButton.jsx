import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";

/**
 * Dual-Text Rolling Pill Button.
 * Stacks two copies of the label inside an overflow-hidden mask.
 * On hover/focus: rolls label up smoothly and inverts pill to navy bg / vermilion ink.
 */
export default function RollButton({
  children,
  to,
  href,
  onClick,
  type = "button",
  disabled = false,
  borderless = false,
  darkSurface = false,
  mobileFilled = false, 
  glass = false,
  className = "",
  target,
  rel,
  ariaLabel,
}) {
  const pillRef = useRef(null);
  const topTextRef = useRef(null);
  const bottomTextRef = useRef(null);

  useEffect(() => {
    if (pillRef.current) {
      gsap.killTweensOf(pillRef.current);
      gsap.set(pillRef.current, { clearProps: "color,backgroundColor" });
    }
  }, [darkSurface]);

  const restingColor = darkSurface ? "#FB5724" : "#11223E";
  const hoverBg = darkSurface ? "#FB5724" : "#11223E";
  const hoverColor = darkSurface ? "#11223E" : "#FB5724";

  const handleEnter = () => {
    if (disabled || glass) return;
    gsap.killTweensOf([pillRef.current, topTextRef.current, bottomTextRef.current]);

    if (!glass) {
      gsap.to(pillRef.current, {
        backgroundColor: borderless ? "transparent" : hoverBg,
        color: borderless ? (darkSurface ? "#FAF7F2" : "#11223E") : hoverColor,
        duration: 0.35,
        ease: "power3.out",
      });
    }

    gsap.to([topTextRef.current, bottomTextRef.current], {
      yPercent: -100,
      duration: 0.35,
      ease: "power3.out",
    });
  };

  const handleLeave = () => {
    if (disabled || glass) return;
    gsap.killTweensOf([pillRef.current, topTextRef.current, bottomTextRef.current]);

    if (!glass) {
      const isMobileSolid =
        mobileFilled && !darkSurface && window.innerWidth < 640;

      gsap.to(pillRef.current, {
        backgroundColor: isMobileSolid ? "#11223E" : "transparent",
        color: isMobileSolid ? "#FB5724" : restingColor,
        duration: 0.35,
        ease: "power3.out",
        onComplete: () => {
          gsap.set(pillRef.current, { clearProps: "color,backgroundColor" });
        },
      });
    }

    gsap.to([topTextRef.current, bottomTextRef.current], {
      yPercent: 0,
      duration: 0.35,
      ease: "power3.out",
    });
  };

const sharedClasses = [
    "inline-flex items-center justify-center rounded-full",
    glass
      ? darkSurface
        ? "glass-pill glass-pill-dark text-offwhite px-5 py-2"
        : "glass-pill text-navy px-5 py-2"
      : [
          "transition-[border-color,color,background-color] duration-500",
          borderless
            ? "border border-transparent px-3 py-2"
            : darkSurface
              ? "border border-vermilion px-5 py-2"
              : "border border-navy px-5 py-2",
          darkSurface
            ? "bg-transparent text-vermilion"
            : mobileFilled
              ? "bg-navy text-vermilion sm:bg-transparent sm:text-navy"
              : "bg-transparent text-navy",
        ].join(" "),
    "text-xs md:text-[13px] font-medium uppercase tracking-widest",
    "cursor-pointer select-none focus:outline-none",
    disabled ? "opacity-50 pointer-events-none" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

const content = glass ? (
    <span className="block leading-none">{children}</span>
  ) : (
    <span className="relative block overflow-hidden h-[1.2em] leading-[1.2em]">
      <span ref={topTextRef} className="block h-[1.2em] leading-[1.2em] will-change-transform">
        {children}
      </span>
      <span
        ref={bottomTextRef}
        aria-hidden="true"
        className="block h-[1.2em] leading-[1.2em] will-change-transform"
      >
        {children}
      </span>
    </span>
  );

  const eventHandlers = {
    onMouseEnter: handleEnter,
    onMouseLeave: handleLeave,
    onFocus: handleEnter,
    onBlur: handleLeave,
  };

  if (to) {
    return (
      <Link
        ref={pillRef}
        to={to}
        onClick={onClick}
        aria-label={ariaLabel}
        className={sharedClasses}
        {...eventHandlers}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        ref={pillRef}
        href={href}
        onClick={onClick}
        target={target}
        rel={target === "_blank" ? rel || "noopener noreferrer" : rel}
        aria-label={ariaLabel}
        className={sharedClasses}
        {...eventHandlers}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={pillRef}
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={sharedClasses}
      {...eventHandlers}
    >
      {content}
    </button>
  );
}

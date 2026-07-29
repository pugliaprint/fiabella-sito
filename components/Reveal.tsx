"use client";

import { useEffect, useRef, useState } from "react";

// Content must be visible without JavaScript. We only add the "reveal-pending"
// class (which the CSS in globals.css renders as hidden) after confirming, at
// runtime, that we can actually bring it back: reduced motion is off,
// IntersectionObserver exists, the element isn't already on screen, and a
// timeout guarantees we still reveal it even if the observer never fires.
export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pending, setPending] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const rect = el.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight && rect.bottom > 0;
    if (alreadyVisible) {
      return;
    }

    setPending(true);

    let settled = false;
    const reveal = () => {
      if (settled) return;
      settled = true;
      setRevealed(true);
    };

    const fallback = window.setTimeout(reveal, 4000);
    let observer: IntersectionObserver | undefined;

    try {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) reveal();
        },
        { threshold: 0.15 },
      );
      observer.observe(el);
    } catch {
      reveal();
    }

    return () => {
      window.clearTimeout(fallback);
      observer?.disconnect();
    };
  }, []);

  const state = pending && !revealed ? " reveal-pending" : "";
  return (
    <div ref={ref} className={`reveal${state} ${className}`}>
      {children}
    </div>
  );
}

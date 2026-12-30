"use client";

import { useEffect } from "react";

function revealNodes() {
  return Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
}

function isInView(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  return (
    rect.width > 0 &&
    rect.height > 0 &&
    rect.bottom > 48 &&
    rect.top < window.innerHeight * 0.9
  );
}

export function RevealRoot() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const markRevealed = (el: HTMLElement) => {
      el.setAttribute("data-revealed", "");
    };

    if (reduceMotion) {
      revealNodes().forEach(markRevealed);
      return;
    }

    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }

          const el = entry.target as HTMLElement;
          markRevealed(el);
          observer.unobserve(el);
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -10% 0px" },
    );

    const watch = (el: HTMLElement) => {
      if (el.hasAttribute("data-revealed") || el.hidden) {
        return;
      }

      observer.observe(el);
    };

    revealNodes().forEach(watch);

    const mutation = new MutationObserver(() => {
      revealNodes().forEach((el) => {
        if (el.hasAttribute("data-revealed") || el.hidden) {
          return;
        }

        if (isInView(el)) {
          markRevealed(el);
          observer.unobserve(el);
          return;
        }

        observer.observe(el);
      });
    });

    mutation.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["hidden"],
    });

    return () => {
      observer.disconnect();
      mutation.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}

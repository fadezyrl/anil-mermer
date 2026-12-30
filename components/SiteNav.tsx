"use client";

import { useEffect, useRef, useState } from "react";
import { Copy } from "./Copy";
import { useLanguage } from "./LanguageProvider";

const SCROLL_DELTA = 8;
const TOP_LOCK = 16;

export function SiteNav() {
  const { lang, toggle } = useLanguage();
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;

      if (y <= TOP_LOCK) {
        setHidden(false);
      } else if (delta > SCROLL_DELTA) {
        setHidden(true);
      } else if (delta < -SCROLL_DELTA) {
        setHidden(false);
      }

      lastY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={hidden ? "is-hidden" : undefined}
      onFocusCapture={() => setHidden(false)}
    >
      <a href="#top" className="serif brand">
        Anil Mermer
      </a>
      <div className="nav-end">
        <span className="navlinks">
          <a href="#hizmetler">
            <Copy tr="Hizmetler" en="Services" />
          </a>
          <a href="#galeri">
            <Copy tr="Galeri" en="Gallery" />
          </a>
          <a href="#anil">Anil</a>
          <a href="#randevu">
            <Copy tr="Randevu" en="Appointment" />
          </a>
        </span>
        <button
          type="button"
          onClick={toggle}
          aria-label="Switch language"
        >
          {lang === "tr" ? "English" : "Türkçe"}
        </button>
      </div>
    </nav>
  );
}

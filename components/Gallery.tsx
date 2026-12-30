"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Copy } from "./Copy";
import { useLanguage } from "./LanguageProvider";
import { revealDelay } from "./reveal";

const FILTERS = [
  { id: "all", tr: "Tümü", en: "All" },
  { id: "b", tr: "Kumral", en: "Brunette" },
  { id: "s", tr: "Sarı", en: "Blonde" },
] as const;

const ITEMS = [
  {
    cat: "b",
    ratio: "1",
    src: "/assets/images/gallery-ash-mushroom-front.jpg",
    tr: "Küllü kumral, yüzü çerçeveleyen tonlar",
    en: "Ash brunette with face-framing tones",
  },
  {
    cat: "s",
    ratio: "3 / 4",
    src: "/assets/images/colour-honey-bronde-styling.jpg",
    tr: "Bal bronde, imza şekillendirme",
    en: "Honey bronde with signature styling",
  },
  {
    cat: "s",
    ratio: "1",
    src: "/assets/images/gallery-ash-bronde-bangs.jpg",
    tr: "Küllü sarı, perde kahkül",
    en: "Ash bronde with curtain bangs",
  },
  {
    cat: "b",
    ratio: "3 / 4",
    src: "/assets/images/gallery-caramel-highlights-blowdry.jpg",
    tr: "Karamel ışıltılı kumral dalgalar",
    en: "Brunette waves with caramel highlights",
  },
  {
    cat: "s",
    ratio: "3 / 4",
    src: "/assets/images/gallery-ash-blonde-glasses.jpg",
    tr: "Küllü sarı balyaj",
    en: "Ash blonde balayage",
  },
  {
    cat: "b",
    ratio: "1",
    src: "/assets/images/colour-caramel-highlights-closeup.jpg",
    tr: "Karamel ışıltılar, yakın plan",
    en: "Caramel highlights close-up",
  },
  {
    cat: "b",
    ratio: "1",
    src: "/assets/images/gallery-cool-ash-waves.jpg",
    tr: "Soğuk küllü kumral dalgalar",
    en: "Cool ash brunette waves",
  },
  {
    cat: "b",
    ratio: "3 / 4",
    src: "/assets/images/gallery-honey-caramel-highlights.jpg",
    tr: "Bal ve karamel ışıltılar",
    en: "Honey and caramel highlights",
  },
  {
    cat: "b",
    ratio: "1",
    src: "/assets/images/gallery-mushroom-face-frame.jpg",
    tr: "Mantar kumral, boyutlu önler",
    en: "Mushroom brunette with dimensional front pieces",
  },
  {
    cat: "b",
    ratio: "3 / 4",
    src: "/assets/images/gallery-chocolate-brunette-waves.jpg",
    tr: "Çikolata kumral dalgalar",
    en: "Chocolate brunette waves",
  },
  {
    cat: "b",
    ratio: "1",
    src: "/assets/images/gallery-ash-brown-waves.jpg",
    tr: "Küllü kahve uzun dalgalar",
    en: "Ash brown long waves",
  },
  {
    cat: "b",
    ratio: "3 / 4",
    src: "/assets/images/colour-caramel-balayage-back.jpg",
    tr: "Karamel balyaj, arkadan",
    en: "Caramel balayage from behind",
  },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];
type GalleryItem = (typeof ITEMS)[number];

export function Gallery() {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<FilterId>("all");
  const [active, setActive] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  function openItem(item: GalleryItem) {
    setActive(item);
    dialogRef.current?.showModal();
  }

  const activeLabel = active ? (lang === "tr" ? active.tr : active.en) : "";
  const activeSrc = active && "src" in active ? active.src : undefined;

  return (
    <section id="galeri">
      <h2 data-reveal="up">
        <Copy
          tr={
            <>
              Her dönüşümün
              <br />
              bir hikâyesi var.
            </>
          }
          en={
            <>
              Every transformation
              <br />
              tells a story.
            </>
          }
        />
      </h2>
      <div className="filters" data-reveal="up" style={revealDelay(100)}>
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            <Copy tr={item.tr} en={item.en} />
          </button>
        ))}
      </div>
      <div className="gal">
        {ITEMS.map((item, index) => {
          const label = lang === "tr" ? item.tr : item.en;
          const hidden = filter !== "all" && item.cat !== filter;
          const src = "src" in item ? item.src : undefined;
          return (
            <button
              key={item.en}
              type="button"
              className={src ? "ph has" : "ph"}
              hidden={hidden}
              data-reveal="clip"
              style={{ aspectRatio: item.ratio, ...revealDelay((index % 3) * 90) }}
              aria-label={label}
              onClick={() => openItem(item)}
            >
              <span className="ph-clip">
                {src ? (
                  <Image
                    src={src}
                    alt={label}
                    fill
                    sizes="(max-width: 760px) 50vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                ) : (
                  label
                )}
              </span>
            </button>
          );
        })}
      </div>
      <dialog ref={dialogRef}>
        <div className={activeSrc ? "ph has" : "ph"}>
          {activeSrc ? (
            <Image
              src={activeSrc}
              alt={activeLabel}
              fill
              sizes="560px"
              style={{ objectFit: "cover" }}
            />
          ) : (
            activeLabel
          )}
        </div>
        <form method="dialog">
          <button type="submit">
            <Copy tr="Kapat" en="Close" />
          </button>
        </form>
      </dialog>
    </section>
  );
}

import { Copy } from "./Copy";
import { revealDelay } from "./reveal";

const SERVICES = [
  {
    tr: "İmza renk tasarımı",
    en: "Signature colour",
    priceTr: "9.000 ₺ – 14.000 ₺",
    priceEn: "9,000 ₺ – 14,000 ₺",
  },
  {
    tr: "Balyaj ve ışıltı",
    en: "Balayage and highlights",
    priceTr: "14.000 ₺ – 18.000 ₺",
    priceEn: "14,000 ₺ – 18,000 ₺",
  },
  {
    tr: "Kumral ve sarı dönüşümler",
    en: "Brunette and blonde transformations",
    priceTr: "16.000 ₺ – 22.000 ₺",
    priceEn: "16,000 ₺ – 22,000 ₺",
  },
  {
    tr: "Saç şekillendirme",
    en: "Styling",
    priceTr: "2.500 ₺ – 4.500 ₺",
    priceEn: "2,500 ₺ – 4,500 ₺",
  },
  {
    tr: "Profesyonel Saç Bakımı",
    en: "Professional Hair Care",
    priceTr: "4.000 ₺ – 6.000 ₺",
    priceEn: "4,000 ₺ – 6,000 ₺",
  },
] as const;

export function ServiceMenu() {
  return (
    <section className="dark services" id="hizmetler">
      <div className="services-layout">
        <div>
          <p className="services-kicker" data-reveal="up">
            <Copy tr="Hizmet menüsü" en="Service menu" />
          </p>
          <h2 data-reveal="up" style={revealDelay(90)}>
            <Copy
              tr={
                <>
                  Saça daha kişisel
                  <br />
                  bir yaklaşım.
                </>
              }
              en={
                <>
                  A more personal
                  <br />
                  approach to hair.
                </>
              }
            />
          </h2>
          <p className="services-note" data-reveal="up" style={revealDelay(180)}>
            <Copy
              tr="Fiyatlar saç uzunluğu ve yoğunluğuna göre aralık olarak verilmiştir. Net tutar, randevuda stüdyo ile netleşir."
              en="Prices are shown as a range according to hair length and density. The final amount is confirmed with the studio at your appointment."
            />
          </p>
        </div>
        <ol className="services-list">
          {SERVICES.map((item, index) => (
            <li key={item.tr} data-reveal="up" style={revealDelay(120 + index * 90)}>
              <span className="services-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="services-name">
                <Copy tr={item.tr} en={item.en} />
              </span>
              {"priceTr" in item ? (
                <span className="services-price">
                  <Copy tr={item.priceTr} en={item.priceEn} />
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

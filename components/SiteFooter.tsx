import { Copy } from "./Copy";
import { revealDelay } from "./reveal";

export function SiteFooter() {
  return (
    <footer className="dark end" id="randevu">
      <h2 data-reveal="up">
        <Copy
          tr={
            <>
              Moonly deneyiminiz
              <br />
              <em>burada başlıyor.</em>
            </>
          }
          en={
            <>
              Your Moonly experience
              <br />
              <em>begins here.</em>
            </>
          }
        />
      </h2>
      <p data-reveal="up" style={revealDelay(90)}>
        <Copy tr="Yalnızca randevu ile." en="By appointment only." />
      </p>
      <a
        className="tel"
        href="tel:+905535612958"
        data-reveal="up"
        style={revealDelay(160)}
      >
        +90 553 561 2958
      </a>
      <div className="links" data-reveal="up" style={revealDelay(240)}>
        <a
          href="https://www.instagram.com/anilmermer_official/"
          target="_blank"
          rel="noopener"
        >
          Instagram
        </a>
        <a
          href="https://www.google.com/maps/search/?api=1&query=The+Moonly+Hair+Palace+Ni%C5%9Fanta%C5%9F%C4%B1"
          target="_blank"
          rel="noopener"
        >
          <Copy tr="Yol tarifi" en="Directions" />
        </a>
        <span>Nişantaşı, İstanbul</span>
      </div>
      <div className="mark serif" data-reveal="up" style={revealDelay(320)}>
        The Moonly Hair Palace
      </div>
    </footer>
  );
}

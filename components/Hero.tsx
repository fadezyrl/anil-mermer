import { Copy } from "./Copy";
import { PhotoSlot } from "./PhotoSlot";
import { revealDelay } from "./reveal";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div>
        <h1 data-reveal="up" style={revealDelay(80)}>
          <Copy
            tr={
              <>
                Saçın sanata
                <br />
                <em>dönüştüğü yer.</em>
              </>
            }
            en={
              <>
                Where hair
                <br />
                <em>becomes art.</em>
              </>
            }
          />
        </h1>
        <p data-reveal="up" style={revealDelay(180)}>
          <Copy
            tr="Ustalık, hassasiyet ve kişiye özel bir güzellik anlayışıyla şekillenen imza saç ve renk tasarımı."
            en="Signature hair and colour, shaped through artistry, precision and an individual vision of beauty."
          />
        </p>
        <p className="serif hero-kicker" data-reveal="up" style={revealDelay(280)}>
          The Moonly Hair Palace, Nişantaşı
        </p>
        <a
          className="cta"
          href="tel:+905535612958"
          data-reveal="up"
          style={revealDelay(380)}
        >
          <Copy tr="Randevu için arayın" en="Call for an appointment" />
        </a>
      </div>
      <PhotoSlot
        className="arch"
        src="/assets/images/hero-ash-dimension-waves.jpg"
        label="Cool ash long waves with dimensional colour"
        sizes="(max-width: 760px) 100vw, 45vw"
        preload
      />
    </section>
  );
}

import { Copy } from "./Copy";
import { PhotoSlot } from "./PhotoSlot";
import { revealDelay } from "./reveal";

export function Salon() {
  return (
    <section className="salon">
      <PhotoSlot
        src="/assets/images/unused-balayage-process.jpg"
        label="Balayage colour in progress inside the studio"
        sizes="100vw"
        objectPosition="center 28%"
        reveal="clip"
      />
      <div className="txt">
        <h2 data-reveal="up">
          <Copy
            tr={
              <>
                Seçkin saçların
                <br />
                adresi.
              </>
            }
            en={
              <>
                An address for
                <br />
                exceptional hair.
              </>
            }
          />
        </h2>
        <p data-reveal="up" style={revealDelay(120)}>
          <Copy
            tr="İstanbul Nişantaşı’nda, randevu ile ziyaret edilen bir stüdyo. Zamanınız, saçınız üzerine bir sohbetle başlar."
            en="A studio in Nişantaşı, Istanbul, visited by appointment, so your time begins with a conversation about your hair."
          />
        </p>
      </div>
    </section>
  );
}

import { Copy } from "./Copy";
import { PhotoSlot } from "./PhotoSlot";
import { revealDelay } from "./reveal";

export function Artist() {
  return (
    <section className="dark artist" id="anil">
      <PhotoSlot
        className="arch"
        src="/assets/images/colour-chocolate-brunette-waves.jpg"
        label="Hair designer finishing chocolate brunette waves"
        sizes="(max-width: 760px) 100vw, 40vw"
        objectPosition="center 18%"
        reveal="clip"
      />
      <div>
        <h2 data-reveal="up" style={revealDelay(80)}>
          <Copy
            tr={
              <>
                Vizyonun ardındaki
                <br />
                sanatçı.
              </>
            }
            en={
              <>
                The artist behind
                <br />
                the vision.
              </>
            }
          />
        </h2>
        <blockquote data-reveal="up" style={revealDelay(160)}>
          <Copy
            tr="[Anil’in kendi sözleriyle yaratıcı felsefesi]"
            en="[Anil’s philosophy, in his own words]"
          />
        </blockquote>
        <p data-reveal="up" style={revealDelay(240)}>
          <Copy
            tr="Anil Mermer, rengin ve formun kişiye göre ele alındığı The Moonly Hair Palace’ın saç tasarımcısıdır."
            en="Anil Mermer is the hair designer behind The Moonly Hair Palace, where colour and form are considered around the individual."
          />
        </p>
        <p className="artist-note" data-reveal="up" style={revealDelay(320)}>
          [Biography and philosophy quote to be confirmed by Anil]
        </p>
      </div>
    </section>
  );
}

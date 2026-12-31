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
            tr="Benim için saç tasarımı yalnızca bir renk değişimi değil; kişinin karakterini, tarzını ve doğal güzelliğini yansıtan sanatsal bir dokunuştur."
            en="For me, hair design is not only a change of colour; it is an artistic touch that reflects a person’s character, style and natural beauty."
          />
        </blockquote>
        <div className="artist-bio" data-reveal="up" style={revealDelay(240)}>
          <p>
            <Copy
              tr="13 yılı aşkın süredir profesyonel saç tasarımı ve güzellik sektöründe yer alıyorum. Kariyerim boyunca birçok farklı mesleki eğitime katılarak renklendirme teknikleri, saç tasarımı ve kişiye özel uygulamalar konusunda uzmanlığımı geliştirdim. Uzun yıllardır İstanbul’un moda ve güzellik merkezi olan Nişantaşı’nda hizmet veriyor, estetik bakış açımı modern tekniklerle birleştirerek kişiye özel saç tasarımları oluşturuyorum. Başta Balayage, Brushlight, Freelight, Ombre, Sombre ve profesyonel saç renklendirme teknikleri olmak üzere; saç kesimi, saç uzatma (Extensions) ve profesyonel saç bakımı alanlarında hizmet veriyorum."
              en="I have worked in professional hair design and the beauty industry for more than 13 years. Throughout my career I have taken part in many professional trainings, developing my expertise in colouring techniques, hair design and personalised applications. For many years I have worked in Nişantaşı, Istanbul’s fashion and beauty centre, combining my aesthetic perspective with modern techniques to create hair designs tailored to each person. I offer Balayage, Brushlight, Freelight, Ombre, Sombre and professional hair colouring techniques, as well as hair cutting, hair extensions and professional hair care."
            />
          </p>
          <p>
            <Copy
              tr="3 yıldır mesleki bilgi ve deneyimlerimi sektör profesyonelleriyle paylaşarak sertifikalı eğitimler düzenliyor, meslektaşlarımın teknik ve sanatsal gelişimlerine katkı sağlıyorum. Her uygulamada saç sağlığını korumayı, kişiye özel sonuçlar elde etmeyi ve zamansız bir güzellik yaratmayı ön planda tutuyorum. Mesleki gelişime, yeniliklere ve uluslararası güzellik trendlerine olan ilgimle kendimi sürekli geliştirmeye devam ediyorum. Nişantaşı, İstanbul’da yalnızca randevu sistemiyle hizmet veriyorum."
              en="For 3 years I have shared my professional knowledge and experience with industry professionals by organising certified trainings, contributing to my colleagues’ technical and artistic development. In every application I prioritise protecting hair health, achieving personalised results and creating timeless beauty. With my interest in professional development, innovation and international beauty trends, I continue to improve myself. In Nişantaşı, Istanbul, I work by appointment only."
            />
          </p>
        </div>
      </div>
    </section>
  );
}

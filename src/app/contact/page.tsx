import { MapPin, Phone } from "lucide-react";
import { Header, Footer, PageHero } from "../components/SiteChrome";

export default function ContactPage(){
  const mapQuery = encodeURIComponent("АИКА загварын өрөө, Мишээл ЭКСПО, Барилгын Их дэлгүүр, 2-р давхар, 100 тоот, Улаанбаатар, Монгол");
  return <main>
    <Header/>
    <PageHero
      eyebrow="СОЛОНГЫН ДОМОГ ХХК · ХОЛБОО БАРИХ"
      title={<>Төслөө хамтдаа<br/><em>эхлүүлье.</em></>}
      subtitle="Манай загварын өрөөнд хүрэлцэн ирж бүтээгдэхүүний өнгө, бүтэц болон материалын сонголттой танилцаарай."
      image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90"
      number="05"
      showIndex={false}
    />
    <section className="contact-section contact-map-section">
      <div className="contact-map-inner wrap">
        <div className="contact-copy">
          <p className="eyebrow">ЗАГВАРЫН ӨРӨӨ · ХОЛБОО БАРИХ</p>
          <h2>Бодит дээжийг<br/><em>өөрийн нүдээр.</em></h2>
          <p>Мишээл ЭКСПО дахь “АИКА” загварын өрөөнд хүрэлцэн ирж материалын өнгө, бүтэцтэй танилцаарай.</p>
          <div className="contact-line"><Phone/><div><small>Утас</small><b><a href="tel:99095915">9909-5915</a></b></div></div>
          <div className="contact-line"><MapPin/><div><small>Хаяг</small><b>Улаанбаатар хот, ХУД, Мишээл ЭКСПО — Барилгын Их дэлгүүр, 2-р давхар, 100 тоот (“АИКА” загварын өрөө)</b></div></div>
          <a className="contact-map-link" href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noreferrer">Google Maps дээр нээх ↗</a>
        </div>
        <div className="contact-map-frame">
          <iframe
            title="АИКА загварын өрөөний байршил"
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
    <Footer/>
  </main>;
}

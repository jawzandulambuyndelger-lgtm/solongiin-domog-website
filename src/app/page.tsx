import { ArrowRight, Gem, Layers3, Leaf, ShieldCheck } from "lucide-react";
import { Header, Footer } from "./components/SiteChrome";

export default function Home() {
 return <main><Header/>
  <section className="hero" id="home">
   <div className="hero-image"/><div className="hero-shade"/>
   <div className="hero-content wrap">
    <div className="eyebrow"><b>AICA</b><i/> JOLYPATE <span>ЯПОН ЧАНАР</span></div>
    <p className="hero-kicker">Гадаргуугийн урлаг · Архитектурын шийдэл</p>
    <h1>Японы чанар,<br/>барилгын гоёлын<br/><em>шинэ түвшин.</em></h1>
    <p className="hero-desc">AICA брэндийн JOLYPATE чулуун будаг болон гоёлын өнгөлгөөний материалын өвөрмөц ертөнцтэй танилцаарай.</p>
    <div className="hero-actions"><a className="button button-red" href="/products">Бүтээгдэхүүн үзэх <ArrowRight size={17}/></a><a className="button button-outline" href="/about">Дэлгэрэнгүй <ArrowRight size={17}/></a></div>
    <div className="hero-note"><span/> Материалын чанар. Гадаргуугийн мэдрэмж.</div>
   </div><div className="hero-index"><b>01</b><span/> 05</div>
  </section>
  <section className="benefits wrap">
   <div className="benefit"><Gem/><div><b>Япон чанар</b><span>AICA брэндийн технологи</span></div></div>
   <div className="benefit"><Layers3/><div><b>Өвөрмөц бүтэц</b><span>Олон төрлийн хээ, текстур</span></div></div>
   <div className="benefit"><Leaf/><div><b>Загварын сонголт</b><span>Интерьер ба экстерьер</span></div></div>
   <div className="benefit"><ShieldCheck/><div><b>Мэргэжлийн зөвлөгөө</b><span>Материал сонголтын дэмжлэг</span></div></div>
  </section>
  <section className="section wrap home-intro-section">
   <div className="section-heading"><div><p className="eyebrow red">БИДНИЙ ТУХАЙ</p><h2>Японы чанарыг<br/><em>Монголд хүргэнэ.</em></h2></div><div className="intro-block"><p>Солонгын Домог ХХК нь Японы AICA брэндийн барилгын өнгөлгөөний материалуудыг Монголын хэрэглэгчдэд хүргэж, бүтээгдэхүүн сонголт болон хэрэглээний мэдээллээр дэмжин ажилладаг.</p><a className="text-link" href="/about">Компанийн дэлгэрэнгүй <ArrowRight size={16}/></a></div></div>
  </section>
  <Footer/>
 </main>;
}

"use client";

import { useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { Header, Footer, PageHero } from "../components/SiteChrome";
import { products } from "../data/products";

type Product = (typeof products)[number];

export default function ProductsPage(){
  const [selected, setSelected] = useState<Product | null>(null);

  useEffect(() => {
    if (!selected) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return <main>
    <Header/>
    <PageHero eyebrow="AICA · БҮТЭЭГДЭХҮҮНИЙ СОНГОЛТ" title={<>Материал бүр өөрийн<br/><em>өнгө төрхтэй.</em></>} subtitle="Архитектур, интерьер болон гадна фасадын өнгөлгөөний шийдлүүд." image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90" number="02" showIndex={false}/>
    <section className="section wrap">
      <div className="section-heading">
        <div><p className="eyebrow red">БҮТЭЭГДЭХҮҮНИЙ КАТАЛОГ</p><h2>Өөрийн шийдлээ<br/><em>сонгоорой.</em></h2></div>
        <p className="section-intro">Бүтээгдэхүүний сонголт, өнгө болон хэрэглээний талаар дэлгэрэнгүй мэдээлэл авахыг хүсвэл бидэнтэй холбогдоно уу.</p>
      </div>
      <div className="product-grid">
        {products.map((p)=> <article className="product-card" key={p.slug}>
          <div className="product-photo" style={{backgroundImage:`url(${p.image})`}}>
            <span className="product-tag">{p.tag}</span>
            <span className="product-arrow"><ArrowRight/></span>
          </div>
          <div className="product-info">
            <small>{p.category}</small><h3>{p.name}</h3><p>{p.desc}</p>
            <button className="product-detail-link" type="button" onClick={()=>setSelected(p)}>Дэлгэрэнгүй мэдээлэл <ArrowRight size={15}/></button>
          </div>
        </article>)}
      </div>
    </section>
    {selected && <div className="product-modal-backdrop" role="presentation" onMouseDown={(event)=>{if(event.target===event.currentTarget)setSelected(null);}}>
      <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
        <button className="product-modal-close" type="button" aria-label="Хаах" onClick={()=>setSelected(null)}><X size={21}/></button>
        <p className="eyebrow red">{selected.category}</p>
        <h2 id="product-modal-title">{selected.name}</h2>
        <p className="product-modal-tag">{selected.tag}</p>
        <div className="product-modal-divider"/>
        <p className="product-modal-description">{selected.desc}</p>
        {selected.slug==="jolypate" && <p className="product-modal-description">JOLYPATE нь өнгө, хээ, гадаргуугийн олон төрлийн илэрхийлэлтэй чулуун өнгөлгөөний материал юм. Шпатель, шүршигч болон өнхрүүш ашиглан өөр өөр бүтэц гаргах боломжтой.</p>}
        {selected.slug==="climateria" && <p className="product-modal-description">CLIMATERIA нь MORTAR-ART, MANISH-ART, CHIC-ART, METALIA-ART, ITALIA-ART, STONE-ART зэрэг зургаан төрлийн гоёлын өнгөлгөөний цуврал юм. Төрөл бүрийн зориулалт, хэрэглээг сонгохдоо тухайн бүтээгдэхүүний мэдээллийг харгалзана.</p>}
        <div className="product-modal-note"><span>МАТЕРИАЛЫН СОНГОЛТ</span><p>Өнгө, бүтэц болон хэрэглэх аргачлалын талаар загварын өрөөнөөс дэлгэрэнгүй зөвлөгөө аваарай.</p></div>
        <a className="button button-red" href="/contact" onClick={()=>setSelected(null)}>Холбоо барих <ArrowRight size={16}/></a>
      </section>
    </div>}
    <Footer/>
  </main>;
}

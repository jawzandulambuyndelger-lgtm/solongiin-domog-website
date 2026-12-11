 "use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Facebook, Phone, MapPin } from "lucide-react";

const links = [
  ["Нүүр", "/"],
  ["Бүтээгдэхүүн", "/products"],
  ["Технологи", "/technology"],
  ["Бидний тухай", "/about"],
  ["Холбоо барих", "/contact"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " menu-visible" : ""}`}>
    <a className="brand" href="/">
      <span className="brand-mark"><span /></span>
      <span className="brand-copy"><strong>Солонгын Домог ХХК</strong><small>Японы AICA брэндийн Монгол дахь албан ёсны дистрибьютер</small></span>
    </a>
    <nav className={open ? "site-nav is-open" : "site-nav"}>
      {links.map(([label, href]) => <a key={href} href={href} aria-current={(href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/")) ? "page" : undefined} className={(href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/")) ? "active" : ""} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <button className="menu-toggle" aria-label="Цэс нээх" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </header>;
}

export function Footer() {
  return <footer className="site-footer">
    <div className="footer-main wrap">
      <a className="brand brand-footer" href="/"><span className="brand-mark"><span /></span><span className="brand-copy"><strong>Солонгын Домог ХХК</strong><small>Японы AICA брэндийн Монгол дахь албан ёсны дистрибьютер</small></span></a>
      <p>Японы чанар. Гадаргуугийн шинэ мэдрэмж.</p>
      <div className="footer-links">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div>
      <div className="footer-contact">
        <span><MapPin size={14}/> ХУД, Мишээл ЭКСПО, Барилгын Их дэлгүүр, 2-р давхар, 100 тоот</span>
        <a href="tel:99095915"><Phone size={14}/> 9909-5915</a>
        <a href="https://www.facebook.com/" target="_blank" rel="noreferrer"><Facebook size={14}/> Facebook</a>
      </div>
    </div>
    <div className="footer-bottom wrap"><span>© {new Date().getFullYear()} Солонгын Домог ХХК. Бүх эрх хуулиар хамгаалагдсан.</span></div>
  </footer>;
}

export function PageHero({ eyebrow, title, subtitle, image, number="01", showIndex=true }: {eyebrow:string; title:React.ReactNode; subtitle:string; image:string; number?:string; showIndex?:boolean}) {
  return <section className="page-hero">
    <div className="page-hero-image" style={{backgroundImage:`url(${image})`}}/>
    <div className="page-hero-shade"/>
    <div className="page-hero-content wrap"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{subtitle}</p></div>
    {showIndex && <span className="page-hero-index">{number} <i/> 05</span>}
  </section>;
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Check, Clock3, Menu, Phone, X } from "lucide-react";
import { contact, imageUrl, navItems, text } from "@/lib/content";
import type { Bilingual, Service } from "@/lib/content";
import { useLanguage } from "./language";

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  return (
    <div className="language-toggle" aria-label="Choose language">
      <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")} aria-pressed={lang === "en"}>EN</button>
      <span aria-hidden="true">/</span>
      <button className={lang === "ur" ? "active ur-option" : "ur-option"} onClick={() => setLang("ur")} aria-pressed={lang === "ur"}>اردو</button>
    </div>
  );
}

export function Header() {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="topline">
        <div className="container topline-inner">
          <span>{text({ en: "Your local home-service team in Rawalpindi", ur: "راولپنڈی میں آپ کی گھریلو سروس ٹیم" }, lang)}</span>
          <a href={`tel:${contact.phoneLink}`}><Phone size={14} /> {contact.phone}</a>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand" href="/" aria-label="Khan Company home" onClick={() => setOpen(false)}>
            <img className="brand-logo" src="/images/log.webp" alt="Muhammad Azhan Khan Home Services — AC, fridge, appliance repair and pest control" />
          </Link>
          <nav className={`main-nav ${open ? "nav-open" : ""}`} aria-label={text({ en: "Main navigation", ur: "مرکزی مینو" }, lang)}>
            {navItems.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{text(item.label, lang)}</Link>)}
          </nav>
          <div className="header-actions">
            <LanguageToggle />
            <a className="button button-small button-primary header-book" href={contact.whatsapp} target="_blank" rel="noreferrer">
              {text({ en: "Book a visit", ur: "بکنگ کریں" }, lang)} <ArrowUpRight size={15} />
            </a>
            <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={text({ en: open ? "Close menu" : "Open menu", ur: open ? "مینو بند کریں" : "مینو کھولیں" }, lang)} aria-expanded={open}>
              {open ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  const { lang } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-about">
          <Link className="brand brand-light" href="/">
            <img className="brand-logo" src="/images/log.webp" alt="Muhammad Azhan Khan Home Services — AC, fridge, appliance repair and pest control" />
          </Link>
          <p>{text({ en: "Thoughtful repairs and dependable home care, right here in Rawalpindi.", ur: "راولپنڈی میں قابلِ اعتماد مرمت اور گھر کی دیکھ بھال۔" }, lang)}</p>
        </div>
        <div className="footer-links">
          <h3>{text({ en: "Explore", ur: "مزید دیکھیں" }, lang)}</h3>
          {navItems.slice(1, 5).map((item) => <Link key={item.href} href={item.href}>{text(item.label, lang)}</Link>)}
        </div>
        <div className="footer-links">
          <h3>{text({ en: "Popular services", ur: "مشہور خدمات" }, lang)}</h3>
          <Link href="/services/ac-repair">{text({ en: "AC repair & installation", ur: "اے سی مرمت اور تنصیب" }, lang)}</Link>
          <Link href="/services/refrigerator-repair">{text({ en: "Refrigerator repair", ur: "فریج کی مرمت" }, lang)}</Link>
          <Link href="/services/appliance-repair">{text({ en: "Home appliance repair", ur: "گھریلو آلات کی مرمت" }, lang)}</Link>
          <Link href="/services/pest-control">{text({ en: "Pest control", ur: "پیسٹ کنٹرول" }, lang)}</Link>
        </div>
        <div className="footer-contact">
          <h3>{text({ en: "Come say hello", ur: "ہم سے رابطہ کریں" }, lang)}</h3>
          <a href={`tel:${contact.phoneLink}`}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span>{text(contact.location, lang)}</span>
          <a className="footer-whatsapp" href={contact.whatsapp} target="_blank" rel="noreferrer">{text({ en: "Message us on WhatsApp", ur: "واٹس ایپ پر پیغام بھیجیں" }, lang)} <ArrowUpRight size={14} /></a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Khan Company. {text({ en: "All rights reserved.", ur: "جملہ حقوق محفوظ ہیں۔" }, lang)}</span>
        <span>{text({ en: "AC repair Rawalpindi · Appliance care · Pest control", ur: "اے سی مرمت راولپنڈی · گھریلو آلات · پیسٹ کنٹرول" }, lang)}</span>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  const { lang } = useLanguage();
  return <a className="whatsapp-float" href={contact.whatsapp} target="_blank" rel="noreferrer" aria-label={text({ en: "Chat with us on WhatsApp", ur: "واٹس ایپ پر رابطہ کریں" }, lang)}><span>◉</span><b>{text({ en: "Chat with us", ur: "پیغام بھیجیں" }, lang)}</b></a>;
}

export function PageIntro({ eyebrow, title, description, image }: { eyebrow: Bilingual; title: Bilingual; description: Bilingual; image?: string }) {
  const { lang } = useLanguage();
  return (
    <section className={`page-intro ${image ? "page-intro-photo" : ""}`} style={image ? { backgroundImage: `linear-gradient(90deg, rgba(8,29,59,.91), rgba(8,29,59,.58)), url(${imageUrl(image, 1500)})` } : undefined}>
      <div className="container">
        <span className="eyebrow eyebrow-light">{text(eyebrow, lang)}</span>
        <h1>{text(title, lang)}</h1>
        <p>{text(description, lang)}</p>
      </div>
    </section>
  );
}

export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  const { lang } = useLanguage();
  const href = service.category === "Cooling" ? "/services/ac-repair" : service.category === "Pest control" ? "/services/pest-control" : service.category === "Cleaning" ? "/services" : "/services/appliance-repair";
  return (
    <Link href={href} className="service-card">
      <div className="service-image"><img src={imageUrl(service.image, 700)} alt={text(service.title, lang)} loading={index > 2 ? "lazy" : "eager"} /><span className="service-icon">{service.icon}</span></div>
      <div className="service-card-copy"><h3>{text(service.title, lang)}</h3><p>{text(service.description, lang)}</p><span className="text-link">{text({ en: "Explore service", ur: "سروس کی تفصیل" }, lang)} <ArrowUpRight size={15} /></span></div>
    </Link>
  );
}

export function ServiceGrid({ items, limit }: { items: Service[]; limit?: number }) {
  return <div className="service-grid">{(limit ? items.slice(0, limit) : items).map((service, i) => <ServiceCard key={`${service.title.en}-${i}`} service={service} index={i} />)}</div>;
}

export function SectionHeading({ eyebrow, title, description, light = false }: { eyebrow: Bilingual; title: Bilingual; description?: Bilingual; light?: boolean }) {
  const { lang } = useLanguage();
  return <div className={`section-heading ${light ? "section-heading-light" : ""}`}><span className="eyebrow">{text(eyebrow, lang)}</span><h2>{text(title, lang)}</h2>{description && <p>{text(description, lang)}</p>}</div>;
}

export function CheckList({ items }: { items: Bilingual[] }) {
  const { lang } = useLanguage();
  return <ul className="check-list">{items.map((item) => <li key={item.en}><span><Check size={14} /></span>{text(item, lang)}</li>)}</ul>;
}

export function FaqList({ items }: { items: { question: Bilingual; answer: Bilingual }[] }) {
  const { lang } = useLanguage();
  return <div className="faq-list">{items.map((item) => <details className="faq-item" key={item.question.en}><summary>{text(item.question, lang)}</summary><p>{text(item.answer, lang)}</p></details>)}</div>;
}

export function CtaBand({ title, note }: { title?: Bilingual; note?: Bilingual }) {
  const { lang } = useLanguage();
  return <section className="cta-band"><div className="container cta-inner"><div><span className="eyebrow eyebrow-light">{text({ en: "Need a hand at home?", ur: "گھر میں مدد درکار ہے؟" }, lang)}</span><h2>{text(title || { en: "Let's get it sorted.", ur: "آئیے مسئلہ حل کرتے ہیں۔" }, lang)}</h2><p>{text(note || { en: "Please message us for current rates & booking.", ur: "موجودہ ریٹ اور بکنگ کے لیے ہمیں پیغام بھیجیں۔" }, lang)}</p></div><div className="cta-actions"><a className="button button-light" href={`tel:${contact.phoneLink}`}><Phone size={16} /> {text({ en: "Call now", ur: "ابھی کال کریں" }, lang)}</a><a className="button button-accent" href={contact.whatsapp} target="_blank" rel="noreferrer">{text({ en: "WhatsApp us", ur: "واٹس ایپ کریں" }, lang)} <ArrowUpRight size={16} /></a></div></div></section>;
}

export function HoursNote() {
  const { lang } = useLanguage();
  return <span className="hours-note"><Clock3 size={15} />{text({ en: "Booking by phone or WhatsApp", ur: "فون یا واٹس ایپ کے ذریعے بکنگ" }, lang)}</span>;
}

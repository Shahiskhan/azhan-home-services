"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Clock3, MapPin, Phone, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { contact, faqs, imageUrl, services, text } from "@/lib/content";
import type { Bilingual, Service } from "@/lib/content";
import { useLanguage } from "./language";
import { CheckList, CtaBand, FaqList, HoursNote, PageIntro, SectionHeading, ServiceGrid } from "./site";

const serviceHref = (category: Service["category"]) => category === "Cooling" ? "/services/ac-repair" : category === "Pest control" ? "/services/pest-control" : category === "Cleaning" ? "/services" : "/services/appliance-repair";

function HeroButtons() {
  const { lang } = useLanguage();
  return <div className="hero-actions"><a className="button button-accent" href={`tel:${contact.phoneLink}`}><Phone size={16} />{text({ en: "Call now", ur: "ابھی کال کریں" }, lang)}</a><a className="button button-outline-light" href={contact.whatsapp} target="_blank" rel="noreferrer">{text({ en: "WhatsApp", ur: "واٹس ایپ" }, lang)} <ArrowUpRight size={16} /></a><Link className="button button-outline-light" href="/contact">{text({ en: "Book a service", ur: "سروس بک کریں" }, lang)} <ArrowRight size={16} /></Link></div>;
}

function TrustStrip() {
  const { lang } = useLanguage();
  const items = [
    { icon: <ShieldCheck />, title: { en: "Clear communication", ur: "واضح بات چیت" }, detail: { en: "Know what to expect before work begins.", ur: "کام شروع ہونے سے پہلے مکمل تفصیل جانیں۔" } },
    { icon: <Wrench />, title: { en: "Practical repair advice", ur: "درست مرمت کا مشورہ" }, detail: { en: "Options explained in plain language.", ur: "حل آسان الفاظ میں سمجھایا جاتا ہے۔" } },
    { icon: <MapPin />, title: { en: "Based in Rawalpindi", ur: "راولپنڈی میں موجود" }, detail: { en: "Local booking for home services.", ur: "گھریلو سروس کے لیے مقامی بکنگ۔" } }
  ];
  return <div className="trust-strip">{items.map((item) => <div className="trust-item" key={item.title.en}><span className="trust-icon">{item.icon}</span><div><strong>{text(item.title, lang)}</strong><small>{text(item.detail, lang)}</small></div></div>)}</div>;
}

export function HomePage() {
  const { lang } = useLanguage();
  return <>
    <section className="home-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(7,28,57,.94) 0%, rgba(7,28,57,.83) 43%, rgba(7,28,57,.22) 100%), url(${imageUrl("photo-1621905251918-48416bd8575a", 1800)})` }}>
      <div className="container hero-content">
        <span className="eyebrow eyebrow-light"><span className="eyebrow-dot" />{text({ en: "Home care, handled with care", ur: "گھر کی دیکھ بھال، پوری توجہ کے ساتھ" }, lang)}</span>
        <h1>{text({ en: "Comfort at home.<br />Confidence in every fix.", ur: "گھر کا سکون۔<br />ہر مرمت پر اعتماد۔" }, lang).split("<br />").map((line, i) => <span key={line}>{i > 0 && <br />}{line}</span>)}</h1>
        <p>{text({ en: "AC, refrigerator, appliance repair and pest control—local help for a home that works better.", ur: "اے سی، فریج، گھریلو آلات کی مرمت اور پیسٹ کنٹرول—بہتر گھر کے لیے راولپنڈی میں مقامی مدد۔" }, lang)}</p>
        <HeroButtons />
        <div className="hero-caption"><span className="caption-line" />{text({ en: "Khan Company · Rawalpindi, Pakistan", ur: "خان کمپنی · راولپنڈی، پاکستان" }, lang)}</div>
      </div>
      <a className="hero-scroll" href="#services"><span>{text({ en: "Explore services", ur: "خدمات دیکھیں" }, lang)}</span><ArrowDown size={16} /></a>
    </section>
    <div className="container"><TrustStrip /></div>
    <section className="section section-services" id="services"><div className="container">
      <div className="section-topline"><SectionHeading eyebrow={{ en: "What we do", ur: "ہماری خدمات" }} title={{ en: "The help your home needs", ur: "آپ کے گھر کے لیے ضروری مدد" }} description={{ en: "From seasonal AC care to everyday appliance repairs, start with the service that fits.", ur: "موسمی اے سی سروس سے روزمرہ آلات کی مرمت تک، اپنی ضرورت کی سروس منتخب کریں۔" }} /><Link className="text-link section-all-link" href="/services">{text({ en: "All services", ur: "تمام خدمات" }, lang)} <ArrowUpRight size={16} /></Link></div>
      <ServiceGrid items={services} limit={4} />
    </div></section>
    <BrandsStrip />
    <section className="section why-section"><div className="container why-grid">
      <div className="why-photo"><img src={imageUrl("photo-1581578731548-c64695cc6952", 900)} alt={text({ en: "Technician preparing tools for a home service visit", ur: "گھریلو سروس کے لیے اوزار تیار کرتا ٹیکنیشن" }, lang)} loading="lazy" /><div className="photo-note"><Sparkles size={17} /><span>{text({ en: "Care for the home you count on", ur: "آپ کے گھر کی قابلِ اعتماد دیکھ بھال" }, lang)}</span></div></div>
      <div className="why-copy"><span className="eyebrow">{text({ en: "Why Khan Company", ur: "خان کمپنی کیوں؟" }, lang)}</span><h2>{text({ en: "Good service starts with listening.", ur: "اچھی سروس کا آغاز آپ کی بات سننے سے ہوتا ہے۔" }, lang)}</h2><p>{text({ en: "Every home and every fault is different. We take time to understand the issue, explain the available options and agree the next step with you.", ur: "ہر گھر اور ہر خرابی مختلف ہوتی ہے۔ ہم مسئلہ سمجھنے، دستیاب حل بتانے اور آپ کے ساتھ اگلا قدم طے کرنے کو اہمیت دیتے ہیں۔" }, lang)}</p>
        <CheckList items={[
          { en: "Local Rawalpindi booking and direct contact", ur: "راولپنڈی میں مقامی بکنگ اور براہِ راست رابطہ" },
          { en: "Service choices for cooling and household appliances", ur: "اے سی اور گھریلو آلات کے لیے مختلف سروسز" },
          { en: "Current rates confirmed before you book", ur: "بکنگ سے پہلے موجودہ ریٹ کی تصدیق" }
        ]} />
        <Link className="button button-primary" href="/about">{text({ en: "Get to know us", ur: "ہمارے بارے میں جانیں" }, lang)} <ArrowUpRight size={16} /></Link>
      </div>
    </div></section>
    <section className="section review-section"><div className="container review-wrap"><SectionHeading eyebrow={{ en: "A promise, not a borrowed review", ur: "وعدہ، کسی اور کا تبصرہ نہیں" }} title={{ en: "We'd love to earn your trust.", ur: "ہم آپ کا اعتماد حاصل کرنا چاہتے ہیں۔" }} description={{ en: "We don't publish made-up customer reviews. Tell us what matters to you, and let us earn your feedback through the service we provide.", ur: "ہم فرضی کسٹمر ریویوز شائع نہیں کرتے۔ اپنی ضرورت بتائیں، ہم اپنی سروس کے ذریعے آپ کی رائے حاصل کرنے کی کوشش کریں گے۔" }} /><Link className="text-link" href="/contact">{text({ en: "Share your needs", ur: "اپنی ضرورت بتائیں" }, lang)} <ArrowUpRight size={16} /></Link></div></section>
    <CtaBand title={{ en: "Tell us what needs fixing.", ur: "بتائیں کس چیز کی مرمت درکار ہے۔" }} />
  </>;
}

function BrandsStrip() {
  const { lang } = useLanguage();
  return <section className="brands-strip"><div className="container brands-inner"><div><span className="eyebrow">{text({ en: "Familiar names", ur: "مانوس نام" }, lang)}</span><p>{text({ en: "Help with popular household and technology brands", ur: "گھریلو آلات اور ٹیکنالوجی کے معروف برانڈز کے لیے مدد" }, lang)}</p></div><div className="brand-pills">{["Apple", "SAMSUNG", "Xiaomi", "Infinix", "TECNO"].map((brand) => <span key={brand}>{brand}</span>)}</div><Link href="/brands" aria-label={text({ en: "View supported brands", ur: "سپورٹ کیے جانے والے برانڈز دیکھیں" }, lang)}><ArrowUpRight size={18} /></Link></div></section>;
}

export function AboutPage() {
  const { lang } = useLanguage();
  return <>
    <PageIntro eyebrow={{ en: "A little about us", ur: "ہمارا تعارف" }} title={{ en: "Local service. A more comfortable home.", ur: "مقامی سروس۔ زیادہ پُرسکون گھر۔" }} description={{ en: "Khan Company brings practical home maintenance and repair support to households in Rawalpindi.", ur: "خان کمپنی راولپنڈی کے گھروں کے لیے عملی گھریلو دیکھ بھال اور مرمت کی سہولت فراہم کرتی ہے۔" }} image="photo-1581578731548-c64695cc6952" />
    <section className="section"><div className="container about-story"><div className="about-image"><img src={imageUrl("photo-1621905251918-48416bd8575a", 850)} alt={text({ en: "Home service technician working carefully on an appliance", ur: "گھریلو آلے پر توجہ سے کام کرتا سروس ٹیکنیشن" }, lang)} loading="lazy" /></div><div><span className="eyebrow">{text({ en: "Our story", ur: "ہماری کہانی" }, lang)}</span><h2>{text({ en: "A helpful hand, right when home needs one.", ur: "جب گھر کو مدد چاہیے، ایک قابلِ اعتماد ساتھ۔" }, lang)}</h2><p>{text({ en: "A broken appliance can disrupt the whole day. Khan Company was built around a simple idea: make it easier for Rawalpindi families to find clear, approachable help for common home-service needs.", ur: "خراب گھریلو آلہ پورے دن کا معمول متاثر کر سکتا ہے۔ خان کمپنی کا مقصد سادہ ہے: راولپنڈی کے گھرانوں کے لیے روزمرہ گھریلو مسائل کی واضح اور آسان مدد فراہم کرنا۔" }, lang)}</p><p>{text({ en: "We cover cooling, household appliances, cleaning and pest-control enquiries. We listen first, discuss the likely work and confirm current rates before a booking is made.", ur: "ہم کولنگ، گھریلو آلات، صفائی اور پیسٹ کنٹرول سے متعلق درخواستیں لیتے ہیں۔ پہلے مسئلہ سنتے ہیں، ممکنہ کام پر بات کرتے ہیں اور بکنگ سے پہلے موجودہ ریٹ بتاتے ہیں۔" }, lang)}</p><HoursNote /></div></div></section>
    <section className="about-stats"><div className="container stats-grid">{[
      { number: "19+", label: { en: "Service types", ur: "سروس کی اقسام" } },
      { number: "02", label: { en: "Languages", ur: "زبانیں" } },
      { number: "01", label: { en: "Local city base", ur: "مقامی شہر" } },
      { number: "01", label: { en: "Direct booking number", ur: "براہِ راست بکنگ نمبر" } }
    ].map((stat) => <div className="stat-item" key={stat.label.en}><strong>{stat.number}</strong><span>{text(stat.label, lang)}</span></div>)}</div></section>
    <section className="section soft-section"><div className="container mission-grid"><article><span className="eyebrow">{text({ en: "Our mission", ur: "ہمارا مشن" }, lang)}</span><h2>{text({ en: "Make dependable home care easier to arrange.", ur: "قابلِ اعتماد گھریلو دیکھ بھال کا بندوبست آسان بنانا۔" }, lang)}</h2><p>{text({ en: "Offer a straightforward way to describe a problem, understand service options and plan the right visit.", ur: "مسئلہ بتانے، سروس کے حل سمجھنے اور مناسب وزٹ طے کرنے کا آسان طریقہ فراہم کرنا۔" }, lang)}</p></article><article><span className="eyebrow">{text({ en: "Our vision", ur: "ہمارا وژن" }, lang)}</span><h2>{text({ en: "Be the local team households feel good calling.", ur: "ایسی مقامی ٹیم بننا جس سے گھرانے اطمینان سے رابطہ کریں۔" }, lang)}</h2><p>{text({ en: "Build long-term trust through respectful communication, realistic advice and care for every home we visit.", ur: "احترام سے بات چیت، حقیقت پسندانہ مشورے اور ہر گھر کی دیکھ بھال سے دیرپا اعتماد قائم کرنا۔" }, lang)}</p></article></div></section>
    <section className="section"><div className="container"><SectionHeading eyebrow={{ en: "Our approach", ur: "ہمارا طریقۂ کار" }} title={{ en: "Straightforward at every step", ur: "ہر مرحلے پر سادہ اور واضح" }} /><div className="approach-grid">{[
      { n: "01", title: { en: "Tell us", ur: "ہمیں بتائیں" }, copy: { en: "Share the appliance, issue and your neighbourhood.", ur: "آلے، مسئلے اور اپنے علاقے کی تفصیل بتائیں۔" } },
      { n: "02", title: { en: "Understand options", ur: "حل سمجھیں" }, copy: { en: "We discuss service availability and expected costs.", ur: "ہم سروس کی دستیابی اور متوقع اخراجات پر بات کریں گے۔" } },
      { n: "03", title: { en: "Plan the visit", ur: "وزٹ طے کریں" }, copy: { en: "Choose a suitable time and confirm the booking.", ur: "مناسب وقت منتخب کریں اور بکنگ کی تصدیق کریں۔" } }
    ].map((step) => <article className="approach-card" key={step.n}><span>{step.n}</span><h3>{text(step.title, lang)}</h3><p>{text(step.copy, lang)}</p></article>)}</div></div></section>
    <section className="section soft-section"><div className="container"><SectionHeading eyebrow={{ en: "Service people", ur: "سروس فراہم کرنے والے" }} title={{ en: "Careful work, respectful visits.", ur: "احتیاط سے کام، احترام کے ساتھ وزٹ۔" }} description={{ en: "A few glimpses of home-service work. These are representative stock photos, not portraits of named Khan Company staff.", ur: "گھریلو سروس کے کام کی چند جھلکیاں۔ یہ نمائندہ اسٹاک تصاویر ہیں، خان کمپنی کے نامزد عملے کی اصل تصاویر نہیں۔" }} /><div className="team-photo-grid">{[
      { id: "photo-1621905251918-48416bd8575a", title: { en: "Cooling system care", ur: "کولنگ سسٹم کی دیکھ بھال" } },
      { id: "photo-1626806787461-102c1bfaaea1", title: { en: "Appliance troubleshooting", ur: "گھریلو آلے کی خرابی کی جانچ" } },
      { id: "photo-1581578731548-c64695cc6952", title: { en: "Home maintenance visit", ur: "گھریلو دیکھ بھال کا وزٹ" } }
    ].map((photo) => <figure key={photo.id}><img src={imageUrl(photo.id, 700)} alt={text(photo.title, lang)} loading="lazy" /><figcaption>{text(photo.title, lang)}</figcaption></figure>)}</div></div></section>
    <CtaBand title={{ en: "Let's make home feel right again.", ur: "آئیے گھر کو پھر سے بہتر بنائیں۔" }} />
  </>;
}

const serviceGroups: { name: Bilingual; category: Service["category"]; intro: Bilingual }[] = [
  { name: { en: "Air conditioning", ur: "ایئر کنڈیشننگ" }, category: "Cooling", intro: { en: "Installation, repair, maintenance and refrigerant checks.", ur: "تنصیب، مرمت، دیکھ بھال اور گیس کی جانچ۔" } },
  { name: { en: "Home appliances", ur: "گھریلو آلات" }, category: "Appliances", intro: { en: "Repair and care for everyday appliances around the home.", ur: "گھر میں روزمرہ استعمال ہونے والے آلات کی مرمت اور دیکھ بھال۔" } },
  { name: { en: "Cleaning", ur: "صفائی" }, category: "Cleaning", intro: { en: "Upholstery, carpet and home-cleaning enquiries.", ur: "فرنیچر، قالین اور گھر کی صفائی کی سہولت۔" } },
  { name: { en: "Pest control", ur: "پیسٹ کنٹرول" }, category: "Pest control", intro: { en: "Treatment options for common household pests.", ur: "گھر کے عام کیڑوں کے لیے ٹریٹمنٹ کے حل۔" } }
];

export function ServicesPage() {
  const { lang } = useLanguage();
  return <>
    <PageIntro eyebrow={{ en: "Services for your home", ur: "آپ کے گھر کے لیے خدمات" }} title={{ en: "One local team for a lot of home needs.", ur: "گھر کی کئی ضروریات کے لیے ایک مقامی ٹیم۔" }} description={{ en: "Browse repair, installation, cleaning and pest-control options in Rawalpindi. Ask us about availability and current rates.", ur: "راولپنڈی میں مرمت، تنصیب، صفائی اور پیسٹ کنٹرول کے حل دیکھیں۔ دستیابی اور موجودہ ریٹ کے لیے رابطہ کریں۔" }} image="photo-1581578731548-c64695cc6952" />
    {serviceGroups.map((group) => <section className="section service-group" key={group.category}><div className="container"><div className="section-topline"><SectionHeading eyebrow={group.name} title={group.name} description={group.intro} /><Link className="text-link section-all-link" href={serviceHref(group.category)}>{text({ en: "Service details", ur: "سروس کی تفصیل" }, lang)} <ArrowUpRight size={16} /></Link></div><ServiceGrid items={services.filter((service) => service.category === group.category)} /></div></section>)}
    <CtaBand />
  </>;
}

type DetailContent = {
  eyebrow: Bilingual; title: Bilingual; summary: Bilingual; image: string;
  services: Bilingual[]; signs: Bilingual[]; steps: Bilingual[]; faq: { question: Bilingual; answer: Bilingual }[];
};

function DetailPage({ content }: { content: DetailContent }) {
  const { lang } = useLanguage();
  return <>
    <PageIntro eyebrow={content.eyebrow} title={content.title} description={content.summary} image={content.image} />
    <section className="section"><div className="container detail-intro"><div className="detail-photo"><img src={imageUrl(content.image, 1000)} alt={text(content.title, lang)} loading="lazy" /><span><ShieldCheck size={17} />{text({ en: "Careful checks. Clear next steps.", ur: "احتیاط سے جانچ۔ اگلے مرحلے واضح۔" }, lang)}</span></div><div className="detail-copy"><span className="eyebrow">{text({ en: "How we can help", ur: "ہم کیسے مدد کر سکتے ہیں" }, lang)}</span><h2>{text(content.title, lang)}</h2><p>{text(content.summary, lang)}</p><CheckList items={content.services} /><a className="button button-primary" href={contact.whatsapp} target="_blank" rel="noreferrer">{text({ en: "Ask about this service", ur: "اس سروس کے بارے میں پوچھیں" }, lang)} <ArrowUpRight size={16} /></a></div></div></section>
    <section className="section soft-section"><div className="container"><SectionHeading eyebrow={{ en: "Common problems", ur: "عام مسائل" }} title={{ en: "When should you call?", ur: "کب رابطہ کرنا چاہیے؟" }} /><div className="sign-grid">{content.signs.map((sign, i) => <div className="sign-card" key={sign.en}><span>0{i + 1}</span><p>{text(sign, lang)}</p></div>)}</div></div></section>
    <section className="section"><div className="container"><SectionHeading eyebrow={{ en: "A simple process", ur: "آسان طریقۂ کار" }} title={{ en: "From first message to service visit", ur: "پہلے پیغام سے سروس وزٹ تک" }} /><div className="process-grid">{content.steps.map((step, i) => <article className="process-step" key={step.en}><span>{i + 1}</span><h3>{text(step, lang)}</h3></article>)}</div></div></section>
    <section className="section faq-section"><div className="container faq-layout"><SectionHeading eyebrow={{ en: "Good to know", ur: "جاننا مفید ہے" }} title={{ en: "Frequently asked questions", ur: "اکثر پوچھے گئے سوالات" }} description={{ en: "Not sure what your appliance needs? Send a description or photo and ask us.", ur: "آلے کی ضرورت سمجھ نہیں آ رہی؟ تفصیل یا تصویر بھیج کر ہم سے پوچھیں۔" }} /><FaqList items={content.faq} /></div></section>
    <CtaBand title={{ en: "Need help with this service?", ur: "اس سروس میں مدد چاہیے؟" }} />
  </>;
}

const acDetail: DetailContent = {
  eyebrow: { en: "Cooling & comfort", ur: "کولنگ اور آرام" },
  title: { en: "AC Repair & Installation", ur: "اے سی مرمت اور تنصیب" },
  summary: { en: "From split and inverter AC fitting to fault diagnosis and routine servicing, get practical help for your home cooling system in Rawalpindi.", ur: "اسپلٹ اور انورٹر اے سی کی فٹنگ سے خرابی کی تشخیص اور سروس تک، راولپنڈی میں گھر کے کولنگ سسٹم کے لیے عملی مدد حاصل کریں۔" },
  image: "photo-1621905251918-48416bd8575a",
  services: [
    { en: "Split and inverter AC installation, shifting and removal", ur: "اسپلٹ اور انورٹر اے سی کی تنصیب، منتقلی اور اتارنا" },
    { en: "Cooling checks, general service and seasonal maintenance", ur: "کولنگ کی جانچ، عمومی سروس اور موسمی دیکھ بھال" },
    { en: "Refrigerant leak inspection and gas charging when appropriate", ur: "ضرورت کے مطابق گیس لیک کی جانچ اور گیس چارج کرنا" },
    { en: "PCB, compressor, fan and electrical fault diagnosis", ur: "پی سی بی، کمپریسر، پنکھے اور برقی خرابی کی تشخیص" }
  ],
  signs: [
    { en: "The room takes much longer to cool than it used to.", ur: "کمرہ پہلے کی نسبت ٹھنڈا ہونے میں زیادہ وقت لیتا ہے۔" },
    { en: "Water drips indoors, or the unit has a new noise or smell.", ur: "اندر پانی ٹپکتا ہے یا یونٹ سے نئی آواز یا بو آتی ہے۔" },
    { en: "The AC starts and stops unexpectedly or will not turn on.", ur: "اے سی خود بخود بند یا شروع ہوتا ہے یا چلتا نہیں۔" }
  ],
  steps: [
    { en: "Describe the AC and issue", ur: "اے سی اور مسئلے کی تفصیل دیں" },
    { en: "We discuss checks, availability and an estimate", ur: "ہم جانچ، دستیابی اور تخمینے پر بات کریں گے" },
    { en: "Confirm a visit that suits you", ur: "اپنی سہولت کے مطابق وزٹ کی تصدیق کریں" },
    { en: "Review the work and next care steps", ur: "کام اور آئندہ دیکھ بھال کے مراحل دیکھیں" }
  ],
  faq: [
    { question: { en: "Does low cooling always mean the AC needs gas?", ur: "کیا کم کولنگ کا مطلب ہمیشہ گیس کم ہونا ہے؟" }, answer: { en: "Not necessarily. A dirty filter, airflow restriction, sensor fault or other issue can also affect cooling. Diagnosis helps identify the cause before charging gas.", ur: "ضروری نہیں۔ گندا فلٹر، ہوا کی رکاوٹ، سینسر یا دوسری خرابی بھی کولنگ متاثر کر سکتی ہے۔ گیس بھرنے سے پہلے وجہ کی جانچ ضروری ہے۔" } },
    { question: { en: "Can you install or shift a split AC?", ur: "کیا اسپلٹ اے سی نصب یا منتقل کیا جا سکتا ہے؟" }, answer: { en: "Yes, ask about new installation, shifting or re-installation and share the AC type and location.", ur: "جی، نئی تنصیب، منتقلی یا دوبارہ فٹنگ کے لیے اے سی کی قسم اور جگہ کی تفصیل بھیجیں۔" } },
    { question: { en: "How often should I service my AC?", ur: "اے سی کی سروس کتنی بار کرانی چاہیے؟" }, answer: { en: "Usage, dust and the unit's condition all matter. Ask for a maintenance recommendation based on your setup.", ur: "استعمال، گرد اور یونٹ کی حالت اہم ہیں۔ اپنے اے سی کے مطابق دیکھ بھال کا مشورہ حاصل کریں۔" } }
  ]
};

const fridgeDetail: DetailContent = {
  eyebrow: { en: "Keep things cool", ur: "چیزوں کو ٹھنڈا رکھیں" },
  title: { en: "Refrigerator Repair", ur: "فریج کی مرمت" },
  summary: { en: "Troubleshooting for refrigerators with weak cooling, compressor or thermostat problems, unusual sounds, door-seal issues and control faults.", ur: "کم ٹھنڈک، کمپریسر یا تھرموسٹیٹ، غیر معمولی آواز، دروازے کی ربڑ اور کنٹرول کی خرابی والے فریج کی جانچ اور مرمت۔" },
  image: "photo-1584568694244-14fbdf83bd30",
  services: [
    { en: "Cooling and temperature-control checks", ur: "کولنگ اور درجہ حرارت کنٹرول کی جانچ" },
    { en: "Compressor, thermostat, fan and PCB diagnosis", ur: "کمپریسر، تھرموسٹیٹ، پنکھے اور پی سی بی کی جانچ" },
    { en: "Door gasket and seal inspection", ur: "دروازے کی ربڑ اور سیل کی جانچ" },
    { en: "Leak repair and suitable refrigerator gas charging", ur: "لیک کی مرمت اور موزوں فریج گیس چارج کرنا" }
  ],
  signs: [
    { en: "Food is not staying cold or the freezer is not freezing properly.", ur: "کھانا ٹھنڈا نہیں رہتا یا فریزر ٹھیک سے نہیں جماتا۔" },
    { en: "The motor runs constantly, clicks repeatedly or makes a new sound.", ur: "موٹر مسلسل چلتی ہے، بار بار کلک کرتی ہے یا نئی آواز آتی ہے۔" },
    { en: "There is water around the fridge or the door does not seal.", ur: "فریج کے پاس پانی جمع ہوتا ہے یا دروازہ اچھی طرح بند نہیں ہوتا۔" }
  ],
  steps: [
    { en: "Share the fridge type and symptoms", ur: "فریج کی قسم اور علامات بتائیں" },
    { en: "Arrange inspection and discuss the likely cause", ur: "جانچ کا وقت طے کریں اور ممکنہ وجہ پر بات کریں" },
    { en: "Confirm the repair and any parts or charges", ur: "مرمت، پرزوں اور اخراجات کی تصدیق کریں" },
    { en: "Check operation and get practical care advice", ur: "کام کی جانچ کریں اور دیکھ بھال کا مشورہ لیں" }
  ],
  faq: [
    { question: { en: "Should I switch off a fridge that is not cooling?", ur: "ٹھنڈا نہ کرنے والا فریج بند کر دینا چاہیے؟" }, answer: { en: "Move perishable food to a safe alternative. If there is a burning smell, smoke or unusual electrical noise, switch off power if safe and contact a technician.", ur: "جلد خراب ہونے والی اشیا کسی محفوظ جگہ رکھیں۔ جلنے کی بو، دھواں یا برقی آواز ہو تو محفوظ طریقے سے بجلی بند کر کے ٹیکنیشن سے رابطہ کریں۔" } },
    { question: { en: "Does every cooling issue need gas refilling?", ur: "کیا ہر کولنگ مسئلے میں گیس بھرنا ضروری ہے؟" }, answer: { en: "No. A fault should be diagnosed first; gas should only be considered after checking for leaks and other causes.", ur: "نہیں۔ پہلے خرابی معلوم کریں؛ لیک اور دوسری وجوہات کی جانچ کے بعد ہی گیس پر غور ہونا چاہیے۔" } },
    { question: { en: "Do you work on different fridge styles?", ur: "کیا آپ مختلف اقسام کے فریج دیکھتے ہیں؟" }, answer: { en: "Tell us whether it is a single-door, double-door or side-by-side unit so we can discuss the right visit.", ur: "بتائیں فریج سنگل ڈور، ڈبل ڈور یا سائیڈ بائی سائیڈ ہے تاکہ مناسب وزٹ پر بات ہو سکے۔" } }
  ]
};

const applianceDetail: DetailContent = {
  eyebrow: { en: "Everyday appliances", ur: "روزمرہ گھریلو آلات" },
  title: { en: "Home Appliance Repair", ur: "گھریلو آلات کی مرمت" },
  summary: { en: "Repair and service enquiries for washing machines, geysers, cooking ranges, microwave ovens and water dispensers around Rawalpindi.", ur: "راولپنڈی میں واشنگ مشین، گیزر، کُکنگ رینج، مائیکروویو اوون اور واٹر ڈسپنسر کی مرمت اور سروس۔" },
  image: "photo-1626806787461-102c1bfaaea1",
  services: [
    { en: "Automatic washing machine repair and preventive service", ur: "آٹومیٹک واشنگ مشین کی مرمت اور احتیاطی سروس" },
    { en: "Gas, electric and instant geyser repair or installation", ur: "گیس، الیکٹرک اور انسٹنٹ گیزر کی مرمت یا تنصیب" },
    { en: "Cooking range burners, ignition, thermostat and valves", ur: "کُکنگ رینج برنر، اگنیشن، تھرموسٹیٹ اور والوز" },
    { en: "Microwave and water-dispenser fault diagnosis", ur: "مائیکروویو اور واٹر ڈسپنسر کی خرابی کی تشخیص" }
  ],
  signs: [
    { en: "A washing machine will not drain, spin or start its cycle.", ur: "واشنگ مشین پانی نہیں نکالتی، گھومتی نہیں یا سائیکل شروع نہیں کرتی۔" },
    { en: "A geyser does not heat consistently or shows a leak.", ur: "گیزر یکساں گرم نہیں کرتا یا پانی کا رساؤ دکھائی دیتا ہے۔" },
    { en: "An oven, range or dispenser has a heating, cooling or control fault.", ur: "اوون، رینج یا ڈسپنسر میں حرارت، کولنگ یا کنٹرول کی خرابی ہے۔" }
  ],
  steps: [
    { en: "Name the appliance and describe the fault", ur: "آلے کا نام اور خرابی بتائیں" },
    { en: "Share its make, model and location if available", ur: "ممکن ہو تو کمپنی، ماڈل اور جگہ بتائیں" },
    { en: "Confirm the inspection and estimated charges", ur: "جانچ اور متوقع اخراجات کی تصدیق کریں" },
    { en: "Proceed after discussing the repair options", ur: "مرمت کے حل پر بات کے بعد کام آگے بڑھائیں" }
  ],
  faq: [
    { question: { en: "What should I share when booking an appliance repair?", ur: "آلے کی مرمت بک کرتے وقت کیا بتاؤں؟" }, answer: { en: "Share the appliance type, brand/model if known, what it is doing and your neighbourhood. A short video can help explain some faults.", ur: "آلے کی قسم، معلوم ہو تو برانڈ/ماڈل، خرابی اور اپنا علاقہ بتائیں۔ مختصر ویڈیو مسئلہ سمجھانے میں مدد دے سکتی ہے۔" } },
    { question: { en: "Can you repair a washing machine at home?", ur: "کیا واشنگ مشین گھر پر ٹھیک ہو سکتی ہے؟" }, answer: { en: "Many issues can be inspected at home. The required work and parts determine how the repair is completed.", ur: "کئی مسائل کی جانچ گھر پر ہو سکتی ہے۔ مرمت کا طریقہ درکار کام اور پرزوں کے مطابق طے ہوتا ہے۔" } },
    { question: { en: "What if the appliance is under warranty?", ur: "اگر آلہ وارنٹی میں ہو تو؟" }, answer: { en: "Check the manufacturer's warranty terms before arranging independent work, as unauthorised repairs may affect coverage.", ur: "غیر مجاز مرمت وارنٹی کو متاثر کر سکتی ہے، اس لیے آزادانہ کام سے پہلے کمپنی کی وارنٹی کی شرائط دیکھیں۔" } }
  ]
};

const pestDetail: DetailContent = {
  eyebrow: { en: "A more comfortable home", ur: "زیادہ آرام دہ گھر" },
  title: { en: "Pest Control Services", ur: "پیسٹ کنٹرول سروسز" },
  summary: { en: "Discuss targeted treatment for termites, cockroaches, bed bugs, mosquitoes and rodents, with clear preparation and after-care guidance.", ur: "دیمک، لال بیگ، کھٹمل، مچھر اور چوہوں کے لیے مخصوص ٹریٹمنٹ، واضح تیاری اور بعد از سروس ہدایات کے ساتھ۔" },
  image: "photo-1584820927498-cfe5211fd8bf",
  services: [
    { en: "Termite inspection and treatment options", ur: "دیمک کی جانچ اور ٹریٹمنٹ کے حل" },
    { en: "Cockroach, bed-bug and mosquito control enquiries", ur: "لال بیگ، کھٹمل اور مچھر کنٹرول کی سہولت" },
    { en: "Rodent-control options based on the affected area", ur: "متاثرہ حصے کے مطابق چوہوں کے کنٹرول کے حل" },
    { en: "Fumigation enquiries with preparation and re-entry instructions", ur: "فومیگیشن، تیاری اور دوبارہ داخلے کی ہدایات" }
  ],
  signs: [
    { en: "You notice repeated pest activity or droppings in a room.", ur: "کمرے میں بار بار کیڑے یا ان کی بیٹ دکھائی دے۔" },
    { en: "Wood, stored food or soft furnishings show signs of damage.", ur: "لکڑی، محفوظ خوراک یا فرنیچر پر نقصان کے آثار ہوں۔" },
    { en: "Home remedies have not resolved the recurring problem.", ur: "گھریلو تدابیر کے باوجود مسئلہ بار بار واپس آئے۔" }
  ],
  steps: [
    { en: "Tell us the pest and affected area", ur: "کیڑے اور متاثرہ جگہ کی تفصیل دیں" },
    { en: "Discuss the site visit and suitable treatment", ur: "جگہ کے معائنے اور مناسب ٹریٹمنٹ پر بات کریں" },
    { en: "Prepare the home as instructed before treatment", ur: "ٹریٹمنٹ سے پہلے ہدایات کے مطابق گھر تیار کریں" },
    { en: "Follow product-label and re-entry guidance", ur: "پروڈکٹ لیبل اور دوبارہ داخلے کی ہدایات پر عمل کریں" }
  ],
  faq: [
    { question: { en: "Is pest treatment safe for children and pets?", ur: "کیا پیسٹ ٹریٹمنٹ بچوں اور پالتو جانوروں کے لیے محفوظ ہے؟" }, answer: { en: "Safety depends on the product and application. Tell us about children, pets and sensitivities before booking. Keep them away during treatment and until the product label and technician's specific re-entry instructions say it is safe.", ur: "حفاظت استعمال ہونے والی دوا اور طریقے پر منحصر ہے۔ بکنگ سے پہلے بچوں، پالتو جانوروں اور حساسیت کی اطلاع دیں۔ ٹریٹمنٹ کے دوران اور لیبل و ٹیکنیشن کی ہدایات کے مطابق محفوظ وقت تک انہیں دور رکھیں۔" } },
    { question: { en: "Do I need to prepare my home?", ur: "کیا گھر کو پہلے سے تیار کرنا ہوگا؟" }, answer: { en: "Preparation varies by pest and treatment. You will be told what to move, cover or clean before the visit.", ur: "تیاری کی ضرورت کیڑوں اور ٹریٹمنٹ کے مطابق مختلف ہوتی ہے۔ وزٹ سے پہلے بتایا جائے گا کہ کیا ہٹانا، ڈھانپنا یا صاف کرنا ہے۔" } },
    { question: { en: "Will one visit always remove every pest?", ur: "کیا ایک وزٹ میں ہر کیڑا ختم ہو جاتا ہے؟" }, answer: { en: "Results depend on the pest, source and extent of activity. We discuss follow-up and prevention based on the inspection.", ur: "نتائج کیڑوں، ان کے منبع اور پھیلاؤ پر منحصر ہیں۔ معائنے کے بعد فالو اپ اور بچاؤ پر بات کی جاتی ہے۔" } }
  ]
};

export function AcServicePage() { return <DetailPage content={acDetail} />; }
export function RefrigeratorServicePage() { return <DetailPage content={fridgeDetail} />; }
export function ApplianceServicePage() { return <DetailPage content={applianceDetail} />; }
export function PestControlServicePage() { return <DetailPage content={pestDetail} />; }

export function BrandsPage() {
  const { lang } = useLanguage();
  const brands: { name: string; caption: Bilingual; cls: string }[] = [
    { name: "Apple", cls: "apple", caption: { en: "Selected home and personal devices", ur: "منتخب گھریلو اور ذاتی آلات" } },
    { name: "SAMSUNG", cls: "samsung", caption: { en: "Refrigerators, washers and more", ur: "فریج، واشنگ مشین اور دیگر آلات" } },
    { name: "Xiaomi", cls: "xiaomi", caption: { en: "Appliances and smart-home devices", ur: "گھریلو اور اسمارٹ ہوم آلات" } },
    { name: "Infinix", cls: "infinix", caption: { en: "Selected personal technology", ur: "منتخب ذاتی ٹیکنالوجی" } },
    { name: "TECNO", cls: "tecno", caption: { en: "Selected personal technology", ur: "منتخب ذاتی ٹیکنالوجی" } },
    { name: "Other brands", cls: "other", caption: { en: "Ask about your appliance make and model", ur: "اپنے آلے کی کمپنی اور ماڈل کے بارے میں پوچھیں" } }
  ];
  return <>
    <PageIntro eyebrow={{ en: "Brands we service", ur: "سروس کیے جانے والے برانڈز" }} title={{ en: "Care for the names you know.", ur: "مانوس برانڈز کے آلات کی دیکھ بھال۔" }} description={{ en: "We take enquiries for a range of household appliances and selected devices. Availability depends on appliance type, model and fault.", ur: "مختلف گھریلو آلات اور منتخب ڈیوائسز کے لیے رابطہ کریں۔ دستیابی آلے، ماڈل اور خرابی پر منحصر ہے۔" }} />
    <section className="section"><div className="container"><SectionHeading eyebrow={{ en: "Popular brands", ur: "معروف برانڈز" }} title={{ en: "Ask us about your model", ur: "اپنے ماڈل کے بارے میں پوچھیں" }} description={{ en: "Brand names are shown for identification. Service availability is confirmed individually; brand marks belong to their respective owners.", ur: "برانڈ نام شناخت کے لیے دکھائے گئے ہیں۔ سروس کی دستیابی الگ سے معلوم کریں؛ برانڈ کے نشان ان کے متعلقہ مالکان کی ملکیت ہیں۔" }} /><div className="brand-grid">{brands.map((brand) => <article className="brand-card" key={brand.name}><span className={`brand-wordmark ${brand.cls}`}>{brand.name}</span><p>{text(brand.caption, lang)}</p><span className="brand-status"><Check size={14} /> {text({ en: "Enquire for availability", ur: "دستیابی معلوم کریں" }, lang)}</span></article>)}</div></div></section>
    <section className="brand-info-band"><div className="container"><h2>{text({ en: "Not sure if we cover your appliance?", ur: "یقین نہیں کہ آپ کا آلہ سروس میں شامل ہے؟" }, lang)}</h2><p>{text({ en: "Send the make, model and a quick description. We'll let you know what can be arranged.", ur: "کمپنی، ماڈل اور مسئلے کی مختصر تفصیل بھیجیں۔ ہم دستیاب سروس سے آگاہ کریں گے۔" }, lang)}</p><a className="button button-accent" href={contact.whatsapp} target="_blank" rel="noreferrer">{text({ en: "Ask on WhatsApp", ur: "واٹس ایپ پر پوچھیں" }, lang)} <ArrowUpRight size={16} /></a></div></section>
    <CtaBand />
  </>;
}

const galleryImages: { id: string; title: Bilingual; type: "Cooling" | "Appliances" | "Cleaning" | "Pest control" }[] = [
  { id: "photo-1621905251918-48416bd8575a", title: { en: "AC installation", ur: "اے سی کی تنصیب" }, type: "Cooling" },
  { id: "photo-1584568694244-14fbdf83bd30", title: { en: "Refrigerator care", ur: "فریج کی دیکھ بھال" }, type: "Appliances" },
  { id: "photo-1626806787461-102c1bfaaea1", title: { en: "Washing machine service", ur: "واشنگ مشین کی سروس" }, type: "Appliances" },
  { id: "photo-1581578731548-c64695cc6952", title: { en: "Home cleaning", ur: "گھر کی صفائی" }, type: "Cleaning" },
  { id: "photo-1555041469-a586c61ea9bc", title: { en: "Upholstery care", ur: "فرنیچر کی صفائی" }, type: "Cleaning" },
  { id: "photo-1584820927498-cfe5211fd8bf", title: { en: "Pest prevention", ur: "کیڑوں سے بچاؤ" }, type: "Pest control" },
  { id: "photo-1556911220-e15b29be8c8f", title: { en: "Kitchen appliance help", ur: "کچن کے آلات کی مدد" }, type: "Appliances" },
  { id: "photo-1600210492486-724fe5c67fb0", title: { en: "Carpet cleaning", ur: "قالین کی صفائی" }, type: "Cleaning" }
];

export function GalleryPage() {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState("All");
  const filters = [
    { value: "All", label: { en: "All work", ur: "تمام" } },
    { value: "Cooling", label: { en: "Cooling", ur: "کولنگ" } },
    { value: "Appliances", label: { en: "Appliances", ur: "آلات" } },
    { value: "Cleaning", label: { en: "Cleaning", ur: "صفائی" } },
    { value: "Pest control", label: { en: "Pest control", ur: "پیسٹ کنٹرول" } }
  ];
  const shown = useMemo(() => filter === "All" ? galleryImages : galleryImages.filter((image) => image.type === filter), [filter]);
  return <>
    <PageIntro eyebrow={{ en: "Gallery", ur: "تصویری جھلکیاں" }} title={{ en: "A closer look at home care.", ur: "گھریلو دیکھ بھال کی ایک جھلک۔" }} description={{ en: "Browse the kinds of repair and care work we can discuss for your home. These illustrative stock images are not claimed as Khan Company job-site photos.", ur: "گھر کے لیے مرمت اور دیکھ بھال کی ممکنہ سروسز دیکھیں۔ یہ اسٹاک تصاویر ہیں، خان کمپنی کے کام کی اصل تصاویر ہونے کا دعویٰ نہیں۔" }} image="photo-1581578731548-c64695cc6952" />
    <section className="section"><div className="container"><div className="gallery-toolbar"><SectionHeading eyebrow={{ en: "Service moments", ur: "سروس کی اقسام" }} title={{ en: "Explore the work", ur: "کام کی اقسام دیکھیں" }} /><div className="filter-pills" role="group" aria-label={text({ en: "Filter gallery", ur: "تصاویر فلٹر کریں" }, lang)}>{filters.map((item) => <button key={item.value} className={filter === item.value ? "selected" : ""} onClick={() => setFilter(item.value)}>{text(item.label, lang)}</button>)}</div></div><div className="gallery-grid">{shown.map((item, i) => <figure className={`gallery-tile gallery-tile-${i % 4}`} key={item.id}><img src={imageUrl(item.id, 900)} alt={text(item.title, lang)} loading="lazy" /><figcaption><span>{text(item.title, lang)}</span><ArrowUpRight size={17} /></figcaption></figure>)}</div></div></section>
    <CtaBand />
  </>;
}

export function PricingPage() {
  const { lang } = useLanguage();
  const packages = [
    { title: { en: "Quick check", ur: "ابتدائی جانچ" }, tag: { en: "For a first look", ur: "ابتدائی معائنے کے لیے" }, points: [{ en: "Share your appliance and symptoms", ur: "آلے اور علامات کی تفصیل دیں" }, { en: "Ask about visit availability", ur: "وزٹ کی دستیابی معلوم کریں" }, { en: "Understand likely next steps", ur: "ممکنہ اگلے مراحل جانیں" }] },
    { title: { en: "Repair visit", ur: "مرمت کا وزٹ" }, tag: { en: "Most requested", ur: "زیادہ طلب کی جانے والی" }, points: [{ en: "Discuss the fault and inspection", ur: "خرابی اور معائنے پر بات کریں" }, { en: "Confirm parts and labour estimate", ur: "پرزوں اور محنت کا تخمینہ معلوم کریں" }, { en: "Proceed only after agreeing", ur: "اتفاق کے بعد ہی کام کروائیں" }] },
    { title: { en: "Home care plan", ur: "گھریلو دیکھ بھال پلان" }, tag: { en: "For planned upkeep", ur: "منصوبہ بند دیکھ بھال کے لیے" }, points: [{ en: "Ask about seasonal maintenance", ur: "موسمی دیکھ بھال کے بارے میں پوچھیں" }, { en: "Group eligible service requests", ur: "ممکنہ سروس درخواستیں اکٹھی کریں" }, { en: "Confirm availability and current rates", ur: "دستیابی اور موجودہ ریٹ کی تصدیق کریں" }] }
  ];
  return <>
    <PageIntro eyebrow={{ en: "Pricing & packages", ur: "قیمتیں اور پیکجز" }} title={{ en: "The right quote starts with the details.", ur: "درست قیمت کی شروعات مکمل تفصیل سے۔" }} description={{ en: "Repair needs vary by appliance, fault and parts. We don't advertise one-size-fits-all prices—message us for current rates and a clear estimate.", ur: "مرمت کے اخراجات آلے، خرابی اور پرزوں کے مطابق بدلتے ہیں۔ ہم ایک ہی قیمت سب پر لاگو نہیں کرتے—موجودہ ریٹ اور واضح تخمینے کے لیے پیغام بھیجیں۔" }} />
    <section className="section pricing-section"><div className="container"><div className="notice-box"><span className="notice-icon"><Check size={18} /></span><div><strong>{text({ en: "Please message us for current rates & booking", ur: "موجودہ ریٹ اور بکنگ کے لیے ہمیں پیغام بھیجیں" }, lang)}</strong><p>{text({ en: "A quote can be shared after we understand the appliance, location and work involved.", ur: "آلے، جگہ اور درکار کام کی تفصیل معلوم ہونے کے بعد قیمت بتائی جا سکتی ہے۔" }, lang)}</p></div><a href={contact.whatsapp} target="_blank" rel="noreferrer" className="button button-primary">{text({ en: "Get a quote", ur: "قیمت معلوم کریں" }, lang)} <ArrowUpRight size={15} /></a></div><div className="pricing-grid">{packages.map((item, i) => <article className={`price-card ${i === 1 ? "price-featured" : ""}`} key={item.title.en}><span className="price-tag">{text(item.tag, lang)}</span><h2>{text(item.title, lang)}</h2><p className="price-amount">{text({ en: "Call for quote", ur: "قیمت کے لیے رابطہ کریں" }, lang)}</p><span className="price-rule" /><ul>{item.points.map((point) => <li key={point.en}><Check size={15} />{text(point, lang)}</li>)}</ul><a href={contact.whatsapp} target="_blank" rel="noreferrer" className={`button ${i === 1 ? "button-primary" : "button-outline"}`}>{text({ en: "Ask on WhatsApp", ur: "واٹس ایپ پر پوچھیں" }, lang)} <ArrowUpRight size={15} /></a></article>)}</div><p className="pricing-disclaimer">{text({ en: "Inspection fees, parts, warranty and service availability are confirmed before work is approved. No package price is implied.", ur: "معائنے کی فیس، پرزے، وارنٹی اور دستیابی کی تصدیق کام کی منظوری سے پہلے کی جائے گی۔ پیکج کی کوئی مقررہ قیمت فرض نہ کریں۔" }, lang)}</p></div></section>
    <CtaBand />
  </>;
}

const articles: { category: Bilingual; time: Bilingual; title: Bilingual; excerpt: Bilingual; image: string; body: Bilingual[] }[] = [
  { category: { en: "Cooling", ur: "کولنگ" }, time: { en: "4 min read", ur: "۴ منٹ مطالعہ" }, title: { en: "How to keep your AC working efficiently", ur: "اے سی کو مؤثر طریقے سے کیسے چلائیں" }, excerpt: { en: "A few everyday habits can support better airflow and help you notice problems early.", ur: "روزمرہ کی چند عادتیں ہوا کے بہتر بہاؤ اور خرابی کی بروقت شناخت میں مدد دیتی ہیں۔" }, image: "photo-1621905251918-48416bd8575a", body: [{ en: "Keep the return-air filter clean according to the manufacturer's guidance. A blocked filter can reduce airflow and make the unit work harder.", ur: "مینوفیکچرر کی ہدایات کے مطابق فلٹر صاف رکھیں۔ بند فلٹر ہوا کا بہاؤ کم اور یونٹ پر بوجھ بڑھا سکتا ہے۔" }, { en: "Keep the outdoor unit's surrounding area clear, and avoid setting the thermostat far colder than you need. If cooling changes suddenly, arrange a check instead of assuming it only needs gas.", ur: "بیرونی یونٹ کے اطراف جگہ صاف رکھیں اور تھرموسٹیٹ ضرورت سے بہت کم پر نہ رکھیں۔ کولنگ اچانک بدلے تو صرف گیس کم ہونے کا اندازہ لگانے کے بجائے جانچ کروائیں۔" }] },
  { category: { en: "Refrigerator", ur: "ریفریجریٹر" }, time: { en: "3 min read", ur: "۳ منٹ مطالعہ" }, title: { en: "Signs your refrigerator may need attention", ur: "فریج کو توجہ درکار ہونے کی علامات" }, excerpt: { en: "Temperature changes, water pooling and new sounds are worth checking before they get worse.", ur: "درجہ حرارت میں تبدیلی، پانی جمع ہونا اور نئی آوازیں بڑھنے سے پہلے جانچنے کے قابل ہیں۔" }, image: "photo-1584568694244-14fbdf83bd30", body: [{ en: "Notice whether food remains properly chilled, whether the door seal closes evenly and whether the motor behaves differently than usual.", ur: "دیکھیں کہ کھانا مناسب ٹھنڈا رہتا ہے، دروازے کی ربڑ یکساں بند ہوتی ہے اور موٹر معمول سے مختلف تو نہیں چلتی۔" }, { en: "Clean only what the manual allows and leave ventilation space around the unit. If there is smoke or a burning smell, disconnect power if safe and seek professional help.", ur: "صرف وہ صفائی کریں جس کی ہدایت کتابچے میں ہو اور یونٹ کے گرد ہوا کی جگہ رکھیں۔ دھواں یا جلنے کی بو آئے تو محفوظ طریقے سے بجلی منقطع کر کے ماہر سے مدد لیں۔" }] },
  { category: { en: "Pest control", ur: "پیسٹ کنٹرول" }, time: { en: "4 min read", ur: "۴ منٹ مطالعہ" }, title: { en: "When should you call a pest-control professional?", ur: "پیسٹ کنٹرول ماہر سے کب رابطہ کریں؟" }, excerpt: { en: "Repeated sightings and signs of damage can point to a problem that needs a planned response.", ur: "بار بار کیڑے دکھائی دینا اور نقصان کے آثار ایسے مسئلے کی نشاندہی کر سکتے ہیں جس کے لیے باقاعدہ حل درکار ہو۔" }, image: "photo-1584820927498-cfe5211fd8bf", body: [{ en: "Note where and when you see activity and keep food stored securely. Recurring activity in more than one place may need an inspection to understand the source.", ur: "کیڑے کہاں اور کب دکھائی دیتے ہیں نوٹ کریں اور خوراک محفوظ رکھیں۔ کئی جگہ بار بار سرگرمی ہو تو منبع سمجھنے کے لیے معائنہ درکار ہو سکتا ہے۔" }, { en: "Before treatment, share details about children, pets and sensitivities. Follow product-label directions and the technician's exact preparation and re-entry instructions.", ur: "ٹریٹمنٹ سے پہلے بچوں، پالتو جانوروں اور حساسیت کی اطلاع دیں۔ دوا کے لیبل اور ٹیکنیشن کی تیاری و دوبارہ داخلے کی ہدایات پر عمل کریں۔" }] }
];

export function BlogPage() {
  const { lang } = useLanguage();
  const [active, setActive] = useState<number | null>(null);
  return <>
    <PageIntro eyebrow={{ en: "Home-care notes", ur: "گھر کی دیکھ بھال کے مشورے" }} title={{ en: "Small tips for a smoother-running home.", ur: "گھر کو بہتر چلانے کے لیے چند مفید مشورے۔" }} description={{ en: "Straightforward maintenance notes for your AC, refrigerator and home environment.", ur: "اے سی، فریج اور گھر کے ماحول کی سادہ دیکھ بھال کے مشورے۔" }} />
    <section className="section"><div className="container"><SectionHeading eyebrow={{ en: "From the service desk", ur: "سروس ڈیسک سے" }} title={{ en: "Useful things to know", ur: "جاننے کی مفید باتیں" }} /><div className="blog-grid">{articles.map((article, index) => <article className="blog-card" key={article.title.en}><img src={imageUrl(article.image, 800)} alt={text(article.title, lang)} loading="lazy" /><div className="blog-card-content"><div className="blog-meta"><span>{text(article.category, lang)}</span><small>{text(article.time, lang)}</small></div><h2>{text(article.title, lang)}</h2><p>{text(article.excerpt, lang)}</p><button className="text-link" onClick={() => setActive(index)}>{text({ en: "Read article", ur: "مضمون پڑھیں" }, lang)} <ArrowUpRight size={15} /></button></div></article>)}</div></div></section>
    {active !== null && <div className="modal-backdrop" role="presentation" onClick={() => setActive(null)}><article className="article-modal" role="dialog" aria-modal="true" aria-labelledby="article-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setActive(null)} aria-label={text({ en: "Close article", ur: "مضمون بند کریں" }, lang)}>×</button><span className="eyebrow">{text(articles[active].category, lang)}</span><h2 id="article-title">{text(articles[active].title, lang)}</h2>{articles[active].body.map((paragraph) => <p key={paragraph.en}>{text(paragraph, lang)}</p>)}</article></div>}
    <CtaBand title={{ en: "Need advice for your home?", ur: "گھر کے لیے مشورہ چاہیے؟" }} />
  </>;
}

function ContactForm() {
  const { lang } = useLanguage();
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      lang === "ur" ? "خان کمپنی کے لیے سروس درخواست" : "Service request for Khan Company",
      `${lang === "ur" ? "نام" : "Name"}: ${data.get("name")}`,
      `${lang === "ur" ? "فون" : "Phone"}: ${data.get("phone")}`,
      `${lang === "ur" ? "سروس" : "Service"}: ${data.get("service")}`,
      `${lang === "ur" ? "پیغام" : "Message"}: ${data.get("message")}`
    ].join("\n");
    const destination = `${contact.whatsapp}?text=${encodeURIComponent(message)}`;
    const opened = window.open(destination, "_blank");
    if (!opened) {
      setFormError(text({ en: "Your browser blocked the WhatsApp tab. Please use the WhatsApp button or call us.", ur: "براؤزر نے واٹس ایپ ٹیب روک دیا۔ واٹس ایپ بٹن استعمال کریں یا ہمیں کال کریں۔" }, lang));
      return;
    }
    opened.opener = null;
    setFormError("");
    setSent(true);
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="form-heading"><span className="eyebrow">{text({ en: "Send a message", ur: "پیغام بھیجیں" }, lang)}</span><h2>{text({ en: "Tell us what you need.", ur: "اپنی ضرورت بتائیں۔" }, lang)}</h2><p>{text({ en: "The form opens WhatsApp with your details ready to send.", ur: "یہ فارم آپ کی تفصیل کے ساتھ واٹس ایپ کھولے گا۔" }, lang)}</p></div>
    <label>{text({ en: "Your name", ur: "آپ کا نام" }, lang)}<input name="name" autoComplete="name" required placeholder={text({ en: "e.g. Ali Khan", ur: "مثلاً علی خان" }, lang)} /></label>
    <label>{text({ en: "Phone number", ur: "فون نمبر" }, lang)}<input name="phone" type="tel" autoComplete="tel" required placeholder="+92 3XX XXXXXXX" /></label>
    <label>{text({ en: "Service needed", ur: "درکار سروس" }, lang)}<select name="service" required defaultValue=""><option value="" disabled>{text({ en: "Choose a service", ur: "سروس منتخب کریں" }, lang)}</option>{services.map((service) => <option key={service.title.en} value={text(service.title, lang)}>{text(service.title, lang)}</option>)}</select></label>
    <label>{text({ en: "How can we help?", ur: "ہم کیسے مدد کر سکتے ہیں؟" }, lang)}<textarea name="message" rows={4} required placeholder={text({ en: "Describe the appliance, issue and your area...", ur: "آلے، مسئلے اور اپنے علاقے کی تفصیل لکھیں..." }, lang)} /></label>
    {formError && <p className="form-error" role="alert">{formError}</p>}
    {sent && <p className="form-success" role="status"><Check size={16} />{text({ en: "WhatsApp opened. Please review and send your message.", ur: "واٹس ایپ کھل گیا ہے۔ پیغام دیکھ کر بھیج دیں۔" }, lang)}</p>}
    <button className="button button-primary form-submit" type="submit">{text({ en: "Continue to WhatsApp", ur: "واٹس ایپ پر جاری رکھیں" }, lang)} <ArrowUpRight size={16} /></button>
  </form>;
}

export function ContactPage() {
  const { lang } = useLanguage();
  return <>
    <PageIntro eyebrow={{ en: "We'd love to hear from you", ur: "ہم آپ سے رابطے کے منتظر ہیں" }} title={{ en: "COME SAY HELLO", ur: "ہم سے رابطہ کریں" }} description={{ en: "Need an AC check, appliance repair or home-service visit? Tell us what's going on and we'll help with the next step.", ur: "اے سی، آلے کی مرمت یا گھر کی سروس درکار ہے؟ مسئلہ بتائیں، ہم اگلے مرحلے میں مدد کریں گے۔" }} />
    <section className="section contact-section"><div className="container contact-layout"><ContactForm /><aside className="contact-sidebar"><div className="contact-card"><span className="eyebrow">{text({ en: "Get in touch", ur: "رابطہ کریں" }, lang)}</span><h2>{text({ en: "We're one message away.", ur: "ہم سے رابطہ کرنا آسان ہے۔" }, lang)}</h2><a className="contact-method" href={`tel:${contact.phoneLink}`}><span className="contact-method-icon"><Phone size={18} /></span><span><small>{text({ en: "Call or WhatsApp", ur: "کال یا واٹس ایپ" }, lang)}</small><strong>{contact.phone}</strong></span></a><a className="contact-method" href={`mailto:${contact.email}`}><span className="contact-method-icon">@</span><span><small>{text({ en: "Email", ur: "ای میل" }, lang)}</small><strong>{contact.email}</strong></span></a><div className="contact-method"><span className="contact-method-icon"><MapPin size={18} /></span><span><small>{text({ en: "Service area", ur: "سروس کا علاقہ" }, lang)}</small><strong>{text(contact.location, lang)}</strong></span></div><div className="contact-hours"><Clock3 size={17} /><div><strong>{text({ en: "Business hours", ur: "کاروباری اوقات" }, lang)}</strong><p>{text({ en: "Please call or message to confirm today's availability.", ur: "آج کی دستیابی جاننے کے لیے کال یا پیغام کریں۔" }, lang)}</p></div></div><p className="contact-rate-note">{text({ en: "Please message us for current rates & booking.", ur: "موجودہ ریٹ اور بکنگ کے لیے ہمیں پیغام بھیجیں۔" }, lang)}</p><a className="button button-accent full-button" href={contact.whatsapp} target="_blank" rel="noreferrer">{text({ en: "Message us on WhatsApp", ur: "واٹس ایپ پر پیغام بھیجیں" }, lang)} <ArrowUpRight size={16} /></a></div></aside></div></section>
    <section className="map-section"><div className="container map-heading"><div><span className="eyebrow">{text({ en: "Find us", ur: "ہمارا مقام" }, lang)}</span><h2>{text({ en: "Serving Rawalpindi homes", ur: "راولپنڈی کے گھروں کے لیے سروس" }, lang)}</h2></div><span><MapPin size={16} /> {text(contact.location, lang)}</span></div><div className="map-frame"><iframe title={text({ en: "Map of Rawalpindi, Pakistan", ur: "راولپنڈی، پاکستان کا نقشہ" }, lang)} src="https://maps.google.com/maps?q=Rawalpindi%2C%20Pakistan&t=&z=12&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></section>
  </>;
}

export type Language = "en" | "ur";
export type Bilingual = { en: string; ur: string };
export const text = (value: Bilingual, lang: Language) => value[lang];

export const contact = {
  phone: "+92-311-1677504",
  phoneLink: "+923111677504",
  whatsapp: "https://wa.me/923111677504",
  email: "aliaskk8@gmail.com",
  location: { en: "Rawalpindi, Pakistan", ur: "راولپنڈی، پاکستان" }
};

export const navItems: { href: string; label: Bilingual }[] = [
  { href: "/", label: { en: "Home", ur: "صفحۂ اول" } },
  { href: "/about", label: { en: "About", ur: "ہمارے بارے میں" } },
  { href: "/services", label: { en: "Services", ur: "خدمات" } },
  { href: "/brands", label: { en: "Brands", ur: "برانڈز" } },
  { href: "/gallery", label: { en: "Gallery", ur: "تصاویر" } },
  { href: "/pricing", label: { en: "Pricing", ur: "قیمتیں" } },
  { href: "/blog", label: { en: "Tips", ur: "مفید مشورے" } },
  { href: "/contact", label: { en: "Contact", ur: "رابطہ" } }
];

export type Service = {
  title: Bilingual;
  description: Bilingual;
  category: "Cooling" | "Appliances" | "Cleaning" | "Pest control";
  image: string;
  icon: string;
};

export const services: Service[] = [
  {
    title: { en: "AC Installation", ur: "اے سی کی تنصیب" },
    description: { en: "Split and inverter AC fitting, shifting and re-installation, with careful pipework and setup.", ur: "اسپلٹ اور انورٹر اے سی کی فٹنگ، جگہ کی تبدیلی اور دوبارہ تنصیب، احتیاط سے پائپنگ اور سیٹ اپ کے ساتھ۔" },
    category: "Cooling", image: "photo-1621905251918-48416bd8575a", icon: "❄"
  },
  {
    title: { en: "AC Repair & Service", ur: "اے سی مرمت اور سروس" },
    description: { en: "Diagnosis and repair for weak cooling, unusual noise, electrical faults and routine maintenance.", ur: "کم ٹھنڈک، غیر معمولی آواز، برقی خرابی اور باقاعدہ دیکھ بھال کی جانچ اور مرمت۔" },
    category: "Cooling", image: "photo-1621905251918-48416bd8575a", icon: "🛠"
  },
  {
    title: { en: "AC Gas Refilling", ur: "اے سی گیس ری فلنگ" },
    description: { en: "Leak inspection and repair followed by the correct refrigerant charge for your unit.", ur: "گیس چارج کرنے سے پہلے لیک کی جانچ اور مرمت، پھر آپ کے یونٹ کے مطابق درست گیس۔" },
    category: "Cooling", image: "photo-1621905251918-48416bd8575a", icon: "◉"
  },
  {
    title: { en: "Automatic Washing Machine Repair", ur: "آٹومیٹک واشنگ مشین کی مرمت" },
    description: { en: "Help with drum, motor, pump, PCB, drainage and door-lock faults in front- and top-load models.", ur: "فرنٹ اور ٹاپ لوڈ مشینوں کے ڈرم، موٹر، پمپ، پی سی بی، نکاسی اور دروازے کے لاک کی خرابیوں کا حل۔" },
    category: "Appliances", image: "photo-1626806787461-102c1bfaaea1", icon: "◌"
  },
  {
    title: { en: "Automatic Washing Machine Service", ur: "آٹومیٹک واشنگ مشین کی سروس" },
    description: { en: "Drum and filter cleaning, descaling, gasket care and a practical machine health check.", ur: "ڈرم اور فلٹر کی صفائی، میل کچیل دور کرنا، ربڑ کی دیکھ بھال اور مشین کی بنیادی جانچ۔" },
    category: "Appliances", image: "photo-1626806787461-102c1bfaaea1", icon: "◌"
  },
  {
    title: { en: "Fridge & Refrigerator Repair", ur: "فریج اور ریفریجریٹر کی مرمت" },
    description: { en: "Cooling, compressor, thermostat, door seal and control-board troubleshooting.", ur: "ٹھنڈک، کمپریسر، تھرموسٹیٹ، دروازے کی ربڑ اور کنٹرول بورڈ کی خرابیوں کی جانچ۔" },
    category: "Appliances", image: "photo-1584568694244-14fbdf83bd30", icon: "▣"
  },
  {
    title: { en: "Fridge Gas Refilling", ur: "فریج گیس ری فلنگ" },
    description: { en: "Leak assessment and repair, with the appropriate refrigerant charging for your refrigerator.", ur: "فریج کے لیے موزوں گیس بھرنے سے پہلے لیک کی جانچ اور ضروری مرمت۔" },
    category: "Appliances", image: "photo-1584568694244-14fbdf83bd30", icon: "◉"
  },
  {
    title: { en: "Geyser Repair", ur: "گیزر کی مرمت" },
    description: { en: "Troubleshooting for gas, electric and instant geysers, including heating and leakage problems.", ur: "گیس، الیکٹرک اور انسٹنٹ گیزر کے ہیٹنگ، پانی کے رساؤ اور دیگر مسائل کی جانچ۔" },
    category: "Appliances", image: "photo-1621905252507-b35492cc74b4", icon: "♨"
  },
  {
    title: { en: "Geyser Installation", ur: "گیزر کی تنصیب" },
    description: { en: "Careful fitting and connection checks for gas, electric and instant water heaters.", ur: "گیس، الیکٹرک اور انسٹنٹ واٹر ہیٹر کی احتیاط سے فٹنگ اور کنکشن کی جانچ۔" },
    category: "Appliances", image: "photo-1621905252507-b35492cc74b4", icon: "♨"
  },
  {
    title: { en: "Cooking Range Repair", ur: "کُکنگ رینج کی مرمت" },
    description: { en: "Support for burner, ignition, oven thermostat, valve and knob issues.", ur: "برنر، اگنیشن، اوون تھرموسٹیٹ، والو اور نوب کے مسائل کا حل۔" },
    category: "Appliances", image: "photo-1556911220-e15b29be8c8f", icon: "⌂"
  },
  {
    title: { en: "Microwave Oven Repair", ur: "مائیکروویو اوون کی مرمت" },
    description: { en: "Diagnosis for heating, keypad, turntable, door and sparking problems.", ur: "گرم نہ کرنے، کی پیڈ، ٹرن ٹیبل، دروازے اور چنگاری کے مسائل کی جانچ۔" },
    category: "Appliances", image: "photo-1585659722983-3a675dabf23d", icon: "▤"
  },
  {
    title: { en: "Water Dispenser Repair", ur: "واٹر ڈسپنسر کی مرمت" },
    description: { en: "Repair for cooling or heating faults, leaks, taps, thermostat and compressor issues.", ur: "ٹھنڈک یا حرارت، لیک، نل، تھرموسٹیٹ اور کمپریسر کے مسائل کی مرمت۔" },
    category: "Appliances", image: "photo-1548839140-29a749e1cf4d", icon: "♧"
  },
  {
    title: { en: "Television Repair", ur: "ٹیلی ویژن کی مرمت" },
    description: { en: "Ask about display, power, sound and connection issues on supported television models.", ur: "موزوں ٹی وی ماڈلز میں اسکرین، پاور، آواز اور کنکشن کے مسائل کے بارے میں پوچھیں۔" },
    category: "Appliances", image: "photo-1593359677879-a4bb92f829d1", icon: "▣"
  },
  {
    title: { en: "Fan Repair", ur: "پنکھے کی مرمت" },
    description: { en: "Diagnosis for fan wobble, speed control, unusual noise and electrical faults.", ur: "پنکھے کے ہلنے، رفتار کنٹرول، غیر معمولی آواز اور برقی خرابی کی جانچ۔" },
    category: "Appliances", image: "photo-1507473885765-e6ed057f782c", icon: "✣"
  },
  {
    title: { en: "Sofa Cleaning", ur: "صوفے کی صفائی" },
    description: { en: "Fabric, velvet and leather upholstery refreshed with appropriate cleaning methods.", ur: "مناسب صفائی کے طریقوں سے کپڑے، ویلویٹ اور چمڑے کے صوفوں کی صفائی۔" },
    category: "Cleaning", image: "photo-1555041469-a586c61ea9bc", icon: "✦"
  },
  {
    title: { en: "Carpet Cleaning", ur: "قالین کی صفائی" },
    description: { en: "Rug and fitted-carpet cleaning to lift everyday dust and refresh your rooms.", ur: "روزمرہ کی گرد صاف کرنے اور کمرے تازہ کرنے کے لیے قالین اور رگز کی صفائی۔" },
    category: "Cleaning", image: "photo-1600210492486-724fe5c67fb0", icon: "✦"
  },
  {
    title: { en: "Deep Cleaning", ur: "ڈیپ کلیننگ" },
    description: { en: "Top-to-bottom cleaning for kitchens, bathrooms, floors, windows and fittings.", ur: "کچن، باتھ روم، فرش، کھڑکیوں اور فٹنگز کی مکمل صفائی۔" },
    category: "Cleaning", image: "photo-1581578731548-c64695cc6952", icon: "✦"
  },
  {
    title: { en: "House Cleaning", ur: "گھر کی صفائی" },
    description: { en: "Regular or one-time home cleaning planned around your rooms and requirements.", ur: "کمروں اور ضرورت کے مطابق ایک بار یا باقاعدہ گھر کی صفائی۔" },
    category: "Cleaning", image: "photo-1581578731548-c64695cc6952", icon: "✦"
  },
  {
    title: { en: "Pest Control", ur: "پیسٹ کنٹرول" },
    description: { en: "Targeted treatment options for termites, cockroaches, bed bugs, mosquitoes and rodents.", ur: "دیمک، لال بیگ، کھٹمل، مچھر اور چوہوں کے لیے ضرورت کے مطابق ٹریٹمنٹ۔" },
    category: "Pest control", image: "photo-1584820927498-cfe5211fd8bf", icon: "⌕"
  }
];

export const faqs: { question: Bilingual; answer: Bilingual }[] = [
  { question: { en: "How do I book a visit?", ur: "سروس بک کیسے کرائیں؟" }, answer: { en: "Call or WhatsApp us with your area, appliance and a short description of the issue. We will confirm availability and the next steps.", ur: "اپنا علاقہ، مشین اور مسئلے کی مختصر تفصیل کال یا واٹس ایپ پر بھیجیں۔ ہم دستیابی اور اگلے مراحل کی تصدیق کریں گے۔" } },
  { question: { en: "Do you share the price before starting?", ur: "کام شروع کرنے سے پہلے قیمت بتائی جاتی ہے؟" }, answer: { en: "We discuss the visit and expected costs with you first. Final pricing depends on inspection, parts and the work required.", ur: "ہم پہلے وزٹ اور متوقع اخراجات پر بات کرتے ہیں۔ حتمی قیمت خرابی، درکار پرزوں اور کام کی نوعیت پر منحصر ہے۔" } },
  { question: { en: "Which areas do you serve?", ur: "آپ کن علاقوں میں سروس دیتے ہیں؟" }, answer: { en: "Khan Company is based in Rawalpindi. Contact us with your neighbourhood to check technician availability.", ur: "خان کمپنی راولپنڈی میں ہے۔ اپنے علاقے کی تفصیل بھیجیں تاکہ ٹیکنیشن کی دستیابی معلوم کی جا سکے۔" } }
];

export const imageUrl = (id: string, _width = 900) => `/images/${id}.jpg`;

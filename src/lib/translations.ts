/**
 * English / Marathi dictionary for customer-facing text.
 *
 * Rules followed here:
 * - Technical specifications, prices, warranty values and business claims are
 *   NEVER changed between languages — only the surrounding wording.
 * - Nothing is invented: every point comes from the business-supplied document.
 */

export type Lang = "en" | "mr";

export const LANGUAGES: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "mr", label: "मराठी" },
];

export const STRINGS = {
  // Brand + nav
  "brand.tagline": { en: "Solar Solutions", mr: "सोलर सोल्युशन्स" },
  "nav.home": { en: "Home", mr: "मुख्यपृष्ठ" },
  "nav.about": { en: "About", mr: "आमच्याविषयी" },
  "nav.services": { en: "Services", mr: "सेवा" },
  "nav.solarSolutions": { en: "Solar Solutions", mr: "सोलर सोल्युशन्स" },
  "nav.proposal": { en: "3KW Proposal", mr: "3KW प्रस्ताव" },
  "nav.whyUs": { en: "Why Choose Us", mr: "आम्हाला का निवडावे" },
  "nav.faq": { en: "FAQ", mr: "प्रश्नोत्तरे" },
  "nav.contact": { en: "Contact", mr: "संपर्क" },
  "nav.language": { en: "Language", mr: "भाषा" },
  "nav.openMenu": { en: "Open menu", mr: "मेनू उघडा" },
  "nav.closeMenu": { en: "Close menu", mr: "मेनू बंद करा" },
  "nav.skip": { en: "Skip to content", mr: "मजकुराकडे जा" },

  // CTAs
  "cta.call": { en: "Call Now", mr: "आता कॉल करा" },
  "cta.message": { en: "Message Us", mr: "आम्हाला मेसेज करा" },
  "cta.email": { en: "Email Us", mr: "आम्हाला ईमेल करा" },
  "cta.quote": { en: "Get Quotation", mr: "कोटेशन मिळवा" },
  "cta.callShort": { en: "Call", mr: "कॉल" },
  "cta.messageShort": { en: "Message", mr: "मेसेज" },
  "cta.quoteShort": { en: "Quote", mr: "कोटेशन" },

  // Home
  "home.eyebrow": { en: "Niphad · Nashik · Maharashtra", mr: "निफाड · नाशिक · महाराष्ट्र" },
  "home.h1": {
    en: "Solar systems installed with quality components and professional workmanship",
    mr: "दर्जेदार साहित्य आणि व्यावसायिक कारागिरीसह सोलर प्रणाली बसवली जाते",
  },
  "home.intro": {
    en: "Sun_Era Solar Solutions designs and installs on-grid and off-grid solar systems, solar street lights and house wiring for homes and businesses.",
    mr: "Sun_Era Solar Solutions घरे आणि व्यवसायांसाठी ऑन-ग्रिड व ऑफ-ग्रिड सोलर प्रणाली, सोलर स्ट्रीट लाईट आणि घरगुती वायरिंग यांचे डिझाईन व इन्स्टॉलेशन करते.",
  },
  "home.servicesEyebrow": { en: "What we do", mr: "आम्ही काय करतो" },
  "home.servicesTitle": { en: "Our services", mr: "आमच्या सेवा" },
  "home.servicesIntro": {
    en: "Four core services, delivered end to end.",
    mr: "चार प्रमुख सेवा, सुरुवातीपासून शेवटपर्यंत.",
  },
  "home.workEyebrow": { en: "Completed work", mr: "पूर्ण झालेले काम" },
  "home.workTitle": { en: "Recent installations", mr: "अलीकडील इन्स्टॉलेशन्स" },
  "home.workIntro": {
    en: "Photographs from solar systems commissioned by our team.",
    mr: "आमच्या टीमने कार्यान्वित केलेल्या सोलर प्रणालींची छायाचित्रे.",
  },
  "home.qualityEyebrow": { en: "Quality", mr: "दर्जा" },
  "home.qualityTitle": {
    en: "What goes into every system",
    mr: "प्रत्येक प्रणालीत काय समाविष्ट असते",
  },
  "home.ctaTitle": {
    en: "Planning a solar system? Talk to us.",
    mr: "सोलर प्रणालीचा विचार करत आहात? आमच्याशी बोला.",
  },
  "home.ctaBody": {
    en: "Call {phone} or send us a message and our team will get back to you.",
    mr: "{phone} वर कॉल करा किंवा आम्हाला मेसेज पाठवा, आमची टीम आपल्याशी संपर्क करेल.",
  },

  // Why choose us
  "why.eyebrow": { en: "Why choose us", mr: "आम्हाला का निवडावे" },
  "why.title": {
    en: "Built on quality components and clear information",
    mr: "दर्जेदार साहित्य आणि स्पष्ट माहितीवर आधारित",
  },
  "why.intro": {
    en: "Every point below is taken from the technical information Sun_Era Solar Solutions supplies with its systems. We do not publish claims we cannot support.",
    mr: "खालील प्रत्येक मुद्दा Sun_Era Solar Solutions आपल्या प्रणालीसोबत देत असलेल्या तांत्रिक माहितीवर आधारित आहे. आम्ही सिद्ध करू शकत नाही असे दावे प्रसिद्ध करत नाही.",
  },
  "why.trustTitle": { en: "What you can rely on", mr: "आपण कशावर विश्वास ठेवू शकता" },
  "why.workTitle": { en: "Previous work", mr: "आधीचे काम" },
  "why.workIntro": {
    en: "Projects completed by our team. Only projects published by Sun_Era appear here.",
    mr: "आमच्या टीमने पूर्ण केलेले प्रकल्प. केवळ Sun_Era ने प्रसिद्ध केलेले प्रकल्प येथे दिसतात.",
  },
  "why.workEmpty": {
    en: "Published project details will appear here.",
    mr: "प्रसिद्ध केलेल्या प्रकल्पांची माहिती येथे दिसेल.",
  },

  // Project card labels
  "project.type": { en: "Project type", mr: "प्रकल्प प्रकार" },
  "project.capacity": { en: "Capacity", mr: "क्षमता" },
  "project.location": { en: "Location", mr: "ठिकाण" },

  // Contact
  "contact.eyebrow": { en: "Contact", mr: "संपर्क" },
  "contact.title": { en: "Talk to Sun_Era Solar Solutions", mr: "Sun_Era Solar Solutions शी बोला" },
  "contact.intro": {
    en: "Call, message or email us — or send your solar requirement and we will prepare a quotation.",
    mr: "कॉल करा, मेसेज करा किंवा ईमेल करा — किंवा आपली सोलर आवश्यकता पाठवा, आम्ही कोटेशन तयार करू.",
  },
  "contact.address": { en: "Address", mr: "पत्ता" },
  "contact.phone": { en: "Contact number", mr: "संपर्क क्रमांक" },
  "contact.emailLabel": { en: "Email", mr: "ईमेल" },
  "contact.hoursNote": {
    en: "For the fastest response, call or message us on WhatsApp.",
    mr: "लवकर उत्तरासाठी कॉल करा किंवा व्हॉट्सअ‍ॅपवर मेसेज करा.",
  },

  // FAQ
  "faq.eyebrow": { en: "FAQ", mr: "प्रश्नोत्तरे" },
  "faq.title": { en: "Frequently asked questions", mr: "वारंवार विचारले जाणारे प्रश्न" },
  "faq.intro": {
    en: "Tap a question to see the answer.",
    mr: "उत्तर पाहण्यासाठी प्रश्नावर टॅप करा.",
  },
  "faq.empty": { en: "Questions will appear here soon.", mr: "प्रश्न लवकरच येथे दिसतील." },
  "faq.loading": { en: "Loading questions…", mr: "प्रश्न लोड होत आहेत…" },

  // Quotation form
  "quote.eyebrow": { en: "Get quotation", mr: "कोटेशन मिळवा" },
  "quote.title": { en: "Tell us your solar requirement", mr: "आपली सोलर आवश्यकता सांगा" },
  "quote.intro": {
    en: "Share your requirement and our team will prepare a customised quotation for you. Your details stay private and are seen only by Sun_Era.",
    mr: "आपली आवश्यकता कळवा, आमची टीम आपल्यासाठी सानुकूल कोटेशन तयार करेल. आपली माहिती खाजगी राहते आणि केवळ Sun_Era पाहते.",
  },
  "quote.capacity": { en: "Required solar capacity (kW)", mr: "आवश्यक सोलर क्षमता (kW)" },
  "quote.capacityPh": { en: "For example 3", mr: "उदाहरणार्थ 3" },
  "quote.customerType": { en: "Customer type", mr: "ग्राहक प्रकार" },
  "quote.residential": { en: "Residential", mr: "निवासी" },
  "quote.commercial": { en: "Commercial", mr: "व्यावसायिक" },
  "quote.address": { en: "Full address", mr: "संपूर्ण पत्ता" },
  "quote.addressPh": { en: "House / building, area, city, pincode", mr: "घर / इमारत, परिसर, शहर, पिनकोड" },
  "quote.name": { en: "Full name", mr: "संपूर्ण नाव" },
  "quote.namePh": { en: "Your name", mr: "आपले नाव" },
  "quote.mobile": { en: "Mobile number", mr: "मोबाईल क्रमांक" },
  "quote.email": { en: "Email (optional)", mr: "ईमेल (ऐच्छिक)" },
  "quote.consumer": { en: "Consumer number (optional)", mr: "ग्राहक क्रमांक (ऐच्छिक)" },
  "quote.consumerHelp": {
    en: "Printed on your electricity bill. Helps us check your connection details.",
    mr: "आपल्या वीज बिलावर छापलेला असतो. आपल्या कनेक्शनची माहिती तपासण्यास मदत होते.",
  },
  "quote.message": { en: "Additional requirements / message (optional)", mr: "अतिरिक्त आवश्यकता / संदेश (ऐच्छिक)" },
  "quote.submit": { en: "Send requirement", mr: "आवश्यकता पाठवा" },
  "quote.submitting": { en: "Sending…", mr: "पाठवत आहे…" },
  "quote.success": {
    en: "Thank you. Your requirement has been received — our team will contact you with a quotation.",
    mr: "धन्यवाद. आपली आवश्यकता मिळाली आहे — आमची टीम कोटेशनसह आपल्याशी संपर्क करेल.",
  },
  "quote.privacy": {
    en: "Your information is used only to prepare and share your quotation. It is never shown publicly.",
    mr: "आपली माहिती केवळ आपले कोटेशन तयार करण्यासाठी व पाठवण्यासाठी वापरली जाते. ती कधीही सार्वजनिक केली जात नाही.",
  },
  "quote.required": { en: "Required", mr: "आवश्यक" },

  // Validation
  "err.name": { en: "Please enter your full name", mr: "कृपया आपले संपूर्ण नाव लिहा" },
  "err.phone": { en: "Please enter a valid mobile number", mr: "कृपया वैध मोबाईल क्रमांक लिहा" },
  "err.email": { en: "Please enter a valid email address", mr: "कृपया वैध ईमेल पत्ता लिहा" },
  "err.capacity": { en: "Please enter the capacity in kW", mr: "कृपया क्षमता kW मध्ये लिहा" },
  "err.address": { en: "Please enter your full address", mr: "कृपया आपला संपूर्ण पत्ता लिहा" },
  "err.generic": {
    en: "Something went wrong. Please try again or contact Sun_Era directly.",
    mr: "काहीतरी चूक झाली. कृपया पुन्हा प्रयत्न करा किंवा Sun_Era शी थेट संपर्क करा.",
  },

  // Footer
  "footer.about": {
    en: "Solar solutions for homes and businesses — on-grid and off-grid systems, solar street lights and house wiring, with quality components and professional installation.",
    mr: "घरे आणि व्यवसायांसाठी सोलर सोल्युशन्स — ऑन-ग्रिड व ऑफ-ग्रिड प्रणाली, सोलर स्ट्रीट लाईट आणि घरगुती वायरिंग, दर्जेदार साहित्य व व्यावसायिक इन्स्टॉलेशनसह.",
  },
  "footer.quick": { en: "Quick Links", mr: "द्रुत दुवे" },
  "footer.info": { en: "Information", mr: "माहिती" },
  "footer.contact": { en: "Contact", mr: "संपर्क" },
  "footer.whatsapp": { en: "Message on WhatsApp", mr: "व्हॉट्सअ‍ॅपवर मेसेज करा" },
  "footer.privacy": { en: "Privacy Policy", mr: "गोपनीयता धोरण" },
  "footer.terms": { en: "Terms & Conditions", mr: "अटी व शर्ती" },
  "footer.rights": { en: "All rights reserved.", mr: "सर्व हक्क राखीव." },
  "footer.login": { en: "Business login", mr: "व्यवसाय लॉगिन" },

  // Chatbot
  "chat.title": { en: "Sun_Era Assistant", mr: "Sun_Era सहाय्यक" },
  "chat.open": { en: "Chat with us", mr: "आमच्याशी चॅट करा" },
  "chat.placeholder": { en: "Ask about our solar services…", mr: "आमच्या सोलर सेवांबद्दल विचारा…" },
  "chat.send": { en: "Send", mr: "पाठवा" },
  "chat.intro": {
    en: "I answer using Sun_Era Solar Solutions information only.",
    mr: "मी केवळ Sun_Era Solar Solutions च्या माहितीवरून उत्तर देतो.",
  },

  // Legal pages
  "privacy.title": { en: "Privacy Policy", mr: "गोपनीयता धोरण" },
  "terms.title": { en: "Terms & Conditions", mr: "अटी व शर्ती" },
} as const satisfies Record<string, Record<Lang, string>>;

export type StringKey = keyof typeof STRINGS;

/** Marathi wording for the four services (technical meaning preserved). */
export const SERVICE_MR: Record<string, { title: string; short: string; description: string }> = {
  "on-grid": {
    title: "ऑन-ग्रिड सोलर",
    short: "ग्रिडशी जोडलेली रूफटॉप सोलर प्रणाली",
    description:
      "ग्रिडशी जोडलेली सोलर प्रणाली आपल्या वीजपुरवठ्यासोबत काम करते. दिवसा तयार होणारी सोलर वीज आपल्या जागेत वापरली जाते आणि प्रणाली नेट मीटरद्वारे वीज ग्रिडशी जोडलेली असते. ऑन-ग्रिड प्रणालीत बॅटरी स्टोरेज नसते.",
  },
  "off-grid": {
    title: "ऑफ-ग्रिड सोलर",
    short: "बॅटरी स्टोरेजसह स्वतंत्र सोलर प्रणाली",
    description:
      "ऑफ-ग्रिड सोलर प्रणाली वीज ग्रिडपासून स्वतंत्रपणे चालते आणि बॅटरी स्टोरेज वापरते, त्यामुळे सूर्यप्रकाश नसताना साठवलेली सोलर वीज वापरता येते. प्रणालीचा आकार आपल्या आवश्यकतेनुसार ठरतो.",
  },
  "street-lights": {
    title: "सोलर स्ट्रीट लाईट",
    short: "स्वतंत्र बाह्य प्रकाशयोजना",
    description:
      "सोलर स्ट्रीट लाईट रस्ते, सोसायट्या, कॅम्पस आणि बाह्य परिसरासाठी स्वतंत्र उपाय आहे. प्रत्येक खांबावर स्वतःचे सोलर पॅनेल आणि LED लुमिनेअर असते.",
  },
  "house-wiring": {
    title: "घरगुती वायरिंग",
    short: "व्यावसायिक इलेक्ट्रिकल वायरिंग",
    description:
      "Sun_Era स्वतंत्र इलेक्ट्रिकल सेवा म्हणून घरगुती वायरिंगदेखील करते, योग्य साहित्य आणि व्यावसायिक कारागिरीसह.",
  },
};

/** Marathi wording for the quality points supplied by the business. */
export const QUALITY_POINTS_MR: Record<string, string> = {
  "Tier-1 solar modules": "टियर-1 सोलर मॉड्यूल",
  "MonoPERC half-cut technology": "मोनोPERC हाफ-कट तंत्रज्ञान",
  "Manufacturer warranty": "उत्पादक वॉरंटी",
  "Performance warranty": "कार्यक्षमता वॉरंटी",
  "High-efficiency modules": "उच्च कार्यक्षमतेचे मॉड्यूल",
  "Global OEM inverter options": "ग्लोबल OEM इन्व्हर्टर पर्याय",
  "Real-time monitoring": "रिअल-टाइम मॉनिटरिंग",
  "Quality mounting structures": "दर्जेदार माउंटिंग स्ट्रक्चर",
  "Maintenance accessibility": "देखभालीसाठी सुलभ रचना",
};

/** Trust cards for Why Choose Us — every point comes from the supplied document. */
export const TRUST_POINTS = [
  {
    key: "tier1",
    en: {
      title: "Tier-1 solar modules",
      body: "Systems are built with Tier-1 solar modules from established manufacturers such as Adani, Waaree and Vikram.",
    },
    mr: {
      title: "टियर-1 सोलर मॉड्यूल",
      body: "प्रणालीत Adani, Waaree, Vikram अशा प्रस्थापित उत्पादकांचे टियर-1 सोलर मॉड्यूल वापरले जातात.",
    },
  },
  {
    key: "monoperc",
    en: {
      title: "MonoPERC half-cut technology",
      body: "High-efficiency MonoPERC half-cut cell modules are used, which reduce internal losses compared with conventional cells.",
    },
    mr: {
      title: "मोनोPERC हाफ-कट तंत्रज्ञान",
      body: "उच्च कार्यक्षमतेचे मोनोPERC हाफ-कट सेल मॉड्यूल वापरले जातात, ज्यामुळे पारंपरिक सेलच्या तुलनेत अंतर्गत नुकसान कमी होते.",
    },
  },
  {
    key: "warranty",
    en: {
      title: "Manufacturer and performance warranty",
      body: "As stated in the supplied proposal: panel warranty 12 years / 30 years and inverter product warranty 7 years.",
    },
    mr: {
      title: "उत्पादक व कार्यक्षमता वॉरंटी",
      body: "दिलेल्या प्रस्तावानुसार: पॅनेल वॉरंटी 12 Years / 30 Years आणि इन्व्हर्टर प्रॉडक्ट वॉरंटी 7 Years.",
    },
  },
  {
    key: "inverter",
    en: {
      title: "Global OEM inverter options",
      body: "Grid-tied inverter options include Growatt, Polycab and V-Sole, selected to suit the system and site.",
    },
    mr: {
      title: "ग्लोबल OEM इन्व्हर्टर पर्याय",
      body: "ग्रिड-टाइड इन्व्हर्टर पर्यायांमध्ये Growatt, Polycab आणि V-Sole यांचा समावेश आहे, जे प्रणाली व जागेनुसार निवडले जातात.",
    },
  },
  {
    key: "monitoring",
    en: {
      title: "Real-time performance monitoring",
      body: "Systems support real-time monitoring, so generation and performance can be followed after commissioning.",
    },
    mr: {
      title: "रिअल-टाइम कार्यक्षमता मॉनिटरिंग",
      body: "प्रणाली रिअल-टाइम मॉनिटरिंगला पाठिंबा देते, त्यामुळे कार्यान्वित झाल्यानंतर निर्मिती व कार्यक्षमता पाहता येते.",
    },
  },
  {
    key: "mounting",
    en: {
      title: "Quality mounting structures",
      body: "Modules are fixed on quality mounting structures at the required orientation, including elevated structures where the site needs it.",
    },
    mr: {
      title: "दर्जेदार माउंटिंग स्ट्रक्चर",
      body: "मॉड्यूल आवश्यक दिशेने दर्जेदार माउंटिंग स्ट्रक्चरवर बसवले जातात; जागेच्या आवश्यकतेनुसार उंच स्ट्रक्चरचाही समावेश होतो.",
    },
  },
  {
    key: "maintenance",
    en: {
      title: "Maintenance accessibility",
      body: "Layouts are planned so panels remain accessible for cleaning and routine maintenance.",
    },
    mr: {
      title: "देखभालीसाठी सुलभता",
      body: "पॅनेलची स्वच्छता व नियमित देखभाल सोपी राहावी अशा प्रकारे मांडणी नियोजित केली जाते.",
    },
  },
  {
    key: "scope",
    en: {
      title: "Complete solar and electrical scope",
      body: "On-grid solar, off-grid solar with storage, solar street lights and house wiring are all handled by our own team.",
    },
    mr: {
      title: "संपूर्ण सोलर व इलेक्ट्रिकल काम",
      body: "ऑन-ग्रिड सोलर, स्टोरेजसह ऑफ-ग्रिड सोलर, सोलर स्ट्रीट लाईट आणि घरगुती वायरिंग हे सर्व आमची टीम स्वतः करते.",
    },
  },
  {
    key: "clear",
    en: {
      title: "Clear, written information",
      body: "Component list, pricing, payment terms and warranty details are shared in writing, and subsidy information is stated only as listed in the proposal.",
    },
    mr: {
      title: "स्पष्ट, लिखित माहिती",
      body: "साहित्य यादी, किंमत, पेमेंट अटी व वॉरंटी तपशील लिखित स्वरूपात दिले जातात आणि सबसिडी माहिती केवळ प्रस्तावात नमूद असल्याप्रमाणे सांगितली जाते.",
    },
  },
] as const;

// Svenska. Same structure as en.js; anything missing falls back to English.
export default {
  meta: {
    title: "Holoptic | Teknikkonsult inom ingenjörsarbete",
    description:
      "Holoptic är en oberoende europeisk teknikkonsult med inriktning på molninfrastruktur, mjukvaruutveckling, företagsdatabaser, DevOps och privata AI-system.",
    // Per-page title and description for search results (Home uses the two above).
    pages: {
      expertise: {
        title: "Kompetens: moln, databaser, mjukvara och privat AI | Holoptic",
        description:
          "AWS-arkitektur, Terraform och Kubernetes, PostgreSQL och Cassandra, Java, Kotlin och React samt privat AI på egna servrar med RAG och MCP.",
      },
      about: {
        title: "Om Holoptic | Oberoende teknikkonsult i Budapest",
        description:
          "Holoptic är en oberoende teknikkonsult i Budapest med över 26 års praktisk erfarenhet från mjukvaru-, fordons- och finansbranschen.",
      },
      contact: {
        title: "Kontakt – Berätta om ditt projekt | Holoptic",
        description:
          "Berätta om systemet som behöver utformas, moderniseras eller hållas igång. Baserade i Budapest, med internationella uppdrag och distansuppdrag.",
      },
    },
  },
  nav: {
    home: "Hem",
    expertise: "Expertis",
    about: "Om oss",
    contact: "Kontakt",
    menu: "Meny",
    close: "Stäng",
    toggle: "Visa eller dölj navigering",
    main: "Huvudnavigering",
    homeLink: "Holoptic startsida",
    language: "Språk",
  },
  footer: {
    about: "Oberoende europeiskt ingenjörsarbete inom teknik.",
    based: "Budapest, Ungern · Kunder över hela världen.",
    rights: "Alla rättigheter förbehållna.",
    motto: "Ingenjörsarbete byggt för att hålla.",
  },
  home: {
    eyebrow: "OBEROENDE EUROPEISKT INGENJÖRSARBETE",
    title: ["Ingenjörsarbete", "byggt för att hålla."],
    lead: "Vi designar, moderniserar och underhåller de system som företag är beroende av – från molninfrastruktur och kritiska databaser till modern mjukvara och privat AI.",
    ctaExpertise: "Utforska vår expertis",
    ctaContact: "Diskutera ett projekt",
    foot: [
      "MER ÄN 26 ÅRS INGENJÖRSERFARENHET",
      "BASERADE I EUROPA · VERKSAMMA INTERNATIONELLT",
    ],
    whatKicker: "VAD VI GÖR",
    whatTitle: ["Djup expertis.", "Praktiska resultat."],
    whatLead:
      "Komplexa system kräver mer än trendiga verktyg. Vi bidrar med erfaret ingenjörsomdöme inom arkitektur, leverans, prestanda och långsiktig drift.",
    services: [
      {
        title: "Moln & infrastruktur",
        desc: "Molnarkitektur, migreringar, infrastruktur som kod, containerplattformar och pålitliga leveranspipelines.",
      },
      {
        title: "Databasteknik",
        desc: "Prestanda, motståndskraft, observerbarhet och praktisk driftserfarenhet för affärskritiska datasystem.",
      },
      {
        title: "Mjukvaruutveckling",
        desc: "Välarkitekterade applikationer, robusta backendtjänster, moderna gränssnitt och underhållbara integrationer.",
      },
      {
        title: "Privata AI-system",
        desc: "Lokal inferens, integritetsmedveten AI-driftsättning och praktisk integration i befintliga arbetsflöden.",
      },
    ],
    viewAll: "Se alla kompetenser",
    securityKicker: "SÄKERHET FRÅN START",
    securityTitle: ["Säkerhet inbyggd,", "inte påklistrad."],
    securityLead:
      "Varje system vi arbetar med är utformat för att stå emot verkliga hot och granskningar – inte bara för att bocka av en checklista.",
    security: [
      {
        title: "Åtkomst och identitet",
        desc: "IAM med minsta behörighet, hantering av hemligheter och single sign-on.",
      },
      {
        title: "Dataskydd",
        desc: "Kryptering i vila och under överföring, testade säkerhetskopior och datalagring inom EU.",
      },
      {
        title: "Härdad infrastruktur",
        desc: "Linuxhärdning, nätverkssegmentering och disciplinerad patchning.",
      },
      {
        title: "Säker leverans",
        desc: "Kontroller av leveranskedjan i CI/CD, med skanning av beroenden och containrar.",
      },
      {
        title: "Redo för regelefterlevnad",
        desc: "Arkitektur anpassad för GDPR och NIS2, med tydliga granskningsspår.",
      },
    ],
    approachKicker: "VÅRT ARBETSSÄTT",
    approachTitle: [
      "Arkitektur spelar roll.",
      "Genomförande spelar större roll.",
    ],
    approachText:
      "Från de första designbesluten till incidenter i produktion fokuserar vi på system som förblir begripliga, säkra och driftsäkra långt efter lansering.",
    principles: [
      "Ingenjörsdrivna beslut",
      "Leverans med drift i fokus",
      "Långsiktig underhållbarhet",
      "Säkert som standard",
    ],
    moreAbout: "Mer om Holoptic →",
    aiKicker: "SPECIALISTKOMPETENS",
    aiTitle: ["Privat AI.", "På dina villkor."],
    aiText:
      "Upptäck säker, lokalt driftsatt AI-infrastruktur för organisationer som värdesätter kontroll över sina data och system.",
    aiCta: "Utforska Holoptic AI ↗",
    aiVisual: ["PRIVAT", "I GRUNDEN"],
    ctaKicker: "LÅT OSS BYGGA NÅGOT PÅLITLIGT",
    ctaTitle: "Har du en svår teknisk utmaning?",
    ctaButton: "Starta en dialog →",
  },
  enterprise: {
    eyebrow: "ERFARENHET FRÅN STORFÖRETAG",
    title: "Erfarenhet från krävande miljöer.",
    description:
      "Professionell ingenjörserfarenhet från internationellt erkända organisationer inom företagsteknik, fordonsindustri och finansmarknader.",
    disclaimer:
      "Ett urval av organisationer från tidigare professionella ingenjörsuppdrag.",
  },
  expertise: {
    kicker: "VÅR EXPERTIS",
    title: ["Ingenjörsarbete genom", "hela stacken."],
    lead: "Specialistkompetens som bygger på årtionden av praktiskt arbete med mjukvara och infrastruktur.",
    indexLabel: "Expertisområden",
    techLabel: "Tekniker",
    groups: [
      {
        title: "Moln & infrastruktur",
        short: "Moln & infrastruktur",
        desc: "Molnmigrering och modernisering, AWS-arkitektur, Terraform, Kubernetes, Docker, leveransautomatisering, observerbarhet och driftsäkerhet.",
      },
      {
        title: "Databasteknik",
        short: "Databasteknik",
        desc: "Databasdesign, felsökning i produktion, incidenthantering, övervakning, administration, konfiguration och prestandaoptimering.",
      },
      {
        title: "Mjukvaruutveckling",
        short: "Mjukvaruutveckling",
        desc: "Backendtjänster, API:er, distribuerade system, frontendapplikationer, integrationsarbete, testning och underhållbar mjukvaruarkitektur.",
        stack: [
          "Java",
          "Kotlin",
          "Rust",
          "Node.js",
          "React",
          "TypeScript",
          "REST-API:er",
        ],
      },
      {
        title: "Privat AI-infrastruktur",
        short: "Privat AI",
        desc: "Lokala AI-installationer, säkra Linuxmiljöer, inferensinfrastruktur, privata kunskapsflöden och systemintegration.",
        stack: [
          "Lokal AI",
          "Linux",
          "Privat inferens",
          "Datakontroll",
          "MCP-servrar",
          "RAG",
        ],
      },
    ],
    ctaKicker: "ARBETA MED HOLOPTIC",
    ctaTitle: "Behöver du en erfaren ingenjörspartner?",
    ctaText:
      "Berätta om systemet som behöver designas, moderniseras eller hållas igång.",
    ctaButton: "Kontakta oss →",
  },
  about: {
    kicker: "OM HOLOPTIC",
    title: ["Självständigt tänkande.", "Ingenjörsdisciplin."],
    lead: "Europeiska rötter. Internationell erfarenhet. Ingenjörsarbete byggt för att hålla.",
    whoKicker: "VILKA VI ÄR",
    whoTitle: ["Teknik är ett medel.", "Tillförlitlighet är målet."],
    whoText: [
      "Holoptic är en oberoende teknikkonsult med säte i Budapest, Ungern, som arbetar med organisationer på internationella marknader.",
      "Vår expertis omfattar molninfrastruktur, mjukvaruarkitektur, företagsdatabaser, DevOps och privat driftsatta system för artificiell intelligens.",
      "Med mer än 26 års praktisk ingenjörserfarenhet kombinerar Holoptic djup teknisk kunskap med det praktiska omdöme som byggts upp genom att designa, leverera och driva affärskritiska system.",
      "Vi anser att framgångsrikt ingenjörsarbete inte bara mäts i vad som kan byggas, utan i vad som fortsätter att fungera pålitligt år efter leverans.",
    ],
    founderKicker: "GRUNDARE",
    founderName: "Edmond Dusa",
    facts: [
      { value: "26+", label: "års praktisk ingenjörserfarenhet" },
      { value: "3", label: "branscher: mjukvara, fordon, finans" },
      { value: "Budapest", label: "baserade i Ungern, internationella kunder" },
    ],
    principlesKicker: "VÅRA PRINCIPER",
    principlesTitle: ["Byggt med syfte.", "Designat för att hålla."],
    principlesLead:
      "Vårt arbetssätt bygger på praktisk erfarenhet, ingenjörsdisciplin och ansvar för de system vi skapar.",
    principles: [
      {
        title: "Ingenjörsomdöme",
        description:
          "Teknikval ska följa verkliga krav, inte trender. Vi föredrar beprövade arkitekturer, tydliga avvägningar och lösningar som passar problemet.",
      },
      {
        title: "Ansvar för produktion",
        description:
          "Ingenjörsarbetet slutar inte vid driftsättning. Prestanda, säkerhet, observerbarhet och driftsäkerhet är en del av designen från början.",
      },
      {
        title: "Långsiktigt tänkande",
        description:
          "Underhållbara system byggs genom genomtänkta beslut. Vi värdesätter tydlighet, enkelhet och förmågan att utvecklas utan onödig komplexitet.",
      },
    ],
    enterpriseKicker: "ERFARENHET FRÅN STORFÖRETAG",
    enterpriseTitle: ["Erfarenhet från", "krävande branscher."],
    enterpriseText: [
      "Vår professionella ingenjörsbakgrund omfattar uppdrag med internationellt erkända organisationer inom företagsmjukvara, fordonsteknik och finansmarknader.",
      "Dessa miljöer har format ett arbetssätt som betonar tillförlitlighet, skalbarhet, disciplinerade leveranser och förståelse för de driftkrav som ställs på företagsteknik.",
      "Från finansteknik till fordonsindustri och företagsmjukvara tar vi med oss erfarenheten från komplexa tekniska miljöer till varje nytt uppdrag.",
    ],
    sectors: ["Företagsmjukvara", "Fordonsindustri", "Finansmarknader"],
    companiesNote:
      "Ett urval av organisationer från tidigare professionella ingenjörsuppdrag.",
    ctaKicker: "ARBETA MED HOLOPTIC",
    ctaTitle: "Låt oss bygga något som håller.",
    ctaText:
      "Diskutera dina tekniska utmaningar direkt med en erfaren teknisk partner.",
    ctaButton: "Starta en dialog →",
  },
  contact: {
    kicker: "KONTAKT",
    title: ["Låt oss prata om", "din nästa utmaning."],
    lead: "Arkitektur, modernisering, prestanda eller leverans – berätta vad du arbetar med.",
    introKicker: "STARTA EN DIALOG",
    introTitle: "Bra ingenjörsarbete börjar med ett tydligt samtal.",
    introText:
      "Vi arbetar med team som söker erfaren teknisk vägledning och praktiskt genomförande. Berätta om dina mål, begränsningar och tidsplan.",
    note: "Budapest, Ungern · Internationella uppdrag och distansuppdrag",
    linkedin: "Även på LinkedIn",
    phoneTalk: "Hör av dig",
    panelTitle: "Projektförfrågan",
    form: {
      name: "Namn *",
      company: "Företag",
      email: "E-post *",
      phone: "Telefon (valfritt)",
      topicLabel: "Vad kan vi hjälpa till med?",
      topicPlaceholder: "Välj ett område",
      topics: [
        "Moln & infrastruktur",
        "Databasteknik",
        "Mjukvaruutveckling",
        "Privat AI",
        "Något annat",
      ],
      message: "Meddelande *",
      messagePlaceholder:
        "Systemet, problemet och eventuella begränsningar eller tidsramar.",
      send: "Skicka förfrågan →",
      sending: "Skickar",
      orEmail: "Eller mejla {email}",
      error:
        "Tyvärr kunde meddelandet inte skickas. Försök igen eller mejla direkt till {email}.",
      privacy:
        "Dina uppgifter skickas via Formspree, en amerikansk formulärtjänst, och används endast för att svara på din förfrågan. Vi delar dem inte och lägger inte till dig i någon e-postlista. Om du vill att de raderas, mejla {email}.",
      doneTitle: "Tack.",
      doneText:
        "Ditt meddelande är på väg. Vi läser varje förfrågan personligen och svarar dig via e-post.",
      again: "Skicka ett nytt meddelande",
    },
  },
};

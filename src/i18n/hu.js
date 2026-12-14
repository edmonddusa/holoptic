// Magyar. Same structure as en.js; anything missing falls back to English.
export default {
  meta: {
    title: "Holoptic | Technológiai mérnöki szolgáltatások és tanácsadás",
    description:
      "A Holoptic független európai technológiai mérnöki tanácsadó cég: felhőinfrastruktúra, szoftverfejlesztés, vállalati adatbázisok, DevOps és privát MI-rendszerek.",
    // Per-page title and description for search results (Home uses the two above).
    pages: {
      expertise: {
        title:
          "Szakterületek: felhő, adatbázis, szoftver, privát MI | Holoptic",
        description:
          "AWS-architektúra, Terraform és Kubernetes, PostgreSQL és Cassandra, Java, Kotlin és React, valamint helyben futó privát MI RAG-gel és MCP-vel.",
      },
      about: {
        title: "A Holopticról | Független technológiai mérnöki cég, Budapest",
        description:
          "A Holoptic független budapesti technológiai mérnöki tanácsadó cég, több mint 26 év gyakorlati tapasztalattal a szoftver-, autóipari és pénzügyi szektorban.",
      },
      contact: {
        title: "Kapcsolat – Beszéljünk a projektjéről | Holoptic",
        description:
          "Meséljen arról a rendszerről, amelyet tervezni, korszerűsíteni vagy megbízhatóan üzemeltetni kell. Budapesti székhely, nemzetközi és távoli megbízások.",
      },
    },
  },
  nav: {
    home: "Kezdőlap",
    expertise: "Szakterületek",
    about: "Rólunk",
    contact: "Kapcsolat",
    menu: "Menü",
    close: "Bezárás",
    toggle: "Navigáció megnyitása",
    main: "Fő navigáció",
    homeLink: "Holoptic kezdőlap",
    language: "Nyelv",
  },
  footer: {
    about: "Független európai technológiai mérnöki szolgáltatások.",
    based: "Budapest, Magyarország · Ügyfeleink világszerte.",
    rights: "Minden jog fenntartva.",
    motto: "Tartósra épített mérnöki munka.",
  },
  home: {
    eyebrow: "FÜGGETLEN EURÓPAI MÉRNÖKI MUNKA",
    title: ["Mérnöki munka,", "tartósra építve."],
    lead: "Megtervezzük, korszerűsítjük és üzemeltetjük azokat a rendszereket, amelyekre a vállalkozások támaszkodnak – a felhőinfrastruktúrától és a kritikus adatbázisoktól a modern szoftvereken át a privát MI-ig.",
    ctaExpertise: "Szakterületeink",
    ctaContact: "Beszéljünk a projektről",
    foot: [
      "TÖBB MINT 26 ÉV MÉRNÖKI TAPASZTALAT",
      "EURÓPAI BÁZIS · NEMZETKÖZI MUNKA",
    ],
    whatKicker: "AMIT CSINÁLUNK",
    whatTitle: ["Mély szakértelem.", "Kézzelfogható eredmények."],
    whatLead:
      "Az összetett rendszerekhez nem elég a divatos eszközök ismerete. Tapasztalt mérnöki ítélőképességet hozunk az architektúrába, a megvalósításba, a teljesítménybe és a hosszú távú üzemeltetésbe.",
    services: [
      {
        title: "Felhő és infrastruktúra",
        desc: "Felhőarchitektúra, migráció, infrastruktúra kódként, konténerplatformok és megbízható szállítási folyamatok.",
      },
      {
        title: "Adatbázis-mérnökség",
        desc: "Teljesítmény, rendelkezésre állás, megfigyelhetőség és gyakorlati üzemeltetési tapasztalat üzletkritikus adatrendszerekhez.",
      },
      {
        title: "Szoftverfejlesztés",
        desc: "Jól tervezett alkalmazások, robusztus backend szolgáltatások, modern felületek és karbantartható integrációk.",
      },
      {
        title: "Privát MI-rendszerek",
        desc: "Helyben futó inferencia, adatvédelmet szem előtt tartó MI-telepítés és gyakorlati integráció a meglévő munkafolyamatokba.",
      },
    ],
    viewAll: "Összes szakterület",
    securityKicker: "BIZTONSÁG AZ ALAPOKTÓL",
    securityTitle: ["Beépített biztonság,", "nem utólagos foltozás."],
    securityLead:
      "Minden rendszert, amelyen dolgozunk, úgy tervezünk, hogy ellenálljon a valós fenyegetéseknek és az auditoknak – ne csak egy ellenőrzőlistát teljesítsen.",
    security: [
      {
        title: "Hozzáférés és identitás",
        desc: "Legkisebb jogosultság elvű IAM, titokkezelés és egyszeri bejelentkezés (SSO).",
      },
      {
        title: "Adatvédelem",
        desc: "Titkosítás tároláskor és átvitelkor, tesztelt mentések, EU-n belüli adattárolás.",
      },
      {
        title: "Megerősített infrastruktúra",
        desc: "Linux-hardening, hálózati szegmentálás és fegyelmezett frissítéskezelés.",
      },
      {
        title: "Biztonságos kiadás",
        desc: "Ellátási lánc ellenőrzése a CI/CD-ben, függőségek és konténerek szkennelése.",
      },
      {
        title: "Megfelelőségre felkészítve",
        desc: "GDPR és NIS2 szempontjait követő architektúra, átlátható auditnaplókkal.",
      },
    ],
    approachKicker: "MEGKÖZELÍTÉSÜNK",
    approachTitle: ["Az architektúra számít.", "A megvalósítás még inkább."],
    approachText:
      "Az első tervezési döntésektől az éles üzemi incidensekig olyan rendszerekre összpontosítunk, amelyek az indulás után is sokáig átláthatók, biztonságosak és működőképesek maradnak.",
    principles: [
      "Mérnöki szempontú döntések",
      "Éles üzemre tervezett megvalósítás",
      "Hosszú távú karbantarthatóság",
      "Alapértelmezetten biztonságos",
    ],
    moreAbout: "Bővebben a Holopticról →",
    aiKicker: "KIEMELT SZAKTERÜLET",
    aiTitle: ["Privát MI.", "Az Ön feltételei szerint."],
    aiText:
      "Ismerje meg a biztonságos, helyben telepített MI-infrastruktúrát azoknak a szervezeteknek, amelyek számára fontos az adataik és rendszereik feletti kontroll.",
    aiCta: "Holoptic AI megismerése ↗",
    aiVisual: ["ALAPJAIBAN", "PRIVÁT"],
    ctaKicker: "ÉPÍTSÜNK VALAMI MEGBÍZHATÓT",
    ctaTitle: "Nehéz mérnöki kihívás előtt áll?",
    ctaButton: "Kezdjünk el beszélgetni →",
  },
  enterprise: {
    eyebrow: "VÁLLALATI TAPASZTALAT",
    title: "Igényes környezetekben szerzett tapasztalat.",
    description:
      "Szakmai mérnöki tapasztalat nemzetközileg elismert szervezeteknél a vállalati technológia, az autóipar és a pénzügyi piacok területén.",
    disclaimer:
      "Válogatott szervezetek korábbi szakmai mérnöki megbízásainkból.",
  },
  expertise: {
    kicker: "SZAKTERÜLETEINK",
    title: ["Mérnöki munka", "a teljes technológiai stacken."],
    lead: "Specializált képességek, évtizedes gyakorlati szoftver- és infrastruktúra-tapasztalatra építve.",
    indexLabel: "Szakterületek",
    techLabel: "Technológiák",
    groups: [
      {
        title: "Felhő és infrastruktúra",
        short: "Felhő és infrastruktúra",
        desc: "Felhőmigráció és -modernizáció, AWS-architektúra, Terraform, Kubernetes, Docker, szállításautomatizálás, megfigyelhetőség és üzembiztonság.",
      },
      {
        title: "Adatbázis-mérnökség",
        short: "Adatbázis-mérnökség",
        desc: "Adatbázis-tervezés, éles hibaelhárítás, incidenskezelés, monitorozás, adminisztráció, konfiguráció és teljesítményoptimalizálás.",
      },
      {
        title: "Szoftverfejlesztés",
        short: "Szoftverfejlesztés",
        desc: "Backend szolgáltatások, API-k, elosztott rendszerek, frontend alkalmazások, integráció, tesztelés és karbantartható szoftverarchitektúra.",
        stack: [
          "Java",
          "Kotlin",
          "Rust",
          "Node.js",
          "React",
          "TypeScript",
          "REST API-k",
        ],
      },
      {
        title: "Privát MI-infrastruktúra",
        short: "Privát MI",
        desc: "Helyi MI-telepítések, biztonságos Linux-környezetek, inferencia-infrastruktúra, privát tudásbázis-munkafolyamatok és rendszerintegráció.",
        stack: [
          "Helyben futó MI",
          "Linux",
          "Privát inferencia",
          "Adatkontroll",
          "MCP-szerverek",
          "RAG",
        ],
      },
    ],
    ctaKicker: "DOLGOZZON A HOLOPTICKAL",
    ctaTitle: "Tapasztalt mérnöki partnert keres?",
    ctaText:
      "Meséljen a rendszerről, amelyet meg kell tervezni, korszerűsíteni vagy üzemben kell tartani.",
    ctaButton: "Vegye fel velünk a kapcsolatot →",
  },
  about: {
    kicker: "A HOLOPTICRÓL",
    title: ["Független gondolkodás.", "Mérnöki fegyelem."],
    lead: "Európai gyökerek. Nemzetközi tapasztalat. Tartósra épített mérnöki munka.",
    whoKicker: "KIK VAGYUNK",
    whoTitle: ["A technológia eszköz.", "A cél a megbízhatóság."],
    whoText: [
      "A Holoptic független technológiai mérnöki tanácsadó cég Budapesten, amely nemzetközi piacokon működő szervezeteket szolgál ki.",
      "Szakterületeink a felhőinfrastruktúra, a szoftverarchitektúra, a vállalati adatbázisok, a DevOps és a privát telepítésű mesterségesintelligencia-rendszerek.",
      "Több mint 26 év gyakorlati mérnöki tapasztalatra építve a Holoptic mély technikai tudást ötvöz azzal a gyakorlati ítélőképességgel, amely üzletkritikus rendszerek tervezése, átadása és üzemeltetése során alakult ki.",
      "Hisszük, hogy a sikeres mérnöki munkát nem csupán az méri, mit lehet megépíteni, hanem az, ami évekkel az átadás után is megbízhatóan működik.",
    ],
    founderKicker: "ALAPÍTÓ",
    founderName: "Dusa Edmond",
    facts: [
      { value: "26+", label: "év gyakorlati mérnöki tapasztalat" },
      { value: "3", label: "vállalati szektor: szoftver, autóipar, pénzügy" },
      { value: "Budapest", label: "magyarországi bázis, nemzetközi ügyfelek" },
    ],
    principlesKicker: "ALAPELVEINK",
    principlesTitle: ["Céllal építve.", "Hosszú távra tervezve."],
    principlesLead:
      "Megközelítésünk gyakorlati tapasztalatra, mérnöki fegyelemre és az általunk létrehozott rendszerekért vállalt felelősségre épül.",
    principles: [
      {
        title: "Mérnöki ítélőképesség",
        description:
          "A technológiai döntéseknek a valós követelményeket kell követniük, nem a trendeket. A bevált architektúrákat, a világos kompromisszumokat és a problémához illő megoldásokat részesítjük előnyben.",
      },
      {
        title: "Felelősség az éles üzemért",
        description:
          "A mérnöki munka nem ér véget az élesítéssel. A teljesítmény, a biztonság, a megfigyelhetőség és az üzembiztonság a kezdetektől a tervezés része.",
      },
      {
        title: "Hosszú távú gondolkodás",
        description:
          "A karbantartható rendszerek tudatos döntésekből születnek. Fontos számunkra az átláthatóság, az egyszerűség és a fejlődés képessége szükségtelen bonyolultság nélkül.",
      },
    ],
    enterpriseKicker: "VÁLLALATI TAPASZTALAT",
    enterpriseTitle: ["Tapasztalat", "igényes iparágakban."],
    enterpriseText: [
      "Szakmai mérnöki hátterünk nemzetközileg elismert szervezetekhez kapcsolódó megbízásokat is magában foglal a vállalati szoftverek, az autóipari mérnökség és a pénzügyi piacok területén.",
      "Ezek a környezetek olyan mérnöki szemléletet formáltak, amely a megbízhatóságot, a skálázhatóságot, a fegyelmezett megvalósítást és a vállalati technológiával szemben támasztott üzemeltetési elvárások megértését helyezi előtérbe.",
      "A pénzügyi technológiától az autóiparon át a vállalati szoftverekig az összetett technikai környezetekben szerzett tapasztalatot minden új megbízásba magunkkal hozzuk.",
    ],
    sectors: ["Vállalati szoftver", "Autóipar", "Pénzügyi piacok"],
    companiesNote:
      "Válogatott szervezetek korábbi szakmai mérnöki megbízásainkból.",
    ctaKicker: "DOLGOZZON A HOLOPTICKAL",
    ctaTitle: "Építsünk valamit, ami kiállja az idő próbáját.",
    ctaText:
      "Beszélje meg mérnöki kihívásait közvetlenül egy tapasztalt technikai partnerrel.",
    ctaButton: "Kezdjünk el beszélgetni →",
  },
  contact: {
    kicker: "KAPCSOLAT",
    title: ["Beszéljünk", "a következő kihívásáról."],
    lead: "Architektúra, korszerűsítés, teljesítmény vagy megvalósítás – meséljen arról, min dolgozik.",
    introKicker: "KEZDJÜNK EL BESZÉLGETNI",
    introTitle: "A jó mérnöki munka egy világos beszélgetéssel kezdődik.",
    introText:
      "Olyan csapatokkal dolgozunk, amelyek tapasztalt technikai iránymutatást és gyakorlati megvalósítást keresnek. Ossza meg velünk céljait, korlátait és ütemtervét.",
    note: "Budapest, Magyarország · Nemzetközi és távoli megbízások",
    linkedin: "Elérhető a LinkedInen is",
    phoneTalk: "Beszéljünk",
    panelTitle: "Projektmegkeresés",
    form: {
      name: "Név *",
      company: "Cég",
      email: "E-mail *",
      phone: "Telefon (nem kötelező)",
      topicLabel: "Miben segíthetünk?",
      topicPlaceholder: "Válasszon területet",
      topics: [
        "Felhő és infrastruktúra",
        "Adatbázis-mérnökség",
        "Szoftverfejlesztés",
        "Privát MI",
        "Egyéb",
      ],
      message: "Üzenet *",
      messagePlaceholder:
        "A rendszer, a probléma, valamint az esetleges korlátok vagy határidők.",
      send: "Megkeresés küldése →",
      sending: "Küldés",
      orEmail: "Vagy írjon az {email} címre",
      error:
        "Sajnáljuk, az üzenetet nem sikerült elküldeni. Kérjük, próbálja újra, vagy írjon közvetlenül az {email} címre.",
      privacy:
        "Adatait a Formspree, egy amerikai űrlapszolgáltató továbbítja, és kizárólag a megkeresésére adott válaszhoz használjuk fel. Nem adjuk tovább őket, és nem vesszük fel Önt levelezőlistára. Törlésüket az {email} címen kérheti.",
      doneTitle: "Köszönjük.",
      doneText:
        "Üzenete úton van. Minden megkeresést személyesen olvasunk el, és e-mailben válaszolunk.",
      again: "Újabb üzenet küldése",
    },
  },
};

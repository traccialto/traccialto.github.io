(function () {
  "use strict";

  const VIDEO_VER = "5";

  const I18N = {
    it: {
      pageTitle: "Traccialto — Trekking, Bici, Corsa e Camminata Offline Gratis",
      pageDesc: "App GPS outdoor gratis per Android (0 €, no account, no pubblicità): mappe offline 1–50 km, 3D DEM, pendenze >30°, salite live e Garmin Connect IQ.",
      skipToContent: "Vai al contenuto",
      brandAria: "Traccialto inizio",
      navAria: "Menu principale",
      langAria: "Lingua",
      modesGalleryAria: "Esplora le 4 attività outdoor",
      trekImgAlt: "Trekking in montagna presso un lago alpino",
      bikeImgAlt: "Bicicletta gravel lungo un passo montano",
      runImgAlt: "Corsa lungo pista pedonale e fiume",
      walkImgAlt: "Camminata su viale alberato lungo il lago",
      feat1BoxAria: "Fasce pendenza locale e aree offline",
      feat2BoxAria: "Parametri anello e ripartizione del fondo",
      qrAlt: "QR Code per aprire Traccialto su Google Play",
      footerPrivacyLink: "Privacy",

      navActivities: "Modalità",
      navFeatures: "Funzioni",
      navWatches: "Garmin",
      navPrivacy: "Privacy",
      navFaq: "FAQ",
      btnAvailability: "Scarica su Google Play",
      btnAvailabilityShort: "Google Play",

      heroBadge: "Trekking · Bicicletta · Corsa · Camminata",
      heroTitle: "Un’unica app,<br>quattro discipline.",
      heroLead: "Naviga offline in montagna, in bici e in città. Gratis, senza account né pubblicità.",
      btnHeroDownload: "Scarica gratis su Google Play",
      btnHeroExplore: "Guarda il video",

      spec1Val: "4 attività",
      spec1Lbl: "Motori dedicati",
      spec2Val: "1–50 km",
      spec2Lbl: "Mappe offline",
      spec3Val: "GPX · KML",
      spec3Lbl: "Export libero",
      spec4Val: "0 €",
      spec4Lbl: "Zero pubblicità",

      mTrekShort: "Trekking",
      mTrekHint: "Sentieri e ferrate",
      mBikeShort: "Bicicletta",
      mBikeHint: "4 profili bici",
      mRunShort: "Corsa",
      mRunHint: "Strada e trail",
      mWalkShort: "Camminata",
      mWalkHint: "Parchi e città",

      discIntroNum: "01 / MODALITÀ",
      discIntroTitle: "Un motore per ogni sport.",
      discIntroDesc: "Mappe, percorsi e metriche cambiano in base all’attività.",

      trekTag: "01 · Montagna",
      trekTitle: "Trekking & Montagna",
      trekDesc: "Sentieri T1–T6, ferrate opt-in e quote prima di partire.",
      trekF1: "<strong>Pendenze &gt;30°</strong> e rilievi 3D offline",
      trekF2: "<strong>Meteo in vetta</strong>, tramonto e GPS Eco 5 s",
      trekF3: "<strong>Salite live</strong>, ritorno su traccia e parcheggio",
      trekPill: "Compatibile con GPX ufficiali",

      bikeTag: "02 · Due ruote",
      bikeTitle: "Bicicletta",
      bikeDesc: "Percorsi chiari dal manubrio con stima del fondo.",
      bikeF1: "<strong>4 profili:</strong> Corsa, Città/Ibrida, Gravel e MTB",
      bikeF2: "<strong>A→B, A↔B e Anello</strong> con punti acqua 1-tap",
      bikeF3: "<strong>Salite live</strong>, voce e usura bici",
      bikePill: "Asfalto, ciclabile, sterrato o sentiero",

      runTag: "03 · Ritmo",
      runTitle: "Corsa",
      runDesc: "Strada o trail con parziali vocali ogni km.",
      runF1: "<strong>2 profili:</strong> Asfalto e Trail",
      runF2: "<strong>Split 1 km</strong>, passo live e obiettivi",
      runF3: "<strong>Annunci vocali</strong> e usura scarpe",
      runPill: "Passo in tempo reale, zero distrazioni",

      walkTag: "04 · Quotidiano",
      walkTitle: "Camminata",
      walkDesc: "Mappa essenziale per parchi, viali e passeggiate.",
      walkF1: "<strong>Fontane e parcheggio</strong> a un tocco",
      walkF2: "<strong>Anelli e A↔B</strong> su distanza o durata",
      walkF3: "<strong>Passi, calorie</strong> e 20 medaglie",
      walkPill: "Semplice e pulita per tutti i giorni",

      showNum: "02 / DENTRO L’APP",
      showTitle: "Pensata per leggersi bene all’aperto.",
      showDesc: "Tre gesti dal percorso allo storico.",
      videoKicker: "Demo Android · 28 s",
      videoTitle: "Traccialto in azione",
      videoDesc: "4 sport, salite live, 4 profili bici e Replay 3D.",
      videoPlayBtn: "Guarda (28 s)",
      videoAria: "Video dimostrativo di Traccialto su Android",
      videoFallback: "Il tuo browser non supporta il video HTML5.",

      s1Title: "Scegli",
      s1Desc: "Attività, mappa e metriche dedicate.",
      s2Title: "Prepara",
      s2Desc: "Tappe, GPX o mappa offline 1–50 km.",
      s3Title: "Parti",
      s3Desc: "Registra e rivedi tempi nello storico.",

      featNum: "03 / FUNZIONI",
      featIntroTitle: "L’essenziale sul terreno.",
      featIntroDesc: "Quattro funzioni chiave, tutte incluse a 0 €.",

      feat1Tag: "Mappe & 3D",
      feat1Title: "Rilievi 3D e pendenze >30°",
      feat1Desc: "Scarica zone anche senza traccia e controlla i versanti ripidi offline.",
      feat1BoxHead: "PENDENZE >30°",
      feat1BoxBadge: "OFFLINE",
      feat1Slope1: "Ripido",
      feat1Slope2: "Impegnativo",
      feat1Slope3: "Molto ripido",
      feat1Slope4: "Pareti",

      feat2Tag: "Pianificazione",
      feat2Title: "A→B, A↔B e Anelli",
      feat2Desc: "Vedi il fondo stradale e le fontane in un tocco prima di partire.",
      feat2BoxHead: "ESEMPIO",
      feat2BoxBadge: "ANELLO",
      feat2Dist: "Distanza",
      feat2Gain: "D+",
      feat2Est: "Stima",
      feat2Surf1: "Ciclabile",
      feat2Surf2: "Asfalto",
      feat2Surf3: "Sterrato",
      feat2Surf4: "Sentiero",

      feat3Tag: "Batteria & Luce",
      feat3Title: "Autonomia e rientro sicuro",
      feat3Desc: "Consumi ridotti e luce residua sempre sott’occhio, anche offline.",
      feat3C1: "AMOLED nero",
      feat3C2: "GPS Eco 5 s",
      feat3C3: "Tramonto offline",
      feat3C4: "Meteo in vetta",

      feat4Tag: "Live & Storico",
      feat4Title: "Salite, taglio auto e Replay",
      feat4Desc: "Strumenti completi in uscita e al ritorno, senza abbonamenti.",
      feat4C1: "Salite live",
      feat4C2: "Taglio auto",
      feat4C3: "SOS 112 & Live",
      feat4C4: "Replay 3D",

      incNum: "TUTTO A 0 €",
      incTitle: "Altrove si paga. Qui è gratis.",
      incDesc: "Zero paywall, zero prove, zero annunci.",
      incDrawerBtn: "Scheda tecnica completa (4 categorie)",
      incFreeBadge: "0 €",
      incC1Title: "Mappe & Planner",
      incC1I1: "<strong>Zone offline 1–50 km</strong>, 3D DEM e pendenze &gt;30°",
      incC1I2: "<strong>4 motori:</strong> Trekking (T1–T6/ferrate), Bici (4), Corsa (2), Camminata",
      incC1I3: "<strong>A→B, A↔B, Anelli</strong>, acqua 1-tap e guida partenza GPX",
      incC1I4: "<strong>GPX 1.1 &amp; KML</strong> con waypoint e parcheggio 1-tap",
      incC2Title: "Navigazione Live",
      incC2I1: "<strong>Salite live offline</strong> e confronto passo",
      incC2I2: "<strong>GPS Eco 5s</strong>, pausa auto per sport, AMOLED e TracBack",
      incC2I3: "<strong>Meteo in vetta</strong> e tramonto offline",
      incC2I4: "<strong>Voce su misura</strong>, SOS 112/Morse e Live AES-GCM 8 h",
      incC3Title: "Storico & Pro",
      incC3I1: "<strong>Taglio auto</strong>, Trip Trim e unisci 2 uscite divise",
      incC3I2: "<strong>Traguardi:</strong> obiettivi, streak e 20 medaglie",
      incC3I3: "<strong>Analisi Pro:</strong> Carico 12 sett., GAP, VAM, zone FC/Potenza e usura",
      incC3I4: "<strong>Replay 3D</strong>, Storie foto con maschera casa ed export HTML",
      incC4Title: "Privacy & Sync",
      incC4I1: "<strong>Nessun account</strong> obbligatorio",
      incC4I2: "<strong>Zero pubblicità</strong> e zero SDK di tracciamento",
      incC4I3: "<strong>Backup Drive</strong> privato (<code>appDataFolder</code>)",
      incC4I4: "<strong>Amici opzionale</strong> (<code>@username</code>, <code>drive.file</code>)",

      watchNum: "04 / GARMIN",
      watchTitle: "Anche su 211 orologi Garmin.",
      watchDesc: "Bluetooth diretto, zero cloud esterni.",
      watchVideoKicker: "Garmin Connect IQ · 16 s",
      watchVideoTitle: "Traccialto al polso",
      watchVideoDesc: "Salite live, radar incroci e fontane, bussola offline e AMOLED.",
      watchPlayBtn: "Guarda (16 s)",
      watchVideoAria: "Video dimostrativo Traccialto per orologi Garmin Connect IQ",
      watchWearKicker: "Con telefono",
      watchWearTitle: "Companion Bluetooth",
      watchWearDesc: "Smartphone nello zaino: svolte, salite e fontane con vibrazione al polso.",
      watchGarminKicker: "Senza telefono",
      watchGarminTitle: "Autonomo offline",
      watchGarminDesc: "Schermo MIP/AMOLED, file FIT, bussola acqua offline e sync al rientro.",

      privNum: "05 / PRIVACY",
      privTitle: "I tuoi percorsi restano tuoi.",
      privDesc: "Nessun account obbligatorio. Backup e condivisione sono solo a richiesta.",
      privBtn: "Informativa privacy",
      privB1Title: "Storico sul telefono",
      privB1Desc: "Dati in locale, esportabili quando vuoi.",
      privB2Title: "Backup su Google Drive",
      privB2Desc: "Solo nella tua cartella privata su Drive.",
      privB4Title: "Amici e Live facoltativi",
      privB4Desc: "Nome utente pubblico e link cifrato.",
      privB3Title: "Zero tracciamento",
      privB3Desc: "Nessun cookie, statistica o pubblicità.",

      faqNum: "06 / FAQ",
      faqTitle: "Domande frequenti.",
      faqDesc: "L’essenziale prima di scaricare.",
      q1: "È davvero gratuita?",
      a1: "Sì. Tutte le funzioni e gli aggiornamenti sono a 0 €, senza pubblicità né abbonamenti.",
      q2: "Funziona senza rete?",
      a2: "Sì. Scaricata la zona offline e i rilievi DEM, navighi e registri senza campo. Ricerca e meteo richiedono rete.",
      q3: "Quali orologi Garmin supporta?",
      a3: "211 modelli Garmin Connect IQ via Bluetooth diretto, con il telefono o da soli senza cloud.",
      q4: "Serve un account? Che Android?",
      a4: "No. Basta Android 8.0+ (IT, EN, FR, ES, DE). Export GPX, KML e HTML sempre libero.",

      closingTag: "Pronto a partire",
      closingTitle: "Portati solo l’essenziale.",
      closingDesc: "Gratis su Google Play per tutte e 4 le discipline.",
      closingBtn: "Scarica gratis su Google Play",
      qrTitle: "Sei al computer?",
      qrDesc: "Inquadra il QR col telefono",
      closingFoot: "Android 8+ · Gratis · No ads",
      footerCopy: "© 2026 Traccialto · Progetto outdoor indipendente"
    },

    en: {
      pageTitle: "Traccialto — Free Offline Hiking, Cycling, Running & Walking GPS",
      pageDesc: "Free Android outdoor GPS app (€0, no account, no ads): 1–50 km offline maps, 3D DEM, >30° slopes, live climbs and Garmin Connect IQ.",
      skipToContent: "Skip to content",
      brandAria: "Traccialto home",
      navAria: "Main menu",
      langAria: "Language",
      modesGalleryAria: "Explore the 4 outdoor activities",
      trekImgAlt: "Mountain hiking by an alpine lake",
      bikeImgAlt: "Gravel bike along a mountain pass",
      runImgAlt: "Running along a riverside path",
      walkImgAlt: "Walking along a tree-lined lakeside path",
      feat1BoxAria: "Local slope bands and offline areas",
      feat2BoxAria: "Loop parameters and surface breakdown",
      qrAlt: "QR code to open Traccialto on Google Play",
      footerPrivacyLink: "Privacy",

      navActivities: "Modes",
      navFeatures: "Features",
      navWatches: "Garmin",
      navPrivacy: "Privacy",
      navFaq: "FAQ",
      btnAvailability: "Get on Google Play",
      btnAvailabilityShort: "Google Play",

      heroBadge: "Hiking · Cycling · Running · Walking",
      heroTitle: "One app,<br>four disciplines.",
      heroLead: "Navigate offline on trails, bikes and city paths. Free, no account, no ads.",
      btnHeroDownload: "Free on Google Play",
      btnHeroExplore: "Watch video",

      spec1Val: "4 sports",
      spec1Lbl: "Dedicated engines",
      spec2Val: "1–50 km",
      spec2Lbl: "Offline maps",
      spec3Val: "GPX · KML",
      spec3Lbl: "Free export",
      spec4Val: "€0",
      spec4Lbl: "Zero ads",

      mTrekShort: "Hiking",
      mTrekHint: "Trails & ferratas",
      mBikeShort: "Cycling",
      mBikeHint: "4 bike profiles",
      mRunShort: "Running",
      mRunHint: "Road & trail",
      mWalkShort: "Walking",
      mWalkHint: "Parks & city",

      discIntroNum: "01 / MODES",
      discIntroTitle: "One engine per sport.",
      discIntroDesc: "Maps, routes and metrics adapt to your activity.",

      trekTag: "01 · Mountain",
      trekTitle: "Hiking & Mountains",
      trekDesc: "T1–T6 trails, opt-in ferratas and elevation before you go.",
      trekF1: "<strong>&gt;30° slopes</strong> &amp; 3D relief offline",
      trekF2: "<strong>Summit weather</strong>, sunset &amp; GPS Eco 5 s",
      trekF3: "<strong>Live climbs</strong>, TracBack &amp; parking pin",
      trekPill: "Works with official GPX tracks",

      bikeTag: "02 · Two wheels",
      bikeTitle: "Cycling",
      bikeDesc: "Clear handlebar routing with surface breakdown.",
      bikeF1: "<strong>4 profiles:</strong> Road, City/Hybrid, Gravel &amp; MTB",
      bikeF2: "<strong>A→B, A↔B &amp; Loop</strong> with 1-tap water points",
      bikeF3: "<strong>Live climbs</strong>, voice &amp; bike wear",
      bikePill: "Paved, cycleway, gravel or trail",

      runTag: "03 · Pace",
      runTitle: "Running",
      runDesc: "Road or trail with voice splits every km.",
      runF1: "<strong>2 profiles:</strong> Road &amp; Trail",
      runF2: "<strong>1 km splits</strong>, live pace &amp; goals",
      runF3: "<strong>Voice cues</strong> &amp; shoe wear",
      runPill: "Live pace, zero distractions",

      walkTag: "04 · Everyday",
      walkTitle: "Walking",
      walkDesc: "Clean map built for parks and city walks.",
      walkF1: "<strong>Fountains &amp; parking</strong> in one tap",
      walkF2: "<strong>Loops &amp; A↔B</strong> by distance or time",
      walkF3: "<strong>Steps, calories</strong> &amp; 20 badges",
      walkPill: "Simple and clean for every day",

      showNum: "02 / INSIDE THE APP",
      showTitle: "Made to stay readable outdoors.",
      showDesc: "Three steps from route to history.",
      videoKicker: "Android demo · 28 s",
      videoTitle: "Traccialto in action",
      videoDesc: "4 sports, live climbs, 4 bike profiles & 3D Replay.",
      videoPlayBtn: "Watch (28 s)",
      videoAria: "Traccialto Android demo video",
      videoFallback: "Your browser does not support HTML5 video.",

      s1Title: "Pick",
      s1Desc: "Dedicated sport, map and metrics.",
      s2Title: "Plan",
      s2Desc: "Waypoints, GPX or 1–50 km offline.",
      s3Title: "Go",
      s3Desc: "Record and review inside History.",

      featNum: "03 / FEATURES",
      featIntroTitle: "Built for real terrain.",
      featIntroDesc: "Four essentials, all included for €0.",

      feat1Tag: "Maps & 3D",
      feat1Title: "3D relief & >30° slopes",
      feat1Desc: "Download zones without a track and check steep terrain offline.",
      feat1BoxHead: ">30° SLOPES",
      feat1BoxBadge: "OFFLINE",
      feat1Slope1: "Steep",
      feat1Slope2: "Challenging",
      feat1Slope3: "Very steep",
      feat1Slope4: "Walls",

      feat2Tag: "Planning",
      feat2Title: "A→B, A↔B & Loops",
      feat2Desc: "Check road surfaces and water points in one tap before leaving.",
      feat2BoxHead: "SAMPLE",
      feat2BoxBadge: "LOOP",
      feat2Dist: "Distance",
      feat2Gain: "Gain",
      feat2Est: "ETA",
      feat2Surf1: "Cycleway",
      feat2Surf2: "Paved",
      feat2Surf3: "Gravel",
      feat2Surf4: "Trail",

      feat3Tag: "Battery & Light",
      feat3Title: "Long battery & safe return",
      feat3Desc: "Cut power draw and keep daylight in view, even offline.",
      feat3C1: "Black AMOLED",
      feat3C2: "GPS Eco 5 s",
      feat3C3: "Offline sunset",
      feat3C4: "Summit weather",

      feat4Tag: "Live & History",
      feat4Title: "Climbs, auto trim & Replay",
      feat4Desc: "Complete tools on trail and back home, no subscription.",
      feat4C1: "Live climbs",
      feat4C2: "Auto car trim",
      feat4C3: "SOS 112 & Live",
      feat4C4: "3D Replay",

      incNum: "ALL FOR €0",
      incTitle: "Paid elsewhere. Free here.",
      incDesc: "Zero paywalls, zero trials, zero ads.",
      incDrawerBtn: "Full spec sheet (4 categories)",
      incFreeBadge: "€0",
      incC1Title: "Maps & Planner",
      incC1I1: "<strong>1–50 km offline zones</strong>, 3D DEM &amp; &gt;30° slopes",
      incC1I2: "<strong>4 engines:</strong> Hiking (T1–T6/ferratas), Cycling (4), Running (2), Walking",
      incC1I3: "<strong>A→B, A↔B, Loops</strong>, 1-tap water &amp; GPX start guide",
      incC1I4: "<strong>GPX 1.1 &amp; KML</strong> with waypoints &amp; parking pin",
      incC2Title: "Live Navigation",
      incC2I1: "<strong>Offline live climbs</strong> &amp; pace delta",
      incC2I2: "<strong>GPS Eco 5s</strong>, sport auto-pause, AMOLED &amp; TracBack",
      incC2I3: "<strong>Summit weather</strong> &amp; offline sunset",
      incC2I4: "<strong>Voice cues</strong>, SOS 112/Morse &amp; AES-GCM Live 8h",
      incC3Title: "History & Pro",
      incC3I1: "<strong>Auto trim</strong>, Trip Trim &amp; merge 2 split trips",
      incC3I2: "<strong>Goals:</strong> targets, streaks &amp; 20 badges",
      incC3I3: "<strong>Pro stats:</strong> 12-wk Load, GAP, VAM, HR/Power &amp; wear",
      incC3I4: "<strong>3D Replay</strong>, home-masked Stories &amp; HTML export",
      incC4Title: "Privacy & Sync",
      incC4I1: "<strong>No account</strong> required",
      incC4I2: "<strong>Zero ads</strong> &amp; zero tracking SDKs",
      incC4I3: "<strong>Drive backup</strong> private (<code>appDataFolder</code>)",
      incC4I4: "<strong>Optional Friends</strong> (<code>@username</code>, <code>drive.file</code>)",

      watchNum: "04 / GARMIN",
      watchTitle: "Also on 211 Garmin watches.",
      watchDesc: "Direct Bluetooth, zero external cloud.",
      watchVideoKicker: "Garmin Connect IQ · 16 s",
      watchVideoTitle: "Traccialto on your wrist",
      watchVideoDesc: "Live climbs, turn & water radar, offline compass & AMOLED.",
      watchPlayBtn: "Watch (16 s)",
      watchVideoAria: "Traccialto demo video for Garmin Connect IQ watches",
      watchWearKicker: "With phone",
      watchWearTitle: "Bluetooth Companion",
      watchWearDesc: "Phone stowed: vibrating turn alerts, climbs & fountains on your wrist.",
      watchGarminKicker: "Phone-free",
      watchGarminTitle: "Standalone offline",
      watchGarminDesc: "MIP/AMOLED display, native FIT, water compass & sync on return.",

      privNum: "05 / PRIVACY",
      privTitle: "Your routes stay yours.",
      privDesc: "No required account. Backup and sharing are strictly opt-in.",
      privBtn: "Privacy policy",
      privB1Title: "On-device history",
      privB1Desc: "Stored locally, exportable anytime.",
      privB2Title: "Google Drive backup",
      privB2Desc: "Only inside your private Drive folder.",
      privB4Title: "Optional Friends & Live",
      privB4Desc: "Public username and encrypted link.",
      privB3Title: "Zero tracking",
      privB3Desc: "No cookies, analytics or ads.",

      faqNum: "06 / FAQ",
      faqTitle: "Common questions.",
      faqDesc: "The essentials before you download.",
      q1: "Is it really free?",
      a1: "Yes. Every feature and update is €0, with zero ads or subscriptions.",
      q2: "Does it work offline?",
      a2: "Yes. After caching an offline zone and DEM relief, navigate and record with no signal. Search and weather need data.",
      q3: "Which Garmin watches work?",
      a3: "211 Garmin Connect IQ models via direct Bluetooth, paired or standalone with zero cloud.",
      q4: "Account needed? Android version?",
      a4: "No. Android 8.0+ (IT, EN, FR, ES, DE). Free GPX, KML and HTML export anytime.",

      closingTag: "Ready to go",
      closingTitle: "Carry only the essentials.",
      closingDesc: "Free on Google Play for all 4 disciplines.",
      closingBtn: "Free on Google Play",
      qrTitle: "On desktop?",
      qrDesc: "Scan QR with your phone",
      closingFoot: "Android 8+ · Free · No ads",
      footerCopy: "© 2026 Traccialto · Independent outdoor project"
    },

    fr: {
      pageTitle: "Traccialto — Rando, Vélo, Course et Marche Hors Ligne Gratuit",
      pageDesc: "App GPS outdoor gratuite sur Android (0 €, sans compte ni pub) : cartes hors ligne 1–50 km, 3D DEM, pentes >30°, côtes live et Garmin Connect IQ.",
      skipToContent: "Aller au contenu",
      brandAria: "Traccialto accueil",
      navAria: "Menu principal",
      langAria: "Langue",
      modesGalleryAria: "Explorer les 4 activités outdoor",
      trekImgAlt: "Randonnée en montagne près d’un lac alpin",
      bikeImgAlt: "Vélo gravel sur un col de montagne",
      runImgAlt: "Course le long d’une piste au bord de l’eau",
      walkImgAlt: "Marche sur une allée bordée d’arbres au bord du lac",
      feat1BoxAria: "Plages de pente locale et zones hors ligne",
      feat2BoxAria: "Paramètres de boucle et répartition du sol",
      qrAlt: "Code QR pour ouvrir Traccialto sur Google Play",
      footerPrivacyLink: "Confidentialité",

      navActivities: "Modes",
      navFeatures: "Fonctions",
      navWatches: "Garmin",
      navPrivacy: "Confidentialité",
      navFaq: "FAQ",
      btnAvailability: "Sur Google Play",
      btnAvailabilityShort: "Google Play",

      heroBadge: "Randonnée · Vélo · Course · Marche",
      heroTitle: "Une seule app,<br>quatre disciplines.",
      heroLead: "Naviguez hors ligne en montagne, à vélo et en ville. Gratuit, sans compte ni pub.",
      btnHeroDownload: "Gratuit sur Google Play",
      btnHeroExplore: "Voir la vidéo",

      spec1Val: "4 sports",
      spec1Lbl: "Moteurs dédiés",
      spec2Val: "1–50 km",
      spec2Lbl: "Cartes offline",
      spec3Val: "GPX · KML",
      spec3Lbl: "Export libre",
      spec4Val: "0 €",
      spec4Lbl: "Zéro pub",

      mTrekShort: "Rando",
      mTrekHint: "Sentiers et ferratas",
      mBikeShort: "Vélo",
      mBikeHint: "4 profils vélo",
      mRunShort: "Course",
      mRunHint: "Route et trail",
      mWalkShort: "Marche",
      mWalkHint: "Parcs et ville",

      discIntroNum: "01 / MODES",
      discIntroTitle: "Un moteur par sport.",
      discIntroDesc: "Cartes, parcours et métriques s’adaptent à l’activité.",

      trekTag: "01 · Montagne",
      trekTitle: "Randonnée & Montagne",
      trekDesc: "Sentiers T1–T6, ferratas en option et relief avant de partir.",
      trekF1: "<strong>Pentes &gt;30°</strong> et relief 3D hors ligne",
      trekF2: "<strong>Météo sommet</strong>, coucher et GPS Eco 5 s",
      trekF3: "<strong>Côtes live</strong>, retour trace et parking",
      trekPill: "Compatible GPX officiels",

      bikeTag: "02 · Deux-roues",
      bikeTitle: "Vélo",
      bikeDesc: "Guidage clair au guidon avec estimation du sol.",
      bikeF1: "<strong>4 profils :</strong> Route, Ville, Gravel et VTT",
      bikeF2: "<strong>A→B, A↔B et Boucle</strong> avec points d’eau",
      bikeF3: "<strong>Côtes live</strong>, voix et usure vélo",
      bikePill: "Asphalte, piste, gravier ou sentier",

      runTag: "03 · Allure",
      runTitle: "Course",
      runDesc: "Route ou trail avec annonces vocales au km.",
      runF1: "<strong>2 profils :</strong> Route et Trail",
      runF2: "<strong>Splits 1 km</strong>, allure live et objectifs",
      runF3: "<strong>Voix dédiée</strong> et usure chaussures",
      runPill: "Allure en direct, zéro distraction",

      walkTag: "04 · Quotidien",
      walkTitle: "Marche",
      walkDesc: "Carte simple pour parcs, allées et balades.",
      walkF1: "<strong>Fontaines et parking</strong> en un geste",
      walkF2: "<strong>Boucles et A↔B</strong> distance ou durée",
      walkF3: "<strong>Pas, calories</strong> et 20 médailles",
      walkPill: "Épurée pour tous les jours",

      showNum: "02 / DANS L’APP",
      showTitle: "Conçue pour rester lisible dehors.",
      showDesc: "Trois gestes du parcours à l’historique.",
      videoKicker: "Démo Android · 28 s",
      videoTitle: "Traccialto en action",
      videoDesc: "4 sports, côtes live, 4 profils vélo et Replay 3D.",
      videoPlayBtn: "Regarder (28 s)",
      videoAria: "Vidéo de démonstration Traccialto sur Android",
      videoFallback: "Votre navigateur ne prend pas en charge la vidéo HTML5.",

      s1Title: "Choisissez",
      s1Desc: "Sport, carte et métriques dédiées.",
      s2Title: "Préparez",
      s2Desc: "Étapes, GPX ou zone offline 1–50 km.",
      s3Title: "Partez",
      s3Desc: "Enregistrez et consultez l’historique.",

      featNum: "03 / FONCTIONS",
      featIntroTitle: "L’essentiel sur le terrain.",
      featIntroDesc: "Quatre fonctions clés, toutes à 0 €.",

      feat1Tag: "Cartes & 3D",
      feat1Title: "Relief 3D et pentes >30°",
      feat1Desc: "Chargez des zones sans trace et repérez les pentes hors ligne.",
      feat1BoxHead: "PENTES >30°",
      feat1BoxBadge: "HORS LIGNE",
      feat1Slope1: "Raide",
      feat1Slope2: "Exigeant",
      feat1Slope3: "Très raide",
      feat1Slope4: "Parois",

      feat2Tag: "Planification",
      feat2Title: "A→B, A↔B et Boucles",
      feat2Desc: "Revêtement et points d’eau visibles en un geste.",
      feat2BoxHead: "EXEMPLE",
      feat2BoxBadge: "BOUCLE",
      feat2Dist: "Distance",
      feat2Gain: "D+",
      feat2Est: "Durée",
      feat2Surf1: "Piste cycl.",
      feat2Surf2: "Asphalte",
      feat2Surf3: "Gravier",
      feat2Surf4: "Sentier",

      feat3Tag: "Batterie & Lumière",
      feat3Title: "Autonomie et retour serein",
      feat3Desc: "Consommation réduite et lumière restante toujours visibles.",
      feat3C1: "AMOLED noir",
      feat3C2: "GPS Eco 5 s",
      feat3C3: "Coucher offline",
      feat3C4: "Météo sommet",

      feat4Tag: "Live & Historique",
      feat4Title: "Côtes, coupe auto et Replay",
      feat4Desc: "Complet sur le terrain comme au retour, sans abonnement.",
      feat4C1: "Côtes live",
      feat4C2: "Coupe auto",
      feat4C3: "SOS 112 & Live",
      feat4C4: "Replay 3D",

      incNum: "TOUT À 0 €",
      incTitle: "Payant ailleurs. Gratuit ici.",
      incDesc: "Zéro paywall, zéro essai, zéro pub.",
      incDrawerBtn: "Fiche technique complète (4 catégories)",
      incFreeBadge: "0 €",
      incC1Title: "Cartes & Planner",
      incC1I1: "<strong>Zones offline 1–50 km</strong>, 3D DEM et pentes &gt;30°",
      incC1I2: "<strong>4 moteurs :</strong> Rando (T1–T6/ferratas), Vélo (4), Course (2), Marche",
      incC1I3: "<strong>A→B, A↔B, Boucles</strong>, eau 1 geste et accès départ",
      incC1I4: "<strong>GPX 1.1 &amp; KML</strong> avec waypoints et parking",
      incC2Title: "Navigation Live",
      incC2I1: "<strong>Côtes live hors ligne</strong> et écart d’allure",
      incC2I2: "<strong>GPS Eco 5s</strong>, pause auto, AMOLED et TracBack",
      incC2I3: "<strong>Météo sommet</strong> et coucher du soleil offline",
      incC2I4: "<strong>Voix dédiée</strong>, SOS 112/Morse et Live AES-GCM 8 h",
      incC3Title: "Historique & Pro",
      incC3I1: "<strong>Coupe parking</strong>, Trip Trim et fusion 2 sorties",
      incC3I2: "<strong>Objectifs :</strong> séries et 20 médailles",
      incC3I3: "<strong>Analyse Pro :</strong> Charge 12 sem., GAP, VAM, FC/Puiss. et usure",
      incC3I4: "<strong>Replay 3D</strong>, Stories masquées et export HTML",
      incC4Title: "Confidentialité",
      incC4I1: "<strong>Sans compte</strong> obligatoire",
      incC4I2: "<strong>Zéro pub</strong> et zéro SDK de suivi",
      incC4I3: "<strong>Backup Drive</strong> privé (<code>appDataFolder</code>)",
      incC4I4: "<strong>Amis en option</strong> (<code>@username</code>, <code>drive.file</code>)",

      watchNum: "04 / GARMIN",
      watchTitle: "Aussi sur 211 montres Garmin.",
      watchDesc: "Bluetooth direct, zéro cloud externe.",
      watchVideoKicker: "Garmin Connect IQ · 16 s",
      watchVideoTitle: "Traccialto au poignet",
      watchVideoDesc: "Côtes live, radar virages et eau, boussole offline et AMOLED.",
      watchPlayBtn: "Regarder (16 s)",
      watchVideoAria: "Vidéo de démonstration Traccialto pour montres Garmin Connect IQ",
      watchWearKicker: "Avec mobile",
      watchWearTitle: "Compagnon Bluetooth",
      watchWearDesc: "Mobile rangé : virages, côtes et fontaines par vibration au poignet.",
      watchGarminKicker: "Sans mobile",
      watchGarminTitle: "Autonome hors ligne",
      watchGarminDesc: "Écran MIP/AMOLED, FIT natif, boussole eau offline et synchro auto.",

      privNum: "05 / CONFIDENTIALITÉ",
      privTitle: "Vos traces vous appartiennent.",
      privDesc: "Aucun compte requis. Sauvegarde et partage sur demande.",
      privBtn: "Confidentialité",
      privB1Title: "Historique local",
      privB1Desc: "Sur le téléphone, exportable à tout moment.",
      privB2Title: "Sauvegarde Google Drive",
      privB2Desc: "Uniquement dans votre dossier privé Drive.",
      privB4Title: "Amis et Live en option",
      privB4Desc: "Pseudo public et lien chiffré.",
      privB3Title: "Zéro suivi",
      privB3Desc: "Ni cookie, ni statistique, ni pub.",

      faqNum: "06 / FAQ",
      faqTitle: "Questions fréquentes.",
      faqDesc: "L’essentiel avant de télécharger.",
      q1: "Est-ce vraiment gratuit ?",
      a1: "Oui. Toutes les fonctions et mises à jour sont à 0 €, sans pub ni abonnement.",
      q2: "Ça marche hors ligne ?",
      a2: "Oui. Une fois la zone et le DEM téléchargés, vous naviguez sans réseau. Recherche et météo demandent du réseau.",
      q3: "Quelles montres Garmin ?",
      a3: "211 modèles Garmin Connect IQ en Bluetooth direct, avec mobile ou seuls sans cloud.",
      q4: "Compte requis ? Quel Android ?",
      a4: "Non. Android 8.0+ (IT, EN, FR, ES, DE). Export GPX, KML et HTML libre.",

      closingTag: "Prêt à partir",
      closingTitle: "Emportez juste l’essentiel.",
      closingDesc: "Gratuit sur Google Play pour les 4 sports.",
      closingBtn: "Gratuit sur Google Play",
      qrTitle: "Sur ordinateur ?",
      qrDesc: "Scannez le QR au téléphone",
      closingFoot: "Android 8+ · Gratuit · Sans pub",
      footerCopy: "© 2026 Traccialto · Projet outdoor indépendant"
    },

    es: {
      pageTitle: "Traccialto — Senderismo, Bici, Carrera y Caminata Offline Gratis",
      pageDesc: "App GPS outdoor gratis para Android (0 €, sin cuenta ni anuncios): mapas offline 1–50 km, 3D DEM, pendientes >30°, subidas live y Garmin Connect IQ.",
      skipToContent: "Ir al contenido",
      brandAria: "Traccialto inicio",
      navAria: "Menú principal",
      langAria: "Idioma",
      modesGalleryAria: "Explora las 4 actividades outdoor",
      trekImgAlt: "Senderismo en montaña junto a un lago alpino",
      bikeImgAlt: "Bicicleta gravel en un puerto de montaña",
      runImgAlt: "Carrera junto a senda peatonal y río",
      walkImgAlt: "Caminata por paseo arbolado junto al lago",
      feat1BoxAria: "Franjas de pendiente local y zonas sin conexión",
      feat2BoxAria: "Parámetros de bucle y reparto de firme",
      qrAlt: "Código QR para abrir Traccialto en Google Play",
      footerPrivacyLink: "Privacidad",

      navActivities: "Modos",
      navFeatures: "Funciones",
      navWatches: "Garmin",
      navPrivacy: "Privacidad",
      navFaq: "FAQ",
      btnAvailability: "En Google Play",
      btnAvailabilityShort: "Google Play",

      heroBadge: "Senderismo · Bici · Carrera · Caminata",
      heroTitle: "Una sola app,<br>cuatro disciplinas.",
      heroLead: "Navega sin conexión por montaña, bici y ciudad. Gratis, sin cuenta ni anuncios.",
      btnHeroDownload: "Gratis en Google Play",
      btnHeroExplore: "Ver vídeo",

      spec1Val: "4 deportes",
      spec1Lbl: "Motores propios",
      spec2Val: "1–50 km",
      spec2Lbl: "Mapas offline",
      spec3Val: "GPX · KML",
      spec3Lbl: "Export libre",
      spec4Val: "0 €",
      spec4Lbl: "Sin anuncios",

      mTrekShort: "Senderismo",
      mTrekHint: "Senderos y ferratas",
      mBikeShort: "Bici",
      mBikeHint: "4 perfiles bici",
      mRunShort: "Carrera",
      mRunHint: "Asfalto y trail",
      mWalkShort: "Caminata",
      mWalkHint: "Parques y ciudad",

      discIntroNum: "01 / MODOS",
      discIntroTitle: "Un motor por deporte.",
      discIntroDesc: "Mapas, rutas y métricas se adaptan a tu actividad.",

      trekTag: "01 · Montaña",
      trekTitle: "Senderismo y Montaña",
      trekDesc: "Senderos T1–T6, ferratas opcionales y cotas antes de salir.",
      trekF1: "<strong>Pendientes &gt;30°</strong> y relieve 3D offline",
      trekF2: "<strong>Meteo en cima</strong>, ocaso y GPS Eco 5 s",
      trekF3: "<strong>Subidas live</strong>, regreso y parking",
      trekPill: "Compatible con GPX oficiales",

      bikeTag: "02 · Dos ruedas",
      bikeTitle: "Bicicleta",
      bikeDesc: "Rutas claras desde el manillar con tipo de firme.",
      bikeF1: "<strong>4 perfiles:</strong> Carretera, Ciudad, Gravel y MTB",
      bikeF2: "<strong>A→B, A↔B y Bucle</strong> con fuentes 1 toque",
      bikeF3: "<strong>Subidas live</strong>, voz y desgaste bici",
      bikePill: "Asfalto, carril, tierra o sendero",

      runTag: "03 · Ritmo",
      runTitle: "Carrera",
      runDesc: "Asfalto o trail con avisos vocales cada km.",
      runF1: "<strong>2 perfiles:</strong> Asfalto y Trail",
      runF2: "<strong>Parciales 1 km</strong>, ritmo live y metas",
      runF3: "<strong>Avisos de voz</strong> y desgaste zapatillas",
      runPill: "Ritmo al instante, sin distracciones",

      walkTag: "04 · Diario",
      walkTitle: "Caminata",
      walkDesc: "Mapa esencial para parques y paseos urbanos.",
      walkF1: "<strong>Fuentes y parking</strong> en un toque",
      walkF2: "<strong>Bucles y A↔B</strong> por distancia o tiempo",
      walkF3: "<strong>Pasos, calorías</strong> y 20 medallas",
      walkPill: "Sencilla y limpia cada día",

      showNum: "02 / DENTRO DE LA APP",
      showTitle: "Diseñada para leerse bien fuera.",
      showDesc: "Tres pasos de la ruta al historial.",
      videoKicker: "Demo Android · 28 s",
      videoTitle: "Traccialto en acción",
      videoDesc: "4 deportes, subidas live, 4 perfiles bici y Replay 3D.",
      videoPlayBtn: "Ver (28 s)",
      videoAria: "Vídeo demostrativo de Traccialto en Android",
      videoFallback: "Tu navegador no admite vídeo HTML5.",

      s1Title: "Elige",
      s1Desc: "Deporte, mapa y métricas propias.",
      s2Title: "Prepara",
      s2Desc: "Puntos, GPX o mapa offline 1–50 km.",
      s3Title: "Sal",
      s3Desc: "Graba y revisa tiempos en historial.",

      featNum: "03 / FUNCIONES",
      featIntroTitle: "Lo esencial en ruta.",
      featIntroDesc: "Cuatro funciones clave, todas por 0 €.",

      feat1Tag: "Mapas y 3D",
      feat1Title: "Relieve 3D y pendientes >30°",
      feat1Desc: "Descarga zonas sin ruta previa y evalúa zonas fuertes offline.",
      feat1BoxHead: "PENDIENTES >30°",
      feat1BoxBadge: "OFFLINE",
      feat1Slope1: "Pronunciado",
      feat1Slope2: "Exigente",
      feat1Slope3: "Muy duro",
      feat1Slope4: "Paredes",

      feat2Tag: "Planificación",
      feat2Title: "A→B, A↔B y Bucles",
      feat2Desc: "Consulta firme y fuentes en un toque antes de salir.",
      feat2BoxHead: "EJEMPLO",
      feat2BoxBadge: "BUCLE",
      feat2Dist: "Distancia",
      feat2Gain: "D+",
      feat2Est: "Estima",
      feat2Surf1: "Carril bici",
      feat2Surf2: "Asfalto",
      feat2Surf3: "Tierra",
      feat2Surf4: "Sendero",

      feat3Tag: "Batería y Luz",
      feat3Title: "Autonomía y regreso seguro",
      feat3Desc: "Menos consumo y luz restante siempre a la vista offline.",
      feat3C1: "AMOLED negro",
      feat3C2: "GPS Eco 5 s",
      feat3C3: "Ocaso offline",
      feat3C4: "Meteo en cima",

      feat4Tag: "Live e Historial",
      feat4Title: "Subidas, recorte y Replay",
      feat4Desc: "Herramientas completas en ruta y al volver, sin cuotas.",
      feat4C1: "Subidas live",
      feat4C2: "Recorte auto",
      feat4C3: "SOS 112 & Live",
      feat4C4: "Replay 3D",

      incNum: "TODO POR 0 €",
      incTitle: "En otras se paga. Aquí gratis.",
      incDesc: "Cero pagos, cero pruebas, cero anuncios.",
      incDrawerBtn: "Ficha técnica completa (4 categorías)",
      incFreeBadge: "0 €",
      incC1Title: "Mapas y Planner",
      incC1I1: "<strong>Zonas offline 1–50 km</strong>, 3D DEM y &gt;30°",
      incC1I2: "<strong>4 motores:</strong> Senderismo (T1–T6/ferratas), Bici (4), Carrera (2), Caminata",
      incC1I3: "<strong>A→B, A↔B, Bucles</strong>, agua 1 toque y guía inicio",
      incC1I4: "<strong>GPX 1.1 y KML</strong> con waypoints y parking",
      incC2Title: "Navegación Live",
      incC2I1: "<strong>Subidas live offline</strong> y ritmo comparado",
      incC2I2: "<strong>GPS Eco 5s</strong>, pausa auto, AMOLED y TracBack",
      incC2I3: "<strong>Meteo en cima</strong> y puesta de sol offline",
      incC2I4: "<strong>Voz a medida</strong>, SOS 112/Morse y Live AES-GCM 8 h",
      incC3Title: "Historial y Pro",
      incC3I1: "<strong>Recorte parking</strong>, Trip Trim y unir 2 salidas",
      incC3I2: "<strong>Logros:</strong> metas, rachas y 20 medallas",
      incC3I3: "<strong>Análisis Pro:</strong> Carga 12 sem., GAP, VAM, FC/Pot. y desgaste",
      incC3I4: "<strong>Replay 3D</strong>, Historias protegidas y export HTML",
      incC4Title: "Privacidad y Sync",
      incC4I1: "<strong>Sin cuenta</strong> obligatoria",
      incC4I2: "<strong>Cero anuncios</strong> y cero SDK de rastreo",
      incC4I3: "<strong>Copia Drive</strong> privada (<code>appDataFolder</code>)",
      incC4I4: "<strong>Amigos opcional</strong> (<code>@username</code>, <code>drive.file</code>)",

      watchNum: "04 / GARMIN",
      watchTitle: "También en 211 relojes Garmin.",
      watchDesc: "Bluetooth directo, cero nube externa.",
      watchVideoKicker: "Garmin Connect IQ · 16 s",
      watchVideoTitle: "Traccialto en tu muñeca",
      watchVideoDesc: "Subidas live, radar cruces y agua, brújula offline y AMOLED.",
      watchPlayBtn: "Ver (16 s)",
      watchVideoAria: "Vídeo demostrativo Traccialto para relojes Garmin Connect IQ",
      watchWearKicker: "Con móvil",
      watchWearTitle: "Companion Bluetooth",
      watchWearDesc: "Móvil guardado: giros, subidas y fuentes por vibración en la muñeca.",
      watchGarminKicker: "Sin móvil",
      watchGarminTitle: "Autónomo offline",
      watchGarminDesc: "Pantalla MIP/AMOLED, FIT nativo, brújula offline y sync al volver.",

      privNum: "05 / PRIVACIDAD",
      privTitle: "Tus rutas son solo tuyas.",
      privDesc: "Sin cuenta obligatoria. Copia y envío solo si tú los activas.",
      privBtn: "Privacidad",
      privB1Title: "Historial en el móvil",
      privB1Desc: "En local, exportable cuando quieras.",
      privB2Title: "Copia en Google Drive",
      privB2Desc: "Solo en tu carpeta privada de Drive.",
      privB4Title: "Amigos y Live opcionales",
      privB4Desc: "Usuario público y enlace cifrado.",
      privB3Title: "Cero rastreo",
      privB3Desc: "Sin cookies, estadísticas ni anuncios.",

      faqNum: "06 / FAQ",
      faqTitle: "Preguntas frecuentes.",
      faqDesc: "Lo esencial antes de descargar.",
      q1: "¿Es realmente gratis?",
      a1: "Sí. Todas las funciones y mejoras por 0 €, sin anuncios ni cuotas.",
      q2: "¿Funciona sin cobertura?",
      a2: "Sí. Con la zona offline y el DEM bajados navegas sin señal. Búsqueda y meteo requieren red.",
      q3: "¿Qué relojes Garmin admite?",
      a3: "211 modelos Garmin Connect IQ por Bluetooth directo, con móvil o solos sin nube.",
      q4: "¿Hace falta cuenta? ¿Qué Android?",
      a4: "No. Android 8.0+ (IT, EN, FR, ES, DE). Export GPX, KML y HTML siempre libre.",

      closingTag: "Listo para salir",
      closingTitle: "Lleva solo lo esencial.",
      closingDesc: "Gratis en Google Play para los 4 deportes.",
      closingBtn: "Gratis en Google Play",
      qrTitle: "¿En el ordenador?",
      qrDesc: "Escanea el QR con el móvil",
      closingFoot: "Android 8+ · Gratis · Sin ads",
      footerCopy: "© 2026 Traccialto · Proyecto outdoor independiente"
    },

    de: {
      pageTitle: "Traccialto — Wandern, Rad, Laufen & Spazieren Offline Gratis",
      pageDesc: "Kostenlose Outdoor-GPS-App für Android (0 €, ohne Konto/Werbung): 1–50 km Offline-Karten, 3D DEM, >30° Hangneigung, Live-Anstiege & Garmin Connect IQ.",
      skipToContent: "Zum Inhalt springen",
      brandAria: "Traccialto Startseite",
      navAria: "Hauptmenü",
      langAria: "Sprache",
      modesGalleryAria: "Entdecke die 4 Outdoor-Aktivitäten",
      trekImgAlt: "Wandern im Gebirge an einem Bergsee",
      bikeImgAlt: "Gravelbike auf einem Gebirgspass",
      runImgAlt: "Laufen auf einem Weg am Fluss",
      walkImgAlt: "Spaziergang auf einer Allee am See",
      feat1BoxAria: "Lokale Hangneigungsstufen und Offline-Gebiete",
      feat2BoxAria: "Rundtour-Parameter und Untergrund-Verteilung",
      qrAlt: "QR-Code zum Öffnen von Traccialto bei Google Play",
      footerPrivacyLink: "Datenschutz",

      navActivities: "Modi",
      navFeatures: "Funktionen",
      navWatches: "Garmin",
      navPrivacy: "Datenschutz",
      navFaq: "FAQ",
      btnAvailability: "Bei Google Play",
      btnAvailabilityShort: "Google Play",

      heroBadge: "Wandern · Radfahren · Laufen · Spazieren",
      heroTitle: "Eine App,<br>vier Disziplinen.",
      heroLead: "Offline navigieren in Bergen, auf dem Rad und in der Stadt. Gratis, ohne Konto oder Werbung.",
      btnHeroDownload: "Gratis bei Google Play",
      btnHeroExplore: "Video ansehen",

      spec1Val: "4 Sportarten",
      spec1Lbl: "Eigene Engines",
      spec2Val: "1–50 km",
      spec2Lbl: "Offline-Karten",
      spec3Val: "GPX · KML",
      spec3Lbl: "Freier Export",
      spec4Val: "0 €",
      spec4Lbl: "Werbefrei",

      mTrekShort: "Wandern",
      mTrekHint: "Wege & Klettersteige",
      mBikeShort: "Radfahren",
      mBikeHint: "4 Radprofile",
      mRunShort: "Laufen",
      mRunHint: "Straße & Trail",
      mWalkShort: "Spazieren",
      mWalkHint: "Parks & Stadt",

      discIntroNum: "01 / MODI",
      discIntroTitle: "Eine Engine pro Sportart.",
      discIntroDesc: "Karten, Routen und Werte passen sich an.",

      trekTag: "01 · Berge",
      trekTitle: "Wandern & Berge",
      trekDesc: "T1–T6-Wege, Klettersteige optional und Höhenprofil vorab.",
      trekF1: "<strong>&gt;30°-Hänge</strong> &amp; 3D-Relief offline",
      trekF2: "<strong>Gipfelwetter</strong>, Sonnenuntergang &amp; Eco 5 s",
      trekF3: "<strong>Live-Anstiege</strong>, TracBack &amp; Parkplatz",
      trekPill: "Kompatibel mit offiziellen GPX",

      bikeTag: "02 · Zwei Räder",
      bikeTitle: "Radfahren",
      bikeDesc: "Klare Lenker-Routen mit Untergrund-Schätzung.",
      bikeF1: "<strong>4 Profile:</strong> Rennrad, City, Gravel &amp; MTB",
      bikeF2: "<strong>A→B, A↔B &amp; Rundtour</strong> mit Wasser-Tipp",
      bikeF3: "<strong>Live-Anstiege</strong>, Sprache &amp; Verschleiß",
      bikePill: "Asphalt, Radweg, Schotter oder Trail",

      runTag: "03 · Tempo",
      runTitle: "Laufen",
      runDesc: "Straße oder Trail mit Ansagen jeden Kilometer.",
      runF1: "<strong>2 Profile:</strong> Straße &amp; Trail",
      runF2: "<strong>1-km-Splits</strong>, Live-Tempo &amp; Ziele",
      runF3: "<strong>Sprachansagen</strong> &amp; Schuh-Verschleiß",
      runPill: "Tempo live, ohne Ablenkung",

      walkTag: "04 · Alltag",
      walkTitle: "Spazieren",
      walkDesc: "Aufgeräumte Karte für Parks und Spaziergänge.",
      walkF1: "<strong>Brunnen &amp; Parkplatz</strong> in 1 Tipp",
      walkF2: "<strong>Rundtour &amp; A↔B</strong> nach Distanz/Zeit",
      walkF3: "<strong>Schritte, Kalorien</strong> &amp; 20 Abzeichen",
      walkPill: "Schlicht und klar für jeden Tag",

      showNum: "02 / IN DER APP",
      showTitle: "Draußen sofort klar lesbar.",
      showDesc: "Drei Schritte von der Tour zum Verlauf.",
      videoKicker: "Android-Demo · 28 s",
      videoTitle: "Traccialto in Aktion",
      videoDesc: "4 Sportarten, Anstiege, 4 Radprofile & 3D-Replay.",
      videoPlayBtn: "Abspielen (28 s)",
      videoAria: "Demo-Video von Traccialto für Android",
      videoFallback: "Dein Browser unterstützt kein HTML5-Video.",

      s1Title: "Wählen",
      s1Desc: "Sportart, Karte & eigene Werte.",
      s2Title: "Planen",
      s2Desc: "Punkte, GPX oder 1–50 km offline.",
      s3Title: "Starten",
      s3Desc: "Aufzeichnen und im Verlauf prüfen.",

      featNum: "03 / FUNKTIONEN",
      featIntroTitle: "Das Wesentliche unterwegs.",
      featIntroDesc: "Vier Kernfunktionen, alle für 0 €.",

      feat1Tag: "Karten & 3D",
      feat1Title: "3D-Gelände & >30°-Hänge",
      feat1Desc: "Zonen ohne Track laden und Steilhänge offline prüfen.",
      feat1BoxHead: ">30°-HÄNGE",
      feat1BoxBadge: "OFFLINE",
      feat1Slope1: "Steil",
      feat1Slope2: "Fordernd",
      feat1Slope3: "Sehr steil",
      feat1Slope4: "Wände",

      feat2Tag: "Planung",
      feat2Title: "A→B, A↔B & Rundtour",
      feat2Desc: "Untergrund und Brunnen in einem Tipp vorab sehen.",
      feat2BoxHead: "BEISPIEL",
      feat2BoxBadge: "RUNDTOUR",
      feat2Dist: "Distanz",
      feat2Gain: "Hm+",
      feat2Est: "Dauer",
      feat2Surf1: "Radweg",
      feat2Surf2: "Asphalt",
      feat2Surf3: "Schotter",
      feat2Surf4: "Trail",

      feat3Tag: "Akku & Licht",
      feat3Title: "Laufzeit & sicher zurück",
      feat3Desc: "Weniger Verbrauch und Restlicht immer offline im Blick.",
      feat3C1: "AMOLED schwarz",
      feat3C2: "GPS Eco 5 s",
      feat3C3: "Sonne offline",
      feat3C4: "Gipfelwetter",

      feat4Tag: "Live & Verlauf",
      feat4Title: "Anstiege, Schnitt & Replay",
      feat4Desc: "Komplett unterwegs und danach – ohne Abo.",
      feat4C1: "Live-Anstiege",
      feat4C2: "Auto-Schnitt",
      feat4C3: "SOS 112 & Live",
      feat4C4: "3D-Replay",

      incNum: "ALLES FÜR 0 €",
      incTitle: "Anderswo Abo. Hier gratis.",
      incDesc: "Keine Paywall, kein Test, keine Werbung.",
      incDrawerBtn: "Vollständige Technik-Liste (4 Kategorien)",
      incFreeBadge: "0 €",
      incC1Title: "Karten & Planer",
      incC1I1: "<strong>1–50 km Offline-Zonen</strong>, 3D-DEM &amp; &gt;30°",
      incC1I2: "<strong>4 Engines:</strong> Wandern (T1–T6), Rad (4), Laufen (2), Spazieren",
      incC1I3: "<strong>A→B, A↔B, Rundtour</strong>, Wasser &amp; Startführung",
      incC1I4: "<strong>GPX 1.1 &amp; KML</strong> mit Waypoints &amp; Parkplatz",
      incC2Title: "Live-Navigation",
      incC2I1: "<strong>Offline Live-Anstiege</strong> &amp; Tempoabstand",
      incC2I2: "<strong>GPS Eco 5s</strong>, Auto-Pause, AMOLED &amp; TracBack",
      incC2I3: "<strong>Gipfelwetter</strong> &amp; Sonnenuntergang offline",
      incC2I4: "<strong>Sprache</strong>, SOS 112/Morse &amp; Live AES-GCM 8 h",
      incC3Title: "Verlauf & Pro",
      incC3I1: "<strong>Parkplatz-Schnitt</strong>, Trim &amp; 2 Touren vereinen",
      incC3I2: "<strong>Erfolge:</strong> Ziele, Serien &amp; 20 Abzeichen",
      incC3I3: "<strong>Pro-Daten:</strong> 12-Wo.-Last, GAP, VAM, HF/Watt &amp; Verschleiß",
      incC3I4: "<strong>3D-Replay</strong>, Foto-Stories &amp; HTML-Export",
      incC4Title: "Datenschutz",
      incC4I1: "<strong>Kein Konto</strong> nötig",
      incC4I2: "<strong>Keine Werbung</strong> &amp; keine Tracking-SDKs",
      incC4I3: "<strong>Drive-Backup</strong> privat (<code>appDataFolder</code>)",
      incC4I4: "<strong>Freunde optional</strong> (<code>@username</code>, <code>drive.file</code>)",

      watchNum: "04 / GARMIN",
      watchTitle: "Auch auf 211 Garmin-Uhren.",
      watchDesc: "Direktes Bluetooth, null Cloud.",
      watchVideoKicker: "Garmin Connect IQ · 16 s",
      watchVideoTitle: "Traccialto am Handgelenk",
      watchVideoDesc: "Live-Anstiege, Abzweig- & Wasserradar, Kompass & AMOLED.",
      watchPlayBtn: "Abspielen (16 s)",
      watchVideoAria: "Demo-Video Traccialto für Garmin Connect IQ Uhren",
      watchWearKicker: "Mit Handy",
      watchWearTitle: "Bluetooth-Begleiter",
      watchWearDesc: "Handy verstaut: Abzweige, Anstiege & Wasser per Vibration am Arm.",
      watchGarminKicker: "Ohne Handy",
      watchGarminTitle: "Autark offline",
      watchGarminDesc: "MIP/AMOLED, natives FIT, Wasserkompass & Auto-Sync danach.",

      privNum: "05 / DATENSCHUTZ",
      privTitle: "Deine Routen gehören dir.",
      privDesc: "Kein Pflichtkonto. Backup und Teilen nur auf Wunsch.",
      privBtn: "Datenschutz",
      privB1Title: "Verlauf auf dem Handy",
      privB1Desc: "Lokal gespeichert, jederzeit exportierbar.",
      privB2Title: "Google Drive-Backup",
      privB2Desc: "Nur in deinem privaten Drive-Ordner.",
      privB4Title: "Freunde & Live optional",
      privB4Desc: "Öffentlicher Name & verschlüsselter Link.",
      privB3Title: "Kein Tracking",
      privB3Desc: "Keine Cookies, Statistik oder Werbung.",

      faqNum: "06 / FAQ",
      faqTitle: "Häufige Fragen.",
      faqDesc: "Das Wichtigste vor dem Download.",
      q1: "Wirklich kostenlos?",
      a1: "Ja. Alle Funktionen und Updates für 0 €, ohne Werbung oder Abo.",
      q2: "Läuft es ohne Netz?",
      a2: "Ja. Mit Offline-Zone und DEM navigierst du ohne Empfang. Suche & Wetter brauchen Netz.",
      q3: "Welche Garmin-Uhren passen?",
      a3: "211 Garmin Connect IQ Modelle per Bluetooth – gekoppelt oder autark ohne Cloud.",
      q4: "Konto nötig? Welches Android?",
      a4: "Nein. Android 8.0+ (IT, EN, FR, ES, DE). Freier GPX-, KML- und HTML-Export.",

      closingTag: "Bereit für draußen",
      closingTitle: "Nimm nur das Wesentliche mit.",
      closingDesc: "Gratis bei Google Play für alle 4 Sportarten.",
      closingBtn: "Gratis bei Google Play",
      qrTitle: "Am Computer?",
      qrDesc: "QR-Code mit dem Handy scannen",
      closingFoot: "Android 8+ · Gratis · Werbefrei",
      footerCopy: "© 2026 Traccialto · Unabhängiges Outdoor-Projekt"
    }
  };

  const VIDEO_SOURCES = {
    traccialto_demo: {
      it: { src: "assets/traccialto_demo.mp4?v=" + VIDEO_VER, poster: "assets/traccialto_demo_poster.webp?v=" + VIDEO_VER },
      en: { src: "assets/traccialto_demo_en.mp4?v=" + VIDEO_VER, poster: "assets/traccialto_demo_poster_en.webp?v=" + VIDEO_VER },
      fr: { src: "assets/traccialto_demo_fr.mp4?v=" + VIDEO_VER, poster: "assets/traccialto_demo_poster_fr.webp?v=" + VIDEO_VER },
      es: { src: "assets/traccialto_demo_es.mp4?v=" + VIDEO_VER, poster: "assets/traccialto_demo_poster_es.webp?v=" + VIDEO_VER },
      de: { src: "assets/traccialto_demo_de.mp4?v=" + VIDEO_VER, poster: "assets/traccialto_demo_poster_de.webp?v=" + VIDEO_VER }
    },
    traccialto_orologi_demo: {
      it: { src: "assets/traccialto_orologi_demo.mp4?v=" + VIDEO_VER, poster: "assets/traccialto_orologi_poster.webp?v=" + VIDEO_VER },
      en: { src: "assets/traccialto_orologi_demo_en.mp4?v=" + VIDEO_VER, poster: "assets/traccialto_orologi_poster_en.webp?v=" + VIDEO_VER },
      fr: { src: "assets/traccialto_orologi_demo_fr.mp4?v=" + VIDEO_VER, poster: "assets/traccialto_orologi_poster_fr.webp?v=" + VIDEO_VER },
      es: { src: "assets/traccialto_orologi_demo_es.mp4?v=" + VIDEO_VER, poster: "assets/traccialto_orologi_poster_es.webp?v=" + VIDEO_VER },
      de: { src: "assets/traccialto_orologi_demo_de.mp4?v=" + VIDEO_VER, poster: "assets/traccialto_orologi_poster_de.webp?v=" + VIDEO_VER }
    }
  };

  function detectLang() {
    const s = localStorage.getItem("traccialto_lang");
    if (s && I18N[s]) return s;
    const nav = (navigator.language || navigator.userLanguage || "en").toLowerCase();
    if (nav.startsWith("it")) return "it";
    if (nav.startsWith("fr")) return "fr";
    if (nav.startsWith("es")) return "es";
    if (nav.startsWith("de")) return "de";
    return "en";
  }

  function updateLocalizedVideos(lang) {
    document.querySelectorAll("video[data-video-base]").forEach(function (video) {
      const base = video.getAttribute("data-video-base");
      const entry = VIDEO_SOURCES[base] && (VIDEO_SOURCES[base][lang] || VIDEO_SOURCES[base].it);
      if (!entry) return;
      const source = video.querySelector("source");
      if (video.getAttribute("poster") !== entry.poster) {
        video.setAttribute("poster", entry.poster);
      }
      if (source && source.getAttribute("src") !== entry.src) {
        const wasPlaying = !video.paused && !video.ended;
        video.pause();
        source.setAttribute("src", entry.src);
        video.load();
        const shell = video.closest(".demo-video-shell");
        const cover = shell ? shell.querySelector(".video-play-cover") : null;
        if (cover && (wasPlaying || cover.hidden)) {
          video.removeAttribute("controls");
          cover.hidden = false;
        }
      }
    });
  }

  function setLanguage(lang) {
    if (!I18N[lang]) lang = "en";
    localStorage.setItem("traccialto_lang", lang);
    document.documentElement.lang = lang;

    const dict = I18N[lang];
    if (dict.pageTitle) document.title = dict.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.pageDesc) metaDesc.setAttribute("content", dict.pageDesc);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-alt");
      if (dict[key] !== undefined) el.setAttribute("alt", dict[key]);
    });

    updateLocalizedVideos(lang);

    document.querySelectorAll(".site-lang-pill button").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-l") === lang);
    });
    const mobToggle = document.querySelector(".lang-toggle-mobile");
    if (mobToggle) mobToggle.textContent = lang.toUpperCase() + " ▾";
  }

  window.setSiteLanguage = setLanguage;

  function activateMode(mode) {
    if (!mode) return;
    document.querySelectorAll(".disc-tab-btn").forEach(function (btn) {
      btn.setAttribute("aria-selected", String(btn.getAttribute("data-mode") === mode));
    });
    document.querySelectorAll(".disc-cell").forEach(function (panel) {
      panel.classList.toggle("is-active", panel.id === "disc-" + mode);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    setLanguage(detectLang());

    const langWrap = document.querySelector(".lang-wrap");
    const mobToggle = document.querySelector(".lang-toggle-mobile");
    if (mobToggle && langWrap) {
      mobToggle.addEventListener("click", function (e) {
        e.stopPropagation();
        const open = !langWrap.classList.contains("open");
        langWrap.classList.toggle("open", open);
        mobToggle.setAttribute("aria-expanded", String(open));
      });
    }

    document.querySelectorAll(".site-lang-pill button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const l = this.getAttribute("data-l");
        if (l) setLanguage(l);
        if (langWrap) langWrap.classList.remove("open");
        if (mobToggle) mobToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.querySelectorAll(".disc-tab-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activateMode(this.getAttribute("data-mode"));
      });
    });

    document.querySelectorAll('.mode-strip[href^="#disc-"]').forEach(function (link) {
      link.addEventListener("click", function () {
        activateMode(this.getAttribute("href").replace("#disc-", ""));
      });
    });

    if (window.location.hash && window.location.hash.startsWith("#disc-")) {
      activateMode(window.location.hash.replace("#disc-", ""));
    }

    document.querySelectorAll(".demo-video-shell").forEach(function (shell) {
      const video = shell.querySelector("video");
      const cover = shell.querySelector(".video-play-cover");
      if (!video || !cover) return;
      video.removeAttribute("controls");
      const launch = function () {
        cover.hidden = true;
        video.setAttribute("controls", "");
        const p = video.play();
        if (p && typeof p.catch === "function") p.catch(function () {});
      };
      cover.addEventListener("click", launch);
      video.addEventListener("play", function () {
        if (!cover.hidden) {
          cover.hidden = true;
          video.setAttribute("controls", "");
        }
      });
    });

    const compactMenu = document.querySelector(".compact-menu");
    document.addEventListener("click", function (event) {
      if (compactMenu && (!compactMenu.contains(event.target) || event.target.closest("a"))) {
        compactMenu.open = false;
      }
      if (langWrap && !langWrap.contains(event.target)) {
        langWrap.classList.remove("open");
        if (mobToggle) mobToggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        if (compactMenu && compactMenu.open) {
          compactMenu.open = false;
          compactMenu.querySelector("summary").focus();
        }
        if (langWrap && langWrap.classList.contains("open")) {
          langWrap.classList.remove("open");
          if (mobToggle) {
            mobToggle.setAttribute("aria-expanded", "false");
            mobToggle.focus();
          }
        }
      }
    });
  });
})();

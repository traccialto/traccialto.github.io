(function () {
  "use strict";

  const I18N = {
    it: {
      pageTitle: "Traccialto — Trekking, Bicicletta, Corsa e Camminata Offline Gratis",
      pageDesc: "App GPS outdoor gratis per Android (0 €, no account o pubblicità): mappe offline 1–50 km, 3D DEM, pendenze >30°, salite live, Garmin Connect IQ e Traguardi per trekking, bici, corsa e camminata.",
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
      footerPrivacyLink: "Informativa Privacy",

      navActivities: "Modalità",
      navFeatures: "Funzioni",
      navPrivacy: "Privacy",
      navFaq: "Domande",
      btnAvailability: "Scarica su Google Play",
      btnAvailabilityShort: "Google Play",

      heroBadge: "Trekking · Bicicletta · Corsa · Camminata",
      heroTitle: "Un’unica app,<br>quattro discipline.",
      heroLead: "Pianifica, naviga offline e rivedi ogni uscita su Android: mappe 1–50 km, 3D DEM, salite live, GPS Eco 5s e sync Garmin Connect IQ. Tutto incluso a 0 €, senza account né pubblicità.",
      btnHeroDownload: "Scarica gratis su Google Play",
      btnHeroExplore: "Guarda l’app in 30 s",

      spec1Val: "4 attività",
      spec1Lbl: "Motori e POI dedicati",
      spec2Val: "1–50 km",
      spec2Lbl: "Zone offline con un tocco",
      spec3Val: "GPX · KML",
      spec3Lbl: "Import ed export HTML 3D",
      spec4Val: "0 € · No ads",
      spec4Lbl: "Senza account obbligatorio",

      mTrekShort: "Trekking",
      mTrekHint: "Sentieri, T1–T6 e ferrate",
      mBikeShort: "Bicicletta",
      mBikeHint: "Ciclovie e manubrio",
      mRunShort: "Corsa",
      mRunHint: "Passo al km e anelli",
      mWalkShort: "Camminata",
      mWalkHint: "Parchi e mappa pulita",

      discIntroNum: "01 / MODALITÀ DEDICATE",
      discIntroTitle: "Quattro attività reali, non un profilo unico adattato.",
      discIntroDesc: "Traccialto non applica una formula generica a tutti gli sport. Ogni modalità adotta motori di calcolo, punti utili sulla mappa, velocità stimate e metriche pensate per chi fa trekking, pedala, corre o cammina.",

      trekTag: "01 · Montagna",
      trekTitle: "Trekking & Montagna",
      trekDesc: "Prepara escursioni e anelli privilegiando i sentieri, includendo su richiesta le vie ferrate mappate (con avviso su attrezzatura e condizioni). Confronta quote, salita e durata stimata prima di partire.",
      trekF1: "<strong>Sentieri CAI T1–T6</strong>, vie ferrate opt-in e <strong>layer pendenze &gt;30°</strong>",
      trekF2: "<strong>Meteo partenza vs vetta</strong>, tramonto offline e <strong>GPS Eco 5s</strong> (8–12 h)",
      trekF3: "<strong>Salite live offline</strong>, ritorno su traccia, senso inverso e segna parcheggio",
      trekPill: "Compatibile con tracce GPX ufficiali CAI e regionali",

      bikeTag: "02 · Due ruote",
      bikeTitle: "Bicicletta",
      bikeDesc: "Algoritmo di routing calibrato per ciclovie, strade bianche e viabilità a basso scorrimento. Schermata ad alto contrasto concepita per essere letta all’istante dal supporto da manubrio.",
      bikeF1: "<strong>3 profili bici:</strong> Strada/Ibrida, Gravel e MTB con stima del fondo",
      bikeF2: "<strong>Salite live offline</strong>, confronto passo e anelli o <strong>A/R</strong> in 1 tap",
      bikeF3: "<strong>Voce, tramonto e meteo</strong> leggibili dal manubrio + usura bici",
      bikePill: "Verifica fondo e accessibilità per la tua bicicletta",

      runTag: "03 · Ritmo",
      runTitle: "Corsa",
      runDesc: "Per corsa su strada o trail sui sentieri: scegli il terreno, ascolta i parziali ogni km e monitora carico, passo in piano, record e obiettivi in un’unica schermata.",
      runF1: "<strong>2 profili Corsa:</strong> Asfalto/Strada e Trail/Sentieri, anelli e <strong>A/R</strong>",
      runF2: "<strong>Confronto passo live</strong>, split 1 km, GAP, Best Efforts e Carico 12 sett.",
      runF3: "<strong>Annunci vocali su misura</strong>, obiettivi, streak e usura scarpe",
      runPill: "Passo recente e medio al km in tempo reale, zero distrazioni",

      walkTag: "04 · Quotidiano",
      walkTitle: "Camminata",
      walkDesc: "Pensata per passeggiate urbane, parchi e sentieri dolci senza la complessità dell’alta quota: ritmo leggero e mappa ripulita dagli elementi non pertinenti.",
      walkF1: "<strong>Mappa essenziale:</strong> parchi, viali, fontane e parcheggio auto 1-tap",
      walkF2: "<strong>Anelli flessibili</strong> per distanza/durata, senso inverso e tasto <strong>A/R</strong>",
      walkF3: "<strong>Passi, calorie, 20 medaglie</strong>, diario foto e taglio automatico in auto",
      walkPill: "Perfetta per passeggiate, parchi e cammini leggeri",

      s1Title: "Scegli l’attività",
      s1Desc: "Trekking, bicicletta, corsa o camminata: metriche, punti sulla mappa e pianificazione seguono la tua scelta.",
      s2Title: "Prepara la tua uscita",
      s2Desc: "Crea tappe, importa una traccia o cerca un anello. Controlla il percorso e scarica le mappe disponibili.",
      s3Title: "Parti e ritrova i tuoi progressi",
      s3Desc: "Segui il percorso o registra liberamente. Al ritorno trovi mappa, tempi e profilo nel tuo storico.",

      showNum: "02 / DENTRO L’APP",
      showTitle: "Progettata per leggersi bene in ogni uscita all’aperto.",
      showDesc: "Guarda 30 secondi di app su Android: navigazione dedicata per tutte e 4 le attività, anelli su misura con zone 1–50 km, Replay 3D e Storie.",

      featNum: "03 / VANTAGGI SUL TERRENO",
      featIntroTitle: "Strumenti costruiti per il terreno reale.",
      featIntroDesc: "Prepara l’itinerario, previeni gli imprevisti e tieni ogni dato chiave leggibile durante la marcia.",

      feat1Tag: "Morfologia & Mappe Offline",
      feat1Title: "Esplora in 3D e previeni i tratti critici offline",
      feat1Desc: "Scarica aree da 1 a 50 km anche senza traccia pronta, osserva versanti in 3D DEM e attiva il layer locale Pendenze >30° senza campo.",
      feat1BoxHead: "LAYER PENDENZE LOCALE >30°",
      feat1BoxBadge: "OFFLINE · DEM 3D",
      feat1Slope1: "Ripido moderato",
      feat1Slope2: "Impegnativo",
      feat1Slope3: "Molto ripido",
      feat1Slope4: "Pareti e canali",
      feat1BoxFoot: "Calcolato in locale dai rilievi DEM · Zone scaricabili 1–50 km",

      feat2Tag: "Itinerari Circolari",
      feat2Title: "Anelli su misura con il fondo stradale giusto",
      feat2Desc: "Imposta distanza, durata e limite al dislivello: valuta il fondo (asfalto, ciclabile, sterrato, sentiero) e crea un A/R con un tocco (richiede rete).",
      feat2BoxHead: "ESEMPIO ANELLO SU MISURA",
      feat2BoxBadge: "TASTO RAPIDO A/R",
      feat2Dist: "Distanza",
      feat2Gain: "Dislivello",
      feat2Est: "Stima",
      feat2Surf1: "Ciclabile",
      feat2Surf2: "Asfalto",
      feat2Surf3: "Sterrato",
      feat2Surf4: "Sentiero",

      feat3Tag: "Efficienza & Rientro",
      feat3Title: "Rientra prima del buio con giorni di batteria",
      feat3Desc: "Schermo AMOLED puro nero, GPS Eco 5 s per risparmiare batteria e tramonto calcolato in locale con meteo in vetta.",
      feat3P1Title: "Schermo AMOLED puro nero",
      feat3P1Desc: "Interfaccia essenziale su sfondo nero per ridurre i consumi durante la marcia.",
      feat3P2Title: "Modalità GPS Eco (5 s)",
      feat3P2Desc: "Riduce la frequenza del fix GPS per escursioni lunghe e trek di più giorni.",
      feat3P3Title: "Tramonto calcolato offline",
      feat3P3Desc: "Orario del crepuscolo, luce residua e avviso di arrivo dopo il buio senza campo.",
      feat3P4Title: "Meteo partenza vs vetta",
      feat3P4Desc: "Confronto vento, raffiche e temporali tra quota iniziale e punto più alto.",

      feat4Tag: "Sul Sentiero & Storico",
      feat4Title: "Salite live, taglio auto e zero abbonamenti",
      feat4Desc: "Tutto quello che serve sul sentiero e a fine uscita — senza funzioni bloccate dietro canoni mensili.",
      feat4P1Title: "Salite live & Rientro offline",
      feat4P1Desc: "Pendenza e D+ residuo live offline, confronto passo, senso inverso sui GPX e TracBack.",
      feat4P2Title: "Riparazione & Taglio in auto",
      feat4P2Desc: "Avviso “Sembri in auto” al parcheggio, unisci 2 uscite divise e Trip Trim senza linee false.",
      feat4P3Title: "Voce, SOS & Live AES-GCM",
      feat4P3Desc: "Annunci vocali regolabili, SOS 112 con torcia Morse, waypoint GPX e Live 8 h.",
      feat4P4Title: "Traguardi, Replay 3D & Pro",
      feat4P4Desc: "Obiettivi, streak, 20 medaglie, Carico 12 sett., usura scarpe/bici ed export HTML/GPX.",

      privNum: "05 / PRIVACY E CONTROLLO",
      privTitle: "I tuoi percorsi appartengono solo a te.",
      privDesc: "Lo storico rimane sul telefono, senza alcun account obbligatorio. Servizi cartografici online, backup Drive, Amici e condivisione live sono gestibili nelle impostazioni e inviano solo i dati necessari alla funzione richiesta.",
      privB1Title: "Il tuo storico sul dispositivo",
      privB1Desc: "Conserva attività e impostazioni sul telefono. Scegli tu quando esportarle o condividerle.",
      privB2Title: "Backup privato su Google Drive",
      privB2Desc: "Sincronizza e ripristina percorsi, diario e foto nella cartella nascosta (appDataFolder) del tuo Google Drive personale, senza server esterni.",
      privB4Title: "Amici e condivisione live facoltativi",
      privB4Desc: "In Amici usi uno @username pubblico senza mostrare email o nome agli altri e salvi i percorsi condivisi sul tuo Drive (drive.file); la sessione Live cifra la posizione con AES-GCM sul telefono.",
      privB3Title: "Zero cookie e zero tracciamento",
      privB3Desc: "Né questo sito né l’app includono Google Analytics, Facebook Pixel o reti pubblicitarie di monetizzazione.",
      privBtn: "Leggi l’informativa completa sulla privacy",

      faqNum: "06 / DOMANDE FREQUENTI",
      faqTitle: "Tutto quello che c’è da sapere.",
      faqDesc: "Risposte semplici e trasparenti su funzioni incluse, funzionamento offline, privacy e compatibilità con i tuoi dispositivi Android.",
      q1: "Traccialto è davvero gratuita senza abbonamenti?",
      a1: "Sì. Non ci sono canoni mensili, funzioni “pro” a pagamento né pubblicità: mappe offline 1–50 km, 3D DEM, pendenze >30°, salite live, GPS Eco 5s, Traguardi, analisi Pro, Replay 3D, taglio auto, unisci uscite e Garmin Connect IQ sono inclusi a 0 €.",
      q2: "Funziona offline dove non c’è campo telefonico?",
      a2: "Sì. Dopo aver scaricato una zona (1–50 km) e i dati DEM, puoi registrare (anche in GPS Eco 5s), seguire o invertire tracce GPX, vedere pendenze >30°, salite live, confronto passo, tramonto e ritorno su traccia 100% offline. Ricerca luoghi, routing online e meteo richiedono rete.",
      q3: "Come funzionano profili bici, salite live e taglio in auto?",
      a3: "In bici scegli Strada/Ibrida, Gravel o MTB con stima del fondo e tasto rapido A/R; lungo la traccia le salite live mostrano pendenza e dislivello residuo offline. Se dimentichi attiva la traccia in auto, Traccialto propone il taglio al parcheggio e nello Storico puoi unire 2 uscite divise.",
      q4: "Posso collegare il mio orologio Garmin Connect IQ?",
      a4: "Sì. L’app supporta direttamente via Bluetooth 211 modelli Garmin Connect IQ (sia in modalità Companion connessa allo smartphone che autonoma offline su orologio, senza cloud esterni).",
      q5: "Come funzionano backup Google Drive, Amici ed export GPX/KML?",
      a5: "Lo storico resta sul telefono ed è sempre esportabile in GPX 1.1 (inclusi waypoint e segna parcheggio), KML o HTML interattivo. Facoltativamente puoi attivare il backup privato nella cartella nascosta (appDataFolder) di Google Drive e scambiare percorsi in Amici tramite @username senza esporre l’email.",
      q6: "Quali dispositivi Android sono supportati e serve un account?",
      a6: "Serve Android 8.0 o successivo e nessun account obbligatorio: installi l’app e parti subito senza registrazione.",

      closingTag: "Pronto per la prossima uscita",
      closingTitle: "Portati solo l’essenziale.",
      closingDesc: "Disponibile su Google Play Store. Scarica l’applicazione gratuita e inizia a esplorare in tutte e 4 le modalità.",
      closingBtn: "Scarica gratis su Google Play",
      qrTitle: "Sei al computer?",
      qrDesc: "Inquadra il QR col telefono per installare",
      closingFoot: "Android 8+ · Gratis · Senza pubblicità",
      navWatches: "Garmin",
      incNum: "TUTTO INCLUSO A 0 €",
      incTitle: "Quello che altrove richiede un abbonamento, qui è gratis.",
      incDesc: "Nessun paywall, nessuna prova a scadenza e nessun account obbligatorio.",
      cmp1Lbl: "Mappe offline 1–50 km & 3D DEM",
      cmp2Lbl: "Salite live, pendenze >30° & Eco",
      cmp3Lbl: "Export GPX 1.1, KML & Replay 3D",
      cmp4Lbl: "Pubblicità, account o paywall",
      cmp4Val: "Zero · Per sempre",
      incDrawerBtn: "Esplora l’elenco completo delle funzioni incluse (4 categorie)",
      videoPlayBtn: "Guarda anteprima (30 s)",
      watchPlayBtn: "Guarda anteprima (16 s)",
      incFreeBadge: "Incluso · 0 €",
      incC1Title: "Pianificazione & Cartografia",
      incC1I1: "<strong>Zone offline 1–50 km</strong>, 3D DEM e layer pendenze &gt;30° locale",
      incC1I2: "<strong>4 motori dedicati:</strong> Trekking (T1–T6/ferrate), Bici (Strada/Gravel/MTB), Corsa, Camminata",
      incC1I3: "<strong>Anelli automatici</strong>, tasto rapido A/R, senso inverso e partenza 1-tap",
      incC1I4: "<strong>Import/Export GPX 1.1 &amp; KML</strong> con waypoint e parcheggio auto 1-tap",
      incC2Title: "Navigazione & Sicurezza Live",
      incC2I1: "<strong>Salite live offline</strong> (D+ residuo, pendenza) e confronto passo",
      incC2I2: "<strong>GPS Eco 5s</strong>, schermo AMOLED nero e ritorno su traccia offline",
      incC2I3: "<strong>Meteo partenza vs vetta</strong> e tramonto calcolato 100% offline",
      incC2I4: "<strong>Voce su misura</strong>, avviso fuori rotta, SOS 112/Morse e Live AES-GCM",
      incC3Title: "Storico, Traguardi & Attrezzatura",
      incC3I1: "<strong>Taglio automatico in auto</strong>, Trip Trim e unisci 2 uscite divise",
      incC3I2: "<strong>Traguardi:</strong> obiettivi, streak, 20 medaglie e Best Efforts",
      incC3I3: "<strong>Analisi Pro:</strong> Carico 12 sett., GAP, VAM, Zone FC/Potenza e usura scarpe/bici",
      incC3I4: "<strong>Replay 3D</strong>, Storie foto con maschera casa ed export HTML interattivo",
      incC4Title: "Privacy & Controllo Totale",
      incC4I1: "<strong>Nessun account obbligatorio:</strong> installi l’app e registri in locale",
      incC4I2: "<strong>Zero pubblicità e zero SDK</strong> di tracciamento o profilazione",
      incC4I3: "<strong>Backup privato Google Drive</strong> nella cartella nascosta <code>appDataFolder</code>",
      incC4I4: "<strong>Sezione Amici facoltativa</strong> con <code>@username</code> senza esporre email",
      watchNum: "04 / OROLOGI GARMIN CONNECT IQ",
      watchTitle: "Anche al polso con Garmin Connect IQ.",
      watchDesc: "Esci con il telefono nello zaino oppure solo con il tuo Garmin: archi FC e velocità, profilo salite live, radar vettoriale incroci e fontane, bussola acqua offline e standby schermo AMOLED, con sincronizzazione Bluetooth diretta nello Storico senza cloud di terze parti.",
      watchWearKicker: "Garmin · Modalità Companion Bluetooth",
      watchWearTitle: "Collegato a Traccialto Android",
      watchWearDesc: "Collegamento Bluetooth diretto telefono–orologio senza cloud esterni: tieni lo smartphone nello zaino e segui svolte, salite e fontane dal polso.",
      watchWearP1: "Radar incroci e deviazione fontane con vibrazione prima delle svolte",
      watchWearP2: "Profilo salite live, distacco passo e archi FC/velocità in tempo reale",
      watchWearP3: "Comandi rapidi pausa/acqua dal polso e battito integrato nello Storico Android",
      watchGarminKicker: "Garmin · Modalità Autonoma Offline",
      watchGarminTitle: "100% indipendente su 211 modelli",
      watchGarminDesc: "Esci anche senza telefono: quadrante adattivo MIP/AMOLED (208×208–466×466 e rettangolari), registrazione FIT nativa e importazione automatica al rientro.",
      watchGarminP1: "4 discipline dedicate con filtro GPS Kalman e ripristino automatico post-crash",
      watchGarminP2: "Bussola offline verso le fontane vicine e standby schermo AMOLED a basso consumo",
      watchGarminP3: "Coda Bluetooth persistente per sincronizzare l’uscita sul telefono senza cloud",
      videoKicker: "Video anteprima · 30 sec",
      videoTitle: "Guarda Traccialto in azione",
      videoDesc: "Schermate reali dall’app Android: 4 discipline, salite live offline, bici Gravel con stima del fondo, Replay 3D, meteo in vetta e usura scarpe e bici.",
      videoAria: "Video dimostrativo di Traccialto su Android",
      videoFallback: "Il tuo browser non supporta la riproduzione video HTML5.",
      watchVideoKicker: "Anteprima Garmin · 16 sec",
      watchVideoTitle: "Traccialto per Garmin Connect IQ in azione",
      watchVideoDesc: "AMOLED e MIP reali: archi FC/velocità, salite live, radar incroci e deviazione fontane, bussola acqua offline e standby AMOLED.",
      watchVideoAria: "Video dimostrativo Traccialto per orologi Garmin Connect IQ",
      footerCopy: "© 2026 Traccialto. Progetto indipendente per trekking, bicicletta, corsa e camminata. Senza strumenti pubblicitari. Consulta l’informativa privacy."
    },

    en: {
      pageTitle: "Traccialto — Free Offline Hiking, Cycling, Running & Walking GPS",
      pageDesc: "Free Android outdoor GPS app (€0, no account or ads): 1–50 km offline maps, 3D DEM terrain, >30° slope shading, live climbs, Garmin Connect IQ & Achievements for hiking, cycling, running & walking.",
      skipToContent: "Skip to content",
      brandAria: "Traccialto home",
      navAria: "Main menu",
      langAria: "Language",
      modesGalleryAria: "Explore all 4 outdoor activities",
      trekImgAlt: "Hiking in the mountains by an alpine lake",
      bikeImgAlt: "Gravel bicycle along a mountain pass",
      runImgAlt: "Running along a riverside pedestrian track",
      walkImgAlt: "Walking on a tree-lined lakeside path",
      feat1BoxAria: "Local slope angle bands and offline map zones",
      feat2BoxAria: "Loop parameters and road surface breakdown",
      qrAlt: "QR code to open Traccialto on Google Play",
      footerPrivacyLink: "Privacy Policy",

      navActivities: "Activities",
      navFeatures: "Features",
      navPrivacy: "Privacy",
      navFaq: "FAQ",
      btnAvailability: "Get it on Google Play",
      btnAvailabilityShort: "Google Play",

      heroBadge: "Hiking · Cycling · Running · Walking",
      heroTitle: "One app,<br>four disciplines.",
      heroLead: "Plan, navigate offline, and review every outing on Android: 1–50 km maps, 3D DEM, live climbs, GPS Eco 5s & Garmin Connect IQ sync. All included at €0, no account or ads.",
      btnHeroDownload: "Get it free on Google Play",
      btnHeroExplore: "Watch app in 30s",

      spec1Val: "4 activities",
      spec1Lbl: "Dedicated routing & POIs",
      spec2Val: "1–50 km",
      spec2Lbl: "One-tap offline zones",
      spec3Val: "GPX · KML",
      spec3Lbl: "Import & 3D HTML export",
      spec4Val: "€0 · No ads",
      spec4Lbl: "No account required",

      mTrekShort: "Hiking",
      mTrekHint: "Trails, T1–T6 & ferratas",
      mBikeShort: "Cycling",
      mBikeHint: "Cycleways & handlebar",
      mRunShort: "Running",
      mRunHint: "Km pace & loops",
      mWalkShort: "Walking",
      mWalkHint: "Parks & clean map",

      discIntroNum: "01 / DEDICATED MODES",
      discIntroTitle: "Four real outdoor activities, not one generic profile.",
      discIntroDesc: "Traccialto doesn't apply a generic formula to all sports. Each mode uses routing algorithms, mode-aware map points, speed estimates, and metrics tailored for hiking, cycling, running, or walking.",

      trekTag: "01 · Mountains",
      trekTitle: "Trekking & Hiking",
      trekDesc: "Plan hikes and loops prioritizing footpaths, and optionally include mapped via ferrata routes (with gear and condition alerts). Compare altitudes, climbs, and estimated times before heading out.",
      trekF1: "<strong>T1–T6 trail grades</strong>, opt-in via ferratas & <strong>&gt;30° steep slope shading</strong>",
      trekF2: "<strong>Start vs. peak weather</strong>, offline sunset &amp; <strong>GPS Eco 5s</strong> (8–12 h)",
      trekF3: "<strong>Live offline climbs</strong>, return-to-start, reverse GPX &amp; car parking pin",
      trekPill: "Compatible with official regional and CAI GPX tracks",

      bikeTag: "02 · Two wheels",
      bikeTitle: "Cycling",
      bikeDesc: "Routing algorithm calibrated for cycle paths, gravel roads, and low-traffic routes. High-contrast screen designed for instant reading from your handlebar mount.",
      bikeF1: "<strong>3 bike profiles:</strong> Road/Hybrid, Gravel &amp; MTB with surface breakdown",
      bikeF2: "<strong>Live offline climbs</strong>, pace delta &amp; loops or <strong>Out &amp; Back</strong> in 1 tap",
      bikeF3: "<strong>Voice, sunset &amp; peak weather</strong> readable from the bar + bike wear",
      bikePill: "Check surface conditions and accessibility for your bike",

      runTag: "03 · Pace",
      runTitle: "Running",
      runDesc: "For road runs or mountain trail sessions: pick your surface, hear km splits, and track training load, grade-adjusted pace, personal records, and goals in one view.",
      runF1: "<strong>2 Running profiles:</strong> Road/Asphalt &amp; Trail/Singletrack, loops &amp; <strong>Out &amp; Back</strong>",
      runF2: "<strong>Live pace delta</strong>, 1 km splits, GAP, Best Efforts &amp; 12-week Load",
      runF3: "<strong>Custom voice prompts</strong>, goals, streaks &amp; shoe wear tracker",
      runPill: "Live recent and average pace per km, zero distractions",

      walkTag: "04 · Everyday",
      walkTitle: "Walking",
      walkDesc: "Designed for city walks, parks, and gentle trails without high-mountain clutter: relaxed rhythm and clean maps focused on essentials.",
      walkF1: "<strong>Clean map:</strong> parks, walkways, drinking fountains &amp; 1-tap parking pin",
      walkF2: "<strong>Flexible loops</strong> by distance or time, reverse track &amp; <strong>Out &amp; Back</strong> button",
      walkF3: "<strong>Steps, calories, 20 badges</strong>, photo diary &amp; automatic car parking trim",
      walkPill: "Ideal for city walks, parks, and gentle paths",

      s1Title: "Choose your activity",
      s1Desc: "Hiking, cycling, running, or walking: metrics, map points, and planning adapt to your choice.",
      s2Title: "Prepare your outing",
      s2Desc: "Create stops, import a GPX track, or generate a loop. Review the route and download maps.",
      s3Title: "Head out and track your progress",
      s3Desc: "Follow the track or record freely. Find map, times, and elevation profile in your history upon return.",

      showNum: "02 / INSIDE THE APP",
      showTitle: "Designed to stay readable on every outdoor route.",
      showDesc: "Watch 30 seconds of the real Android app: dedicated routing for all 4 activities, custom loops with 1–50 km offline areas, 3D Replay, and Stories.",

      featNum: "03 / TERRAIN BENEFITS",
      featIntroTitle: "Tools built for real terrain.",
      featIntroDesc: "Plan your route, handle trail surprises, and keep every essential metric readable on the move.",

      feat1Tag: "Terrain Morphology & Offline Areas",
      feat1Title: "Explore in 3D & spot steep terrain offline",
      feat1Desc: "Download 1–50 km zones even before creating a route, inspect slopes in 3D DEM, and enable the local >30° Slope layer offline.",
      feat1BoxHead: "LOCAL >30° SLOPE LAYER",
      feat1BoxBadge: "OFFLINE · 3D DEM",
      feat1Slope1: "Moderate steep",
      feat1Slope2: "Demanding",
      feat1Slope3: "Very steep",
      feat1Slope4: "Cliffs & chutes",
      feat1BoxFoot: "Computed locally from DEM relief · Downloadable 1–50 km zones",

      feat2Tag: "Circular Routes",
      feat2Title: "Custom loops on the right riding or running surface",
      feat2Desc: "Set distance, duration, and elevation cap: review surface breakdown (paved, cycleway, dirt, trail) and build an Out & Back in 1 tap (online).",
      feat2BoxHead: "CUSTOM LOOP EXAMPLE",
      feat2BoxBadge: "1-TAP OUT & BACK",
      feat2Dist: "Distance",
      feat2Gain: "Elevation",
      feat2Est: "Estimate",
      feat2Surf1: "Cycleway",
      feat2Surf2: "Paved",
      feat2Surf3: "Gravel/Dirt",
      feat2Surf4: "Trail",

      feat3Tag: "Battery & Daylight",
      feat3Title: "Get back before dark with multi-day battery",
      feat3Desc: "Pure-black AMOLED cockpit, 5s GPS Eco battery mode, and local offline sunset paired with peak elevation weather.",
      feat3P1Title: "Pure-black AMOLED cockpit",
      feat3P1Desc: "Essential high-contrast view on true black background to extend screen battery life.",
      feat3P2Title: "GPS Eco mode (5 s)",
      feat3P2Desc: "Lowers GPS polling rate on multi-day treks and endurance hikes for extra battery life.",
      feat3P3Title: "Offline sunset calculation",
      feat3P3Desc: "Sun-down time, remaining daylight & dark-arrival alert computed with zero signal.",
      feat3P4Title: "Start vs. peak elevation weather",
      feat3P4Desc: "Compare wind gusts and storm alerts between trailhead and highest climb altitude.",

      feat4Tag: "Trail & History",
      feat4Title: "Live climbs, auto car trim & zero subscriptions",
      feat4Desc: "Everything you need on the route and afterward — with zero paywalled features or monthly fees.",
      feat4P1Title: "Live climbs & Offline return",
      feat4P1Desc: "Offline grade and remaining D+, live pace delta, reverse any GPX, and TracBack.",
      feat4P2Title: "Fix & Car parking trim",
      feat4P2Desc: "Automatic “Driving detected” trim at the car, merge 2 split outings, and Trip Trim with no straight jumps.",
      feat4P3Title: "Voice, SOS & AES-GCM Live",
      feat4P3Desc: "Granular voice alerts, SOS 112 with Morse flashlight, GPX waypoints & 8 h encrypted Live.",
      feat4P4Title: "Goals, 3D Replay & Pro stats",
      feat4P4Desc: "Goals, streaks, 20 badges, 12-week Load, shoe/bike wear, and interactive HTML/GPX export.",

      privNum: "05 / PRIVACY & CONTROL",
      privTitle: "Your routes belong only to you.",
      privDesc: "Your history stays on your device with no mandatory account. Online map services, Drive backup, Friends, and live sharing can be managed in Settings and send only what is required for the requested feature.",
      privB1Title: "History stored on device",
      privB1Desc: "Keep your activities and settings on your phone. You choose when to export or share them.",
      privB2Title: "Private Google Drive backup",
      privB2Desc: "Sync and restore your routes, diary, and photos inside the hidden app folder (appDataFolder) of your personal Google Drive, with no third-party servers.",
      privB4Title: "Optional Friends & encrypted live share",
      privB4Desc: "Friends uses a public @username without showing your email to others and stores shared tracks on your Drive (drive.file); Live sessions encrypt coordinates on-device with AES-GCM.",
      privB3Title: "Zero cookies, zero trackers",
      privB3Desc: "Neither this website nor the app include Google Analytics, Facebook Pixel, or monetization ad networks.",
      privBtn: "Read full privacy policy",

      faqNum: "06 / FREQUENT QUESTIONS",
      faqTitle: "Everything you need to know.",
      faqDesc: "Clear, transparent answers on included features, offline usage, privacy, and Android compatibility.",
      q1: "Is Traccialto truly free without subscriptions?",
      a1: "Yes. There are no monthly fees, locked \"Pro\" tiers, or ad banners: 1–50 km offline maps, 3D DEM, >30° slope shading, live climbs, GPS Eco 5s, Achievements, Pro analytics, 3D Replay, car trim, split-trip merger, and Garmin Connect IQ are all included at €0.",
      q2: "Does it work offline without mobile signal?",
      a2: "Yes. After downloading a map area (1–50 km) and DEM data, you can record (including GPS Eco 5s), follow or reverse GPX tracks, view >30° slope shading, live climbs, live pace delta, sunset, and offline return-to-start 100% offline. Search, online routing, and live weather need signal.",
      q3: "How do bike profiles, live climbs, and car trim work?",
      a3: "On bike you pick Road/Hybrid, Gravel, or MTB with surface breakdown and 1-tap Out & Back; along a track, live climbs show offline grade and gain remaining. If you leave recording on in the car, Traccialto offers instant parking trim, and in History you can merge 2 split outings.",
      q4: "Can I connect my Garmin Connect IQ watch?",
      a4: "Yes. The app directly supports 211 Garmin Connect IQ watch models via Bluetooth (both Companion mode linked to Android and standalone offline watch mode with zero external clouds).",
      q5: "How do Google Drive backup, Friends, and GPX/KML export work?",
      a5: "History stays on your phone and exports anytime to GPX 1.1 (including waypoints and parking pins), KML, or interactive HTML. Optionally enable private backup in your hidden Google Drive appDataFolder and share routes in Friends via @username without exposing email.",
      q6: "Which Android devices are supported and is an account needed?",
      a6: "Requires Android 8.0 or newer with no mandatory account: install the app and start right away without signing up.",

      closingTag: "Ready for your next trip",
      closingTitle: "Bring only what matters.",
      closingDesc: "Available on Google Play Store. Download the free app and explore across all 4 activities.",
      closingBtn: "Get it free on Google Play",
      qrTitle: "On a computer?",
      qrDesc: "Scan the QR code with your phone to install",
      closingFoot: "Android 8+ · Free · Zero Ads",
      navWatches: "Garmin",
      incNum: "ALL INCLUDED AT €0",
      incTitle: "What costs a subscription elsewhere stays free here.",
      incDesc: "Zero paywalls, zero expiring trials, and no mandatory account.",
      cmp1Lbl: "1–50 km offline maps & 3D DEM",
      cmp2Lbl: "Live climbs, >30° slopes & Eco",
      cmp3Lbl: "GPX 1.1, KML & 3D Replay export",
      cmp4Lbl: "Ads, account or paywall",
      cmp4Val: "Zero · Forever",
      incDrawerBtn: "View full list of included features (4 categories)",
      videoPlayBtn: "Watch walkthrough (30s)",
      watchPlayBtn: "Watch watch demo (16s)",
      incFreeBadge: "Included · €0",
      incC1Title: "Planning & Offline Maps",
      incC1I1: "<strong>1–50 km offline zones</strong>, 3D DEM & local &gt;30° steep slope layer",
      incC1I2: "<strong>4 dedicated engines:</strong> Hiking (T1–T6/ferratas), Cycling (Road/Gravel/MTB), Running, Walking",
      incC1I3: "<strong>Smart loops</strong>, 1-tap Out & Back, reverse GPX & 1-tap trailhead drive",
      incC1I4: "<strong>Open GPX 1.1 & KML import/export</strong> with waypoints & 1-tap car parking pin",
      incC2Title: "Live Navigation & Safety",
      incC2I1: "<strong>Offline live climbs</strong> (D+ left, grade) & live pace comparison",
      incC2I2: "<strong>GPS Eco 5s</strong>, pure-black AMOLED mode & offline return-to-start",
      incC2I3: "<strong>Start vs. peak weather</strong> & sunset computed 100% offline",
      incC2I4: "<strong>Custom voice prompts</strong>, off-route alert, SOS 112/Morse & AES-GCM Live",
      incC3Title: "History, Achievements & Gear",
      incC3I1: "<strong>Auto car parking trim</strong>, Trip Trim & merge 2 split outings",
      incC3I2: "<strong>Achievements:</strong> goals, streaks, 20 badges & Best Efforts",
      incC3I3: "<strong>Pro analytics:</strong> 12-wk Load, GAP, VAM, HR/Power zones & shoe/bike wear",
      incC3I4: "<strong>3D Replay</strong>, home-masked photo Stories & interactive HTML export",
      incC4Title: "Privacy & Full Control",
      incC4I1: "<strong>No account required:</strong> install the app and record locally right away",
      incC4I2: "<strong>Zero ads and zero SDKs</strong> for behavioral tracking or profiling",
      incC4I3: "<strong>Private Google Drive backup</strong> inside your hidden <code>appDataFolder</code>",
      incC4I4: "<strong>Optional Friends space</strong> using <code>@username</code> without exposing email",
      watchNum: "04 / GARMIN CONNECT IQ WATCHES",
      watchTitle: "On your wrist with Garmin Connect IQ.",
      watchDesc: "Keep your phone in your pack or head out watch-only: HR and speed arcs, live climbs, full-screen turn & water fountain radar, offline drinking-water compass, and AMOLED screen standby — syncing directly over Bluetooth without third-party clouds.",
      watchWearKicker: "Garmin · Bluetooth Companion Mode",
      watchWearTitle: "Paired with Traccialto Android",
      watchWearDesc: "Direct local Bluetooth link from phone to watch with zero external clouds: keep your phone packed and follow turns, climbs, and fountains on your wrist.",
      watchWearP1: "Junction & water fountain detour radar with wrist vibration before turns",
      watchWearP2: "Live climb banner, pace delta & real-time HR/speed perimeter arcs",
      watchWearP3: "Quick pause/water controls from your wrist & HR synced into Android History",
      watchGarminKicker: "Garmin · Standalone Offline Mode",
      watchGarminTitle: "100% phone-free on 211 models",
      watchGarminDesc: "Head out phone-free: adaptive UI for MIP/AMOLED (208×208–466×466 & rectangular), native FIT recording, and automatic import back home.",
      watchGarminP1: "4 dedicated activities with Kalman GPS filter & automatic crash recovery",
      watchGarminP2: "Offline compass to nearby drinking fountains & low-power AMOLED standby",
      watchGarminP3: "Persistent Bluetooth queue transferring outings to your phone without clouds",
      videoKicker: "Preview video · 30 sec",
      videoTitle: "See Traccialto in action",
      videoDesc: "Real Android app screens: 4 disciplines, offline live climbs, Gravel cycling surface breakdown, 3D Replay, peak weather & shoe/bike wear.",
      videoAria: "Traccialto Android app walkthrough video",
      videoFallback: "Your browser does not support HTML5 video playback.",
      watchVideoKicker: "Garmin preview · 16 sec",
      watchVideoTitle: "Traccialto for Garmin Connect IQ in action",
      watchVideoDesc: "Real AMOLED & MIP screens: HR/speed arcs, live climbs, junction & fountain detour radar, offline water compass & AMOLED standby.",
      watchVideoAria: "Traccialto watch app preview video for Garmin Connect IQ",
      footerCopy: "© 2026 Traccialto. Independent project for hiking, cycling, running, and walking. Zero ads. See privacy policy."
    },

    fr: {
      pageTitle: "Traccialto — Randonnée, Vélo, Course et Marche Hors Ligne Gratuit",
      pageDesc: "App GPS outdoor gratuite sur Android (0 €, sans compte ni pub) : cartes hors ligne 1–50 km, 3D DEM, pentes >30°, montées live, Garmin Connect IQ et Objectifs pour rando, vélo, course et marche.",
      skipToContent: "Aller au contenu",
      brandAria: "Traccialto accueil",
      navAria: "Menu principal",
      langAria: "Langue",
      modesGalleryAria: "Explorer les 4 activités outdoor",
      trekImgAlt: "Randonnée en montagne près d'un lac alpin",
      bikeImgAlt: "Vélo gravel le long d'un col de montagne",
      runImgAlt: "Course le long d'une voie piétonne en bord de rivière",
      walkImgAlt: "Marche sur un chemin arboré au bord du lac",
      feat1BoxAria: "Tranches de pente locale et zones hors ligne",
      feat2BoxAria: "Paramètres de boucle et répartition du revêtement",
      qrAlt: "Code QR pour ouvrir Traccialto sur Google Play",
      footerPrivacyLink: "Politique de confidentialité",

      navActivities: "Activités",
      navFeatures: "Fonctions",
      navPrivacy: "Confidentialité",
      navFaq: "FAQ",
      btnAvailability: "Télécharger sur Google Play",
      btnAvailabilityShort: "Google Play",

      heroBadge: "Randonnée · Vélo · Course · Marche",
      heroTitle: "Une seule app,<br>quatre disciplines.",
      heroLead: "Planifiez, naviguez hors ligne et analysez vos sorties sur Android : cartes 1–50 km, 3D DEM, montées live, GPS Eco 5s et sync Garmin Connect IQ. Tout inclus à 0 €, sans compte ni pub.",
      btnHeroDownload: "Télécharger gratuit sur Google Play",
      btnHeroExplore: "Voir l’app en 30 s",

      spec1Val: "4 activités",
      spec1Lbl: "Routage et POI dédiés",
      spec2Val: "1–50 km",
      spec2Lbl: "Zones hors-ligne en 1 clic",
      spec3Val: "GPX · KML",
      spec3Lbl: "Import & export HTML 3D",
      spec4Val: "0 € · Sans pub",
      spec4Lbl: "Sans compte obligatoire",

      mTrekShort: "Randonnée",
      mTrekHint: "Sentiers, T1–T6 & ferrata",
      mBikeShort: "Vélo",
      mBikeHint: "Pistes & vue guidon",
      mRunShort: "Course",
      mRunHint: "Allure /km & boucles",
      mWalkShort: "Marche",
      mWalkHint: "Parcs & carte épurée",

      discIntroNum: "01 / MODES DÉDIÉS",
      discIntroTitle: "Quatre vraies disciplines, pas un profil générique.",
      discIntroDesc: "Traccialto n'applique pas une formule générique à tous les sports. Chaque mode adopte des moteurs de calcul, points utiles adaptés sur la carte, allures estimées et métriques pour la randonnée, le vélo, la course ou la marche.",

      trekTag: "01 · Montagne",
      trekTitle: "Randonnée & Montagne",
      trekDesc: "Préparez randonnées et boucles sur les sentiers, en incluant sur choix explicite les via ferrata cartographiées (avec rappel d'équipement et de conditions). Comparez altitudes, montées et durées avant de partir.",
      trekF1: "<strong>Sentiers T1–T6 en Italie</strong>, via ferrata opt-in et <strong>pentes &gt;30°</strong>",
      trekF2: "<strong>Météo départ vs sommet</strong>, coucher du soleil hors ligne et <strong>GPS Eco 5s</strong>",
      trekF3: "<strong>Montées live hors ligne</strong>, retour sur trace, sens inverse et parking",
      trekPill: "Compatible avec les traces GPX officielles et régionales",

      bikeTag: "02 · Deux roues",
      bikeTitle: "Vélo & Cyclisme",
      bikeDesc: "Algorithme de calcul adapté aux voies vertes, chemins carrossables et routes secondaires. Écran à haut contraste pensé pour être lu instantanément sur guidon.",
      bikeF1: "<strong>3 profils vélo :</strong> Route/Hybride, Gravel et VTT avec répartition du sol",
      bikeF2: "<strong>Montées live hors ligne</strong>, écart d’allure et boucles ou <strong>A/R</strong> en 1 clic",
      bikeF3: "<strong>Voix, coucher du soleil et météo</strong> lisibles au guidon + usure vélos",
      bikePill: "Vérifiez le revêtement et l'accessibilité selon votre vélo",

      runTag: "03 · Allure",
      runTitle: "Course à pied",
      runDesc: "Pour route ou trail sur sentiers : choisissez le terrain, écoutez vos temps au km et suivez charge d’entraînement, allure ajustée (GAP), records et objectifs.",
      runF1: "<strong>2 profils Course :</strong> Route/Bitume et Trail/Sentiers, boucles et <strong>A/R</strong>",
      runF2: "<strong>Comparateur d’allure live</strong>, splits 1 km, GAP, Best Efforts et Charge 12 sem.",
      runF3: "<strong>Voix sur mesure</strong>, objectifs, séries et usure chaussures",
      runPill: "Allure récente et moyenne au km en direct, sans distraction",

      walkTag: "04 · Quotidien",
      walkTitle: "Marche",
      walkDesc: "Conçue pour les balades en ville, les parcs et les sentiers doux sans encombrement alpin : rythme calme et carte épurée.",
      walkF1: "<strong>Carte épurée :</strong> parcs, allées, fontaines et repère parking 1-tap",
      walkF2: "<strong>Boucles flexibles</strong> (distance ou durée), sens inverse et bouton <strong>A/R</strong>",
      walkF3: "<strong>Pas, calories, 20 médailles</strong>, carnet photo et coupe auto en voiture",
      walkPill: "Parfaite pour balades, parcs et promenades légères",

      s1Title: "Choisissez l'activité",
      s1Desc: "Randonnée, vélo, course ou marche : métriques, points sur carte et calculs s'adaptent à votre choix.",
      s2Title: "Préparez votre sortie",
      s2Desc: "Créez des étapes, importez une trace GPX ou générez une boucle. Téléchargez les cartes nécessaires.",
      s3Title: "Partez et suivez vos progrès",
      s3Desc: "Suivez la trace ou enregistrez librement. Retrouvez carte, temps et profil dans votre historique.",

      showNum: "02 / DANS L'APP",
      showTitle: "Conçue pour rester lisible sur chaque sortie outdoor.",
      showDesc: "Découvrez l’app Android en 30 secondes : navigation dédiée aux 4 activités, boucles sur mesure et zones 1–50 km, Replay 3D et Stories.",

      featNum: "03 / ATOUTS TERRAIN",
      featIntroTitle: "Des outils conçus pour le terrain réel.",
      featIntroDesc: "Préparez l’itinéraire, anticipez les imprévus et gardez les données clés sous les yeux en marche.",

      feat1Tag: "Morphologie & Cartes Hors-Ligne",
      feat1Title: "Explorez en 3D et anticipez les pentes hors ligne",
      feat1Desc: "Téléchargez des zones 1–50 km même sans tracé, observez les versants en 3D DEM et activez le calque Pentes >30° sans réseau.",
      feat1BoxHead: "CALQUE PENTES LOCAL >30°",
      feat1BoxBadge: "HORS LIGNE · DEM 3D",
      feat1Slope1: "Raide modéré",
      feat1Slope2: "Soutenu",
      feat1Slope3: "Très raide",
      feat1Slope4: "Parois et couloirs",
      feat1BoxFoot: "Calculé localement depuis le relief DEM · Zones 1–50 km",

      feat2Tag: "Itinéraires Circulaires",
      feat2Title: "Boucles sur mesure avec le bon revêtement",
      feat2Desc: "Réglez distance, durée et plafond D+ : vérifiez le revêtement (bitume, piste, chemin, sentier) et ajoutez un A/R en 1 touche (internet requis).",
      feat2BoxHead: "EXEMPLE BOUCLE SUR MESURE",
      feat2BoxBadge: "BOUTON RAPIDE A/R",
      feat2Dist: "Distance",
      feat2Gain: "Dénivelé",
      feat2Est: "Estimation",
      feat2Surf1: "Piste cyclable",
      feat2Surf2: "Bitume",
      feat2Surf3: "Chemin",
      feat2Surf4: "Sentier",

      feat3Tag: "Autonomie & Retour",
      feat3Title: "Rentrez avant la nuit avec une autonomie record",
      feat3Desc: "Mode AMOLED noir pur, GPS Eco 5 s économe en énergie et coucher du soleil local avec météo au sommet.",
      feat3P1Title: "Écran AMOLED noir pur",
      feat3P1Desc: "Interface épurée sur fond noir pour réduire la consommation pendant la marche.",
      feat3P2Title: "Mode GPS Eco (5 s)",
      feat3P2Desc: "Espace les points GPS pour les longues sorties et treks de plusieurs jours.",
      feat3P3Title: "Coucher du soleil hors ligne",
      feat3P3Desc: "Heure solaire, lumière restante et alerte si l’arrivée dépasse la nuit sans réseau.",
      feat3P4Title: "Météo départ vs sommet",
      feat3P4Desc: "Comparaison vent, rafales et orages entre le point de départ et l’altitude maximale.",

      feat4Tag: "Terrain & Historique",
      feat4Title: "Montées live, coupe voiture et zéro abonnement",
      feat4Desc: "Tout l’essentiel sur le terrain et après la sortie — aucune fonction bloquée par un forfait mensuel.",
      feat4P1Title: "Montées live & Retour hors ligne",
      feat4P1Desc: "Pente et D+ restant hors ligne, écart d’allure, sens inverse sur tout GPX et TracBack.",
      feat4P2Title: "Fusion & Coupe parking auto",
      feat4P2Desc: "Alerte « En voiture » au parking, fusionner 2 sorties divisées et Trip Trim sans fausse ligne.",
      feat4P3Title: "Voix, SOS & Live AES-GCM",
      feat4P3Desc: "Voix réglable, SOS 112 avec lampe Morse, waypoints GPX et suivi Live 8 h.",
      feat4P4Title: "Objectifs, Replay 3D & Pro",
      feat4P4Desc: "Objectifs, séries, 20 médailles, Charge 12 sem., usure équipement et export HTML/GPX.",

      privNum: "05 / CONFIDENTIALITÉ ET CONTRÔLE",
      privTitle: "Vos parcours n'appartiennent qu'à vous.",
      privDesc: "L'historique reste sur votre appareil sans compte obligatoire. Cartes en ligne, sauvegarde Drive, Amis et suivi live sont réglables dans les paramètres et n'envoient que le strict nécessaire.",
      privB1Title: "Historique stocké sur l'appareil",
      privB1Desc: "Conservez vos sorties et réglages sur votre téléphone. Vous seul décidez quand les exporter ou les partager.",
      privB2Title: "Sauvegarde privée sur Google Drive",
      privB2Desc: "Synchronisez et restaurez vos parcours, journal et photos dans le dossier caché (appDataFolder) de votre Google Drive personnel, sans serveur tiers.",
      privB4Title: "Amis et suivi live facultatifs",
      privB4Desc: "Amis utilise un @username public sans dévoiler votre e-mail et stocke les parcours partagés sur votre Drive (drive.file) ; le suivi live chiffre la position en AES-GCM sur votre mobile.",
      privB3Title: "Zéro cookie, zéro pistage",
      privB3Desc: "Ni ce site ni l'application n'intègrent Google Analytics, pixel Facebook ou régies publicitaires.",
      privBtn: "Lire la politique de confidentialité complète",

      faqNum: "06 / QUESTIONS FRÉQUENTES",
      faqTitle: "Tout ce que vous devez savoir.",
      faqDesc: "Réponses claires et transparentes sur les fonctions incluses, le mode hors ligne, la vie privée et Android.",
      q1: "Traccialto est-elle vraiment gratuite sans abonnement ?",
      a1: "Oui. Aucun forfait mensuel, aucune fonction « Pro » payante ni publicité : cartes hors ligne 1–50 km, 3D DEM, pentes >30°, montées live, GPS Eco 5s, Objectifs, analyse Pro, Replay 3D, coupe voiture, fusion de sorties et Garmin Connect IQ sont inclus à 0 €.",
      q2: "Fonctionne-t-elle hors ligne sans réseau mobile ?",
      a2: "Oui. Après téléchargement d’une zone (1–50 km) et des données DEM, enregistrez (y compris GPS Eco 5s), suivez ou inversez un GPX, affichez les pentes >30°, montées live, allure, coucher du soleil et retour sur trace 100 % hors ligne.",
      q3: "Comment fonctionnent profils vélo, montées live et coupe auto ?",
      a3: "À vélo choisissez Route/Hybride, Gravel ou VTT avec revêtement et A/R en 1 touche ; les montées live affichent pente et D+ restant hors ligne. Si vous oubliez de couper l’enregistrement en voiture, Traccialto coupe au parking et vous pouvez fusionner 2 sorties divisées.",
      q4: "Puis-je connecter ma montre Garmin Connect IQ ?",
      a4: "Oui. L’app prend en charge directement en Bluetooth 211 modèles Garmin Connect IQ (en mode Compagnon lié au mobile ou Autonome hors ligne sur montre, sans cloud externe).",
      q5: "Comment fonctionnent sauvegarde Drive, Amis et export GPX/KML ?",
      a5: "L’historique reste sur votre téléphone et s’exporte en GPX 1.1 (waypoints et repère parking inclus), KML ou HTML. En option, sauvegardez en privé dans Google Drive (appDataFolder) et échangez des traces entre Amis via @username sans exposer votre e-mail.",
      q6: "Quels appareils Android sont supportés et faut-il un compte ?",
      a6: "Nécessite Android 8.0 ou supérieur et aucun compte obligatoire : installez l’app et partez immédiatement sans inscription.",

      closingTag: "Prêt pour la prochaine sortie",
      closingTitle: "Emportez juste l'essentiel.",
      closingDesc: "Disponible sur Google Play Store. Téléchargez l'application gratuite et explorez selon vos 4 activités.",
      closingBtn: "Télécharger gratuit sur Google Play",
      qrTitle: "Sur ordinateur ?",
      qrDesc: "Scannez le QR avec votre téléphone",
      closingFoot: "Android 8+ · Gratuit · Sans publicité",
      navWatches: "Garmin",
      incNum: "TOUT INCLUS À 0 €",
      incTitle: "Ce qui est payant ailleurs est gratuit ici.",
      incDesc: "Aucun paywall, aucun essai expiré ni compte obligatoire.",
      cmp1Lbl: "Cartes hors ligne 1–50 km & 3D DEM",
      cmp2Lbl: "Montées live, pentes >30° & Eco",
      cmp3Lbl: "Export GPX 1.1, KML & Replay 3D",
      cmp4Lbl: "Pub, compte ou abonnement",
      cmp4Val: "Zéro · Pour toujours",
      incDrawerBtn: "Voir la liste complète des fonctions incluses (4 catégories)",
      videoPlayBtn: "Voir l’aperçu (30 s)",
      watchPlayBtn: "Voir démo Garmin (16 s)",
      incFreeBadge: "Inclus · 0 €",
      incC1Title: "Planification & Cartographie",
      incC1I1: "<strong>Zones hors ligne 1–50 km</strong>, 3D DEM et calque pentes &gt;30° local",
      incC1I2: "<strong>4 moteurs dédiés :</strong> Randonnée (T1–T6/ferrata), Vélo (Route/Gravel/VTT), Course, Marche",
      incC1I3: "<strong>Boucles automatiques</strong>, bouton A/R, sens inverse et accès départ 1-tap",
      incC1I4: "<strong>Import/Export GPX 1.1 &amp; KML</strong> avec waypoints et parking 1-tap",
      incC2Title: "Navigation & Sécurité Live",
      incC2I1: "<strong>Montées live hors ligne</strong> (D+ restant, pente) et comparateur d’allure",
      incC2I2: "<strong>GPS Eco 5s</strong>, écran AMOLED noir et retour sur trace hors ligne",
      incC2I3: "<strong>Météo départ vs sommet</strong> et coucher du soleil 100 % hors ligne",
      incC2I4: "<strong>Voix sur mesure</strong>, alerte hors-trace, SOS 112/Morse et Live AES-GCM",
      incC3Title: "Historique, Objectifs & Équipement",
      incC3I1: "<strong>Coupe automatique au parking</strong>, Trip Trim et fusionner 2 sorties",
      incC3I2: "<strong>Objectifs :</strong> cibles, séries, 20 médailles et Best Efforts",
      incC3I3: "<strong>Analyse Pro :</strong> Charge 12 sem., GAP, VAM, Zones FC/Puissance et usure équipement",
      incC3I4: "<strong>Replay 3D</strong>, Stories photo masquées et export HTML interactif",
      incC4Title: "Confidentialité & Contrôle",
      incC4I1: "<strong>Sans compte obligatoire :</strong> installez l’app et enregistrez en local",
      incC4I2: "<strong>Zéro publicité et zéro SDK</strong> de suivi ou profilage",
      incC4I3: "<strong>Sauvegarde privée Google Drive</strong> dans votre dossier masqué <code>appDataFolder</code>",
      incC4I4: "<strong>Espace Amis facultatif</strong> par <code>@username</code> sans exposer l’e-mail",
      watchNum: "04 / MONTRES GARMIN CONNECT IQ",
      watchTitle: "Aussi au poignet avec Garmin Connect IQ.",
      watchDesc: "Partez téléphone dans le sac ou uniquement avec votre montre Garmin : arcs FC/vitesse, suivi des côtes en direct, radar carrefours et fontaines, boussole eau hors ligne et veille écran AMOLED, synchronisés par Bluetooth sans cloud tiers.",
      watchWearKicker: "Garmin · Mode Compagnon Bluetooth",
      watchWearTitle: "Relié à Traccialto Android",
      watchWearDesc: "Liaison Bluetooth directe téléphone–montre sans cloud externe : gardez le mobile au sac et consultez virages, montées et fontaines au poignet.",
      watchWearP1: "Radar carrefours et détour fontaines avec vibration avant les virages",
      watchWearP2: "Profil montées live, écart d’allure et arcs FC/vitesse en temps réel",
      watchWearP3: "Commandes rapides pause/eau au poignet et cardio synchronisé sur Android",
      watchGarminKicker: "Garmin · Mode Autonome Hors Ligne",
      watchGarminTitle: "100 % indépendant sur 211 modèles",
      watchGarminDesc: "Sortez sans téléphone : cadran adaptatif MIP/AMOLED (208×208–466×466 et rectangulaires), enregistrement FIT natif et import automatique au retour.",
      watchGarminP1: "4 disciplines dédiées avec filtre GPS Kalman et reprise après coupure",
      watchGarminP2: "Boussole hors ligne vers les fontaines et veille écran AMOLED économe",
      watchGarminP3: "File Bluetooth persistante transférant la sortie vers Android sans cloud",
      videoKicker: "Vidéo aperçu · 30 s",
      videoTitle: "Découvrez Traccialto en action",
      videoDesc: "Écrans réels Android : 4 disciplines, montées live hors ligne, vélo Gravel avec revêtement, Replay 3D, météo au sommet et usure équipement.",
      videoAria: "Vidéo de démonstration de Traccialto sur Android",
      videoFallback: "Votre navigateur ne prend pas en charge la vidéo HTML5.",
      watchVideoKicker: "Aperçu Garmin · 16 s",
      watchVideoTitle: "Traccialto pour Garmin Connect IQ en action",
      watchVideoDesc: "AMOLED et MIP réels : arcs FC/vitesse, montées live, radar carrefours et fontaines, boussole eau hors ligne et veille AMOLED.",
      watchVideoAria: "Vidéo de démonstration Traccialto pour montres Garmin Connect IQ",
      footerCopy: "© 2026 Traccialto. Projet indépendant pour randonnée, vélo, course et marche. Zéro publicité. Consultez la politique de confidentialité."
    },

    es: {
      pageTitle: "Traccialto — Senderismo, Bici, Carrera y Caminata Sin Conexión Gratis",
      pageDesc: "App GPS outdoor gratis para Android (0 €, sin cuenta ni anuncios): mapas offline 1–50 km, 3D DEM, pendientes >30°, subidas en vivo, Garmin Connect IQ y Logros para senderismo, bici, carrera y caminata.",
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
      feat2BoxAria: "Parámetros de ruta circular y reparto de firme",
      qrAlt: "Código QR para abrir Traccialto en Google Play",
      footerPrivacyLink: "Política de privacidad",

      navActivities: "Modos",
      navFeatures: "Funciones",
      navPrivacy: "Privacidad",
      navFaq: "Preguntas",
      btnAvailability: "Descargar en Google Play",
      btnAvailabilityShort: "Google Play",

      heroBadge: "Senderismo · Bicicleta · Carrera · Caminata",
      heroTitle: "Una sola app,<br>cuatro disciplinas.",
      heroLead: "Planifica, navega sin conexión y revisa cada salida en Android: mapas 1–50 km, 3D DEM, subidas live, GPS Eco 5s y Garmin Connect IQ. Todo gratis (0 €), sin cuenta ni anuncios.",
      btnHeroDownload: "Descargar gratis en Google Play",
      btnHeroExplore: "Ver la app en 30 s",

      spec1Val: "4 actividades",
      spec1Lbl: "Rutas y POI dedicados",
      spec2Val: "1–50 km",
      spec2Lbl: "Zonas offline en un toque",
      spec3Val: "GPX · KML",
      spec3Lbl: "Import y export HTML 3D",
      spec4Val: "0 € · Sin ads",
      spec4Lbl: "Sin cuenta obligatoria",

      mTrekShort: "Senderismo",
      mTrekHint: "Senderos, T1–T6 y ferrata",
      mBikeShort: "Bicicleta",
      mBikeHint: "Ciclovías y manillar",
      mRunShort: "Carrera",
      mRunHint: "Ritmo /km y circulares",
      mWalkShort: "Caminata",
      mWalkHint: "Parques y mapa limpio",

      discIntroNum: "01 / MODOS DEDICADOS",
      discIntroTitle: "Cuatro actividades reales, no un perfil genérico adaptado.",
      discIntroDesc: "Traccialto no aplica una fórmula genérica a todos los deportes. Cada modo utiliza motores de cálculo, puntos útiles en el mapa, ritmos estimados y métricas para senderismo, bicicleta, carrera o caminata.",

      trekTag: "01 · Montaña",
      trekTitle: "Senderismo & Montaña",
      trekDesc: "Planifica excursiones y rutas circulares priorizando senderos e incluyendo bajo petición vías ferratas cartografiadas (con aviso de equipo y condiciones). Compara altitudes, ascensos y tiempos antes de salir.",
      trekF1: "<strong>Senderos T1–T6 en Italia</strong>, ferratas opt-in y <strong>pendientes &gt;30°</strong>",
      trekF2: "<strong>Clima inicio vs. cima</strong>, ocaso sin conexión y <strong>GPS Eco 5s</strong> (8–12 h)",
      trekF3: "<strong>Subidas en vivo offline</strong>, regreso por tu traza, sentido inverso y parking",
      trekPill: "Compatible con rutas GPX oficiales y regionales",

      bikeTag: "02 · Dos ruedas",
      bikeTitle: "Bicicleta",
      bikeDesc: "Algoritmo de cálculo adaptado a ciclovías, pistas de tierra compacta y vías de poco tráfico. Pantalla de alto contraste diseñada para leerse al instante en el manillar.",
      bikeF1: "<strong>3 perfiles de bici:</strong> Carretera/Híbrida, Gravel y MTB con reparto de firme",
      bikeF2: "<strong>Subidas en vivo offline</strong>, comparador de ritmo y circulares o <strong>I/V</strong> en 1 toque",
      bikeF3: "<strong>Voz, ocaso y clima</strong> legibles desde el manillar + desgaste de bici",
      bikePill: "Comprueba el firme y la accesibilidad para tu bicicleta",

      runTag: "03 · Ritmo",
      runTitle: "Carrera",
      runDesc: "Para asfalto o trail por senderos: elige el terreno, escucha parciales cada km y controla carga de entrenamiento, ritmo ajustado (GAP), récords y objetivos.",
      runF1: "<strong>2 perfiles Carrera:</strong> Asfalto/Carretera y Trail/Senderos, circulares e <strong>I/V</strong>",
      runF2: "<strong>Comparador de ritmo live</strong>, parciales 1 km, GAP, Best Efforts y Carga 12 sem.",
      runF3: "<strong>Avisos de voz a medida</strong>, objetivos, rachas y desgaste de zapatillas",
      runPill: "Ritmo reciente y medio por km en directo, sin distracciones",

      walkTag: "04 · Cotidiano",
      walkTitle: "Caminata",
      walkDesc: "Pensada para paseos urbanos, parques y senderos suaves sin elementos de alta montaña: ritmo tranquilo y mapa centrado en lo esencial.",
      walkF1: "<strong>Mapa limpio:</strong> parques, paseos, fuentes y marcar coche en 1 toque",
      walkF2: "<strong>Circulares flexibles</strong> por distancia/tiempo, sentido inverso y botón <strong>I/V</strong>",
      walkF3: "<strong>Pasos, calorías, 20 medallas</strong>, diario con fotos y recorte auto en coche",
      walkPill: "Ideal para paseos, parques y caminatas suaves",

      s1Title: "Elige la actividad",
      s1Desc: "Senderismo, bicicleta, carrera o caminata: métricas, puntos en el mapa y rutas adaptadas a ti.",
      s2Title: "Prepara tu salida",
      s2Desc: "Añade paradas, importa un track o genera una ruta circular. Descarga los mapas disponibles.",
      s3Title: "Ponte en marcha y sigue tu progreso",
      s3Desc: "Sigue la ruta o graba con libertad. Al regresar encontrarás mapa, tiempos y perfil en tu historial.",

      showNum: "02 / DENTRO DE LA APP",
      showTitle: "Diseñada para leerse bien en cada salida al aire libre.",
      showDesc: "Mira 30 segundos reales de la app en Android: navegación dedicada para las 4 actividades, circulares a medida con zonas 1–50 km, Replay 3D e Historias.",

      featNum: "03 / VENTAJAS EN RUTA",
      featIntroTitle: "Herramientas creadas para el terreno real.",
      featIntroDesc: "Prepara tu itinerario, evita imprevistos y mantén cada dato clave legible en marcha.",

      feat1Tag: "Morfología & Mapas Offline",
      feat1Title: "Explora en 3D y detecta tramos críticos offline",
      feat1Desc: "Descarga zonas 1–50 km sin ruta previa, observa laderas en 3D DEM y activa la capa Pendientes >30° sin cobertura.",
      feat1BoxHead: "CAPA PENDIENTES LOCAL >30°",
      feat1BoxBadge: "OFFLINE · DEM 3D",
      feat1Slope1: "Pendiente moderada",
      feat1Slope2: "Exigente",
      feat1Slope3: "Muy empinado",
      feat1Slope4: "Paredes y canales",
      feat1BoxFoot: "Calculado en local desde el relieve DEM · Zonas 1–50 km",

      feat2Tag: "Rutas Circulares",
      feat2Title: "Circulares a medida con el firme adecuado",
      feat2Desc: "Elige distancia, duración y tope de desnivel: revisa la superficie (asfalto, carril bici, tierra, sendero) y crea un I/V en 1 toque (con red).",
      feat2BoxHead: "EJEMPLO CIRCULAR A MEDIDA",
      feat2BoxBadge: "BOTÓN RÁPIDO I/V",
      feat2Dist: "Distancia",
      feat2Gain: "Desnivel",
      feat2Est: "Estimación",
      feat2Surf1: "Carril bici",
      feat2Surf2: "Asfalto",
      feat2Surf3: "Tierra",
      feat2Surf4: "Sendero",

      feat3Tag: "Autonomía y Regreso",
      feat3Title: "Vuelve antes del anochecer con batería para días",
      feat3Desc: "Pantalla AMOLED negra pura, GPS Eco 5 s de bajo consumo y ocaso calculado offline con clima en cumbre.",
      feat3P1Title: "Pantalla AMOLED en negro puro",
      feat3P1Desc: "Vista esencial de alto contraste sobre fondo negro para alargar la batería.",
      feat3P2Title: "Modo GPS Eco (5 s)",
      feat3P2Desc: "Espacia la lectura GPS en rutas largas y travesías de varios días.",
      feat3P3Title: "Atardecer calculado offline",
      feat3P3Desc: "Hora de ocaso, luz restante y aviso de llegada nocturna sin cobertura móvil.",
      feat3P4Title: "Clima inicio vs. cima",
      feat3P4Desc: "Compara viento, rachas y tormentas entre la salida y la cota más alta.",

      feat4Tag: "En Ruta y Historial",
      feat4Title: "Subidas live, recorte coche y cero suscripciones",
      feat4Desc: "Todo lo necesario en el sendero y al regresar — sin funciones bloqueadas tras cuotas mensuales.",
      feat4P1Title: "Subidas live y Regreso offline",
      feat4P1Desc: "Pendiente y D+ restante offline, comparador de ritmo, sentido inverso en GPX y TracBack.",
      feat4P2Title: "Unir salidas y Recorte en coche",
      feat4P2Desc: "Aviso «En coche» al aparcar, unir 2 salidas divididas y Trip Trim sin líneas falsas.",
      feat4P3Title: "Voz, SOS y Directo AES-GCM",
      feat4P3Desc: "Voz ajustable, SOS 112 con linterna Morse, waypoints GPX y directo de hasta 8 h.",
      feat4P4Title: "Logros, Replay 3D y Pro",
      feat4P4Desc: "Objetivos, rachas, 20 medallas, Carga 12 sem., desgaste equipo y export HTML/GPX.",

      privNum: "05 / PRIVACIDAD Y CONTROL",
      privTitle: "Tus rutas solo te pertenecen a ti.",
      privDesc: "El historial se conserva en tu dispositivo sin cuenta obligatoria. Mapas online, copia en Drive, Amigos y directo cifrado pueden gestionarse desde Ajustes y solo envían los datos estrictamente necesarios.",
      privB1Title: "Historial en el dispositivo",
      privB1Desc: "Conserva tus rutas y ajustes en tu teléfono. Solo tú decides cuándo exportarlos o compartirlos.",
      privB2Title: "Copia privada en Google Drive",
      privB2Desc: "Sincroniza y restaura rutas, diario y fotos en la carpeta oculta (appDataFolder) de tu Google Drive personal, sin servidores externos.",
      privB4Title: "Amigos y seguimiento en vivo opcionales",
      privB4Desc: "En Amigos usas un @username público sin revelar tu correo a otros usuarios y guardas las rutas compartidas en tu Drive (drive.file); el directo cifra tu posición con AES-GCM en el móvil.",
      privB3Title: "Cero cookies y cero rastreadores",
      privB3Desc: "Ni esta web ni la app incluyen Google Analytics, píxel de Facebook ni redes publicitarias.",
      privBtn: "Leer política de privacidad completa",

      faqNum: "06 / PREGUNTAS FRECUENTES",
      faqTitle: "Todo lo que necesitas saber.",
      faqDesc: "Respuestas claras y transparentes sobre funciones incluidas, modo sin conexión, privacidad y Android.",
      q1: "¿Traccialto es realmente gratis sin suscripciones?",
      a1: "Sí. Sin cuotas mensuales, funciones «Pro» bloqueadas ni anuncios: mapas offline 1–50 km, 3D DEM, pendientes >30°, subidas live, GPS Eco 5s, Logros, análisis Pro, Replay 3D, recorte auto, unir salidas y Garmin Connect IQ incluidos a 0 €.",
      q2: "¿Funciona sin conexión donde no hay cobertura móvil?",
      a2: "Sí. Tras descargar una zona (1–50 km) y los datos DEM, graba (también en GPS Eco 5s), sigue o invierte un GPX, consulta pendientes >30°, subidas live, ritmo, atardecer y regreso por tu traza 100 % sin conexión. Buscar sitios, trazar nuevas rutas y clima requieren red.",
      q3: "¿Cómo funcionan perfiles bici, subidas live y recorte en coche?",
      a3: "En bici elige Carretera/Híbrida, Gravel o MTB con reparto de firme e I/V en 1 toque; las subidas live muestran pendiente y D+ restante offline. Si olvidas parar al subir al coche, Traccialto recorta al aparcamiento y en el Historial puedes unir 2 salidas divididas.",
      q4: "¿Puedo conectar mi reloj Garmin Connect IQ?",
      a4: "Sí. La app es compatible directamente vía Bluetooth con 211 modelos Garmin Connect IQ (tanto en modo Companion conectado al móvil como autónomo offline en el reloj, sin nubes externas).",
      q5: "¿Cómo funcionan copia Google Drive, Amigos y export GPX/KML?",
      a5: "El historial queda en tu móvil y se exporta en GPX 1.1 (con waypoints y pin coche), KML o HTML. Opcionalmente activa copia privada en tu Google Drive (appDataFolder) e intercambia rutas en Amigos por @username sin mostrar tu correo.",
      q6: "¿Qué dispositivos Android son compatibles y hace falta cuenta?",
      a6: "Requiere Android 8.0 o superior y ninguna cuenta obligatoria: instalas la app y sales al instante sin registrarte.",

      closingTag: "Listo para la próxima salida",
      closingTitle: "Lleva solo lo imprescindible.",
      closingDesc: "Disponible en Google Play Store. Descarga la aplicación gratuita y explora tus 4 actividades.",
      closingBtn: "Descargar gratis en Google Play",
      qrTitle: "¿En el ordenador?",
      qrDesc: "Escanea el QR con tu móvil para instalar",
      closingFoot: "Android 8+ · Gratis · Sin publicidad",
      navWatches: "Garmin",
      incNum: "TODO INCLUIDO A 0 €",
      incTitle: "Lo que en otros sitios cuesta suscripción, aquí es gratis.",
      incDesc: "Sin muros de pago, sin pruebas limitadas ni cuenta obligatoria.",
      cmp1Lbl: "Mapas offline 1–50 km y 3D DEM",
      cmp2Lbl: "Subidas live, >30° y GPS Eco",
      cmp3Lbl: "Export GPX 1.1, KML y Replay 3D",
      cmp4Lbl: "Anuncios, cuenta o muros de pago",
      cmp4Val: "Cero · Para siempre",
      incDrawerBtn: "Ver lista completa de funciones incluidas (4 categorías)",
      videoPlayBtn: "Ver vista previa (30 s)",
      watchPlayBtn: "Ver demo Garmin (16 s)",
      incFreeBadge: "Incluido · 0 €",
      incC1Title: "Planificación y Cartografía",
      incC1I1: "<strong>Zonas sin conexión 1–50 km</strong>, 3D DEM y capa pendientes &gt;30° local",
      incC1I2: "<strong>4 motores dedicados:</strong> Senderismo (T1–T6/ferratas), Bici (Carretera/Gravel/MTB), Carrera, Caminata",
      incC1I3: "<strong>Circulares automáticas</strong>, botón I/V, sentido inverso y llegar al inicio 1-tap",
      incC1I4: "<strong>Import/Export GPX 1.1 &amp; KML</strong> con waypoints y marcar coche 1-tap",
      incC2Title: "Navegación y Seguridad en Vivo",
      incC2I1: "<strong>Subidas en vivo offline</strong> (D+ restante, pendiente) y comparador de ritmo",
      incC2I2: "<strong>GPS Eco 5s</strong>, pantalla AMOLED negra y regreso por tu traza offline",
      incC2I3: "<strong>Clima inicio vs. cima</strong> y atardecer calculado 100 % sin conexión",
      incC2I4: "<strong>Voz a medida</strong>, aviso fuera de ruta, SOS 112/Morse y Directo AES-GCM",
      incC3Title: "Historial, Logros y Equipamiento",
      incC3I1: "<strong>Recorte automático al aparcamiento</strong>, Trip Trim y unir 2 salidas",
      incC3I2: "<strong>Logros:</strong> objetivos, rachas, 20 medallas y Best Efforts",
      incC3I3: "<strong>Análisis Pro:</strong> Carga 12 sem., GAP, VAM, Zonas FC/Potencia y desgaste equipo",
      incC3I4: "<strong>Replay 3D</strong>, Historias con fotos enmascaradas y export HTML interactivo",
      incC4Title: "Privacidad y Control Total",
      incC4I1: "<strong>Sin cuenta obligatoria:</strong> instala la app y graba en local al instante",
      incC4I2: "<strong>Cero anuncios y cero SDK</strong> de rastreo o perfilado",
      incC4I3: "<strong>Copia privada Google Drive</strong> en tu carpeta oculta <code>appDataFolder</code>",
      incC4I4: "<strong>Sección Amigos opcional</strong> con <code>@username</code> sin exponer tu correo",
      watchNum: "04 / RELOJES GARMIN CONNECT IQ",
      watchTitle: "También en tu muñeca con Garmin Connect IQ.",
      watchDesc: "Sal con el móvil en la mochila o solo con tu reloj Garmin: arcos de pulso y velocidad, subidas en vivo, radar de cruces y fuentes, brújula de agua sin conexión y reposo AMOLED, con sincronización Bluetooth directa sin nubes externas.",
      watchWearKicker: "Garmin · Modo Companion Bluetooth",
      watchWearTitle: "Conectado a Traccialto Android",
      watchWearDesc: "Enlace Bluetooth directo móvil–reloj sin nubes externas: lleva el teléfono guardado y consulta giros, subidas y fuentes en tu muñeca.",
      watchWearP1: "Radar de cruces y desvío a fuentes con vibración antes de cada giro",
      watchWearP2: "Perfil subidas live, diferencia de ritmo y arcos FC/velocidad al instante",
      watchWearP3: "Controles rápidos pausa/agua y pulso integrado en el Historial Android",
      watchGarminKicker: "Garmin · Modo Autónomo Sin Conexión",
      watchGarminTitle: "100 % independiente en 211 modelos",
      watchGarminDesc: "Sal sin teléfono: esfera adaptable MIP/AMOLED (208×208–466×466 y rectangulares), grabación FIT nativa e importación automática al volver.",
      watchGarminP1: "4 disciplinas dedicadas con filtro GPS Kalman y recuperación tras cierre",
      watchGarminP2: "Brújula offline hacia fuentes cercanas y reposo AMOLED de bajo consumo",
      watchGarminP3: "Cola Bluetooth persistente que sincroniza tus salidas con Android sin nube",
      videoKicker: "Vídeo resumen · 30 s",
      videoTitle: "Mira Traccialto en acción",
      videoDesc: "Pantallas reales Android: 4 disciplinas, subidas live offline, bici Gravel con firme, Replay 3D, clima en cima y desgaste equipo.",
      videoAria: "Vídeo demostrativo de Traccialto en Android",
      videoFallback: "Tu navegador no admite la reproducción de vídeo HTML5.",
      watchVideoKicker: "Vista Garmin · 16 s",
      watchVideoTitle: "Traccialto para Garmin Connect IQ en acción",
      watchVideoDesc: "AMOLED y MIP reales: arcos FC/velocidad, subidas live, radar cruces y fuentes, brújula agua offline y reposo AMOLED.",
      watchVideoAria: "Vídeo demostrativo de Traccialto para relojes Garmin Connect IQ",
      footerCopy: "© 2026 Traccialto. Proyecto independiente para senderismo, bicicleta, carrera y caminata. Sin publicidad. Consulta la política de privacidad."
    }
  };

  function detectLang() {
    const s = localStorage.getItem("traccialto_lang");
    if (s && I18N[s]) return s;
    const n = (navigator.language || navigator.userLanguage || "en").toLowerCase();
    if (n.startsWith("it")) return "it";
    if (n.startsWith("fr")) return "fr";
    if (n.startsWith("es")) return "es";
    return "en";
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
        cover.remove();
        video.setAttribute("controls", "");
        const p = video.play();
        if (p && typeof p.catch === "function") p.catch(function () {});
      };
      cover.addEventListener("click", launch);
      video.addEventListener("play", function () {
        if (cover.parentNode) {
          cover.remove();
          video.setAttribute("controls", "");
        }
      }, { once: true });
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

// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-02: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-02',
  issuedAt: '2026-12-02T06:00:06Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber, mid-band; not red. On 1 Dec, just after a US delegation left Kyiv, Russia struck Ukraine with ~4 ballistic and 36 cruise missiles and ~100 drones (5–6 killed, 60 injured in Kyiv; a Dnipro bridge at Cherkasy hit; shrapnel lightly damaged the UK ambassador's residence and the UK summoned a Russian diplomat). It was large but not the warned 41-ballistic profile, so that warning may still play out. Poland scrambled jets and briefly closed Lublin and Rzeszów airports; nothing crossed into Poland, Romania or Moldova. NATO foreign ministers meet in Brussels today; the US says Poland's missile-shootdown idea needs all 32 allies and is under discussion. Ukraine struck an Iskander component plant near St Petersburg (single source) and Zelensky ordered wider long-range strikes. No Oreshnik use; no new Black Sea ship strikes since mid-November.",
      sources: [
        'https://meduza.io/en/feature/2026/12/01/russian-strikes-kill-5-injure-more-than-60-in-kyiv-and-damage-a-dnipro-bridge-in-cherkasy',
        'https://www.themoscowtimes.com/2026/12/01/russian-drone-and-missile-strikes-kill-4-in-kyiv-a812419',
        'https://www.rferl.org/a/us-official-washington-poland-proposal-down-russian-missiles-ukraine/33909353.html',
        'https://www.kyivpost.com/post/91793',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, close to amber. Rutte (1 Dec) called reports of a Russian nuclear-armed satellite 'deeply alarming'; no US statement, launch preparations or NOTAMs found. No Grom exercise, strategic launch, bomber or submarine activity, or deployment change. North Korea: cluster-warhead cruise-missile test reported; no ICBM or nuclear test.",
      sources: [
        'https://tafs.uz/en/2026/12/01/rutte-called-reports-of-a-russian-nuclear-satellite-a-cause-for-deep-concern',
        'https://www.tomshardware.com/tech-industry/space/russia-readying-nuclear-armed-satellite-that-could-destroy-every-low-earth-orbit-satellite-report-claims-kremlin-blasts-sputnik-s-claims-as-unfounded-allegations-and-propaganda',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green, no change. No civil-defence alerts, shelter orders, leadership relocations or emergency powers in Switzerland, Ireland or NATO states. Switzerland's OSCE security operation (up to 2,000 troops, counter-drone and NBC units, Lugano airspace restricted) is event security. Ireland hosts a routine EU crisis-centre directors' meeting on 4 Dec.",
      sources: [
        'https://www.admin.ch/de/newnsb/SLfi0iF0vhyH',
        'https://irish-presidency.consilium.europa.eu/en/events/meeting-of-the-network-of-the-directors-general-of-the-european-crisis-centres/',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, borderline (friction accumulating). Russia expelled Denmark's military attaché on 1 Dec in retaliation (tit-for-tat; embassies stay open). Lavrov will skip the OSCE ministerial in Lugano (3–4 Dec; Grushko leads); Rubio likely absent. Channels open: Kushner told the Senate of 'very, very positive progress' and is working on a Europe–Russia dialogue; the Kremlin welcomed Meloni's offer to talk; Lavrov wants Europeans to state positions first. Prisoner swap 'closer' but not yet done. No embassy closures, drawdowns or 'leave now' advice involving Russia, NATO or China.",
      sources: [
        'https://www.usnews.com/news/world/articles/2026-12-01/russia-expels-denmarks-military-attache-in-retaliatory-move',
        'https://www.france24.com/en/europe/20261202-us-envoy-jared-kushner-positive-progress-ukraine-peace-talks',
        'https://tass.com/politics/2227731',
        'https://breakingthenews.net/Article/Lavrov-unlikely-to-attend-OSCE-meeting-in-Lugano/67515795',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, holding. No new nuclear statements from Putin, Medvedev, Peskov, Lavrov, Ryabkov or Zakharova on 30 Nov–2 Dec; Lavrov warned an official NATO presence in Ukraine would 'significantly increase the risk of a direct conflict' (conventional). Rutte to Moscow: 'we are more powerful than you'. Medvedev's 23 Nov 'preventive strike' article and Kim's 26 Nov call remain the high points. No ultimatums.",
      sources: [
        'https://www.unian.info/en/world/russia-is-ready-for-talks-with-europe-on-ukraine-lavrov-outl-4673',
        'https://en.lb.ua/news/2026/12/01/52334_russia_desperate_rutte_moscows.html',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber, upward pressure. Estonia closed all road crossings with Russia from 30 Nov for at least six months after a foiled GRU-linked arson plot against a drone factory; Moscow calls it a stunt. A senior NATO official says Russia has decided to escalate its hybrid campaign (single source), on the agenda at today's NATO meeting. Older RAF Lakenheath drone incursion (13 Nov) now confirmed by the UK MoD. No new airport drone closures, cable damage or grid incidents on 30 Nov–2 Dec.",
      sources: [
        'https://www.aljazeera.com/news/2026/12/1/why-is-estonia-closing-all-border-crossings-with-russia',
        'https://www.upi.com/Top_News/World-News/2026/12/01/estonia-closes-road-border-crossings-Russia/3421796111869/',
        'https://www.newsminimalist.com/articles/russia-escalates-hybrid-war-against-nato-official-says-3bf74c21',
        'https://www.militarytimes.com/news/2026/12/01/us-forces-respond-to-unauthorized-drone-activity-at-raf-lakenheath/',
      ],
    },
    markets: {
      status: 'green',
      note: "Green (feed: VIX 19.3, lowest close since 12 Nov; gold, Brent, franc green). US stocks rose again on 1 Dec (S&P +0.8%). The geopolitical component is oil: Brent February jumped ~5% to ~$94.8 on 1 Dec on IRGC tanker-mine claims and Trump saying the US is 'not looking for an agreement' with Iran. Gold ~$3,600–3,680; EUR/CHF ~0.919; TTF ~€83–86/MWh with EU storage at 65% versus an 84% norm. Eurozone inflation eased to 3.7%. Would turn amber if Brent tops $100 or the VIX returns above 22.",
      sources: [
        'https://wtop.com/national/2026/12/how-major-us-stock-indexes-fared-tuesday-12-1-2026',
        'https://www.rigzone.com/news/wire/oil_surges_as_middle_east_risks_intensify-01-dec-2026-185213-article/',
        'https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-01122026-ap',
        'https://www.tradingpedia.com/2026/12/01/eu-gas-slips-as-supply-eases-cold-spell-risks/',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background). Hormuz: UKMTO reports a tanker hit by a projectile north of Khasab and a tug near Dibba (30 Nov); the IRGC claims three tankers hit mines (unverified); CENTCOM struck a mine-laying sea drone. Chabahar blast was a Jaish al-Adl roadside bomb per police; Jask unexplained. Trump told Israel to hold off until a new Israeli government forms and will decide next steps in the new year; he says the US is 'not looking for an agreement'. Qatar and Pakistan still passing messages. Kharg convoy not sailed. Houthi claims on Jeddah port and Saudi gas plants unconfirmed (Saudi Arabia reports intercepts). NPT bill: no vote.",
      sources: [
        'https://straits.live/briefs/2026-12-01',
        'https://www.axios.com/2026/11/30/trump-netanyahu-iran-strikes-new-government',
        'https://english.news.cn/20261201/eeee3e733cb04331a1732cec044e93b0/c.html',
        'https://houseofsaud.com/houthi-claims-jeddah-port-gas-plants/',
      ],
    },
  },
  logistics: {
    status: 'amber',
    note: "Amber. French port tug strike began today (2 Dec), renewable, possibly to 13 Dec: ~90% of Le Havre tug crews and all Marseille-Fos tugs out; it could delay tanker berthing at refineries and fuel depots (prefects can requisition tugs); an MSC cruise call at Cherbourg was cancelled; ro-pax ferries usually berth without tugs (not confirmed). Fuel: Grand Est 9% of stations in difficulty (1 Dec, official); watch for depot effects from 3–4 Dec; fill up in Switzerland. The 1 Dec general strike was weak with no transport impact. Irish Ferries: the 30 Nov Cherbourg–Dublin sailing did not run; whether the delayed 1 Dec sailing ran is unconfirmed; check live. Brittany Ferries normal. Rhine at Kaub ~1.2–1.5 m, navigable. No A16/A36 closures or current snow warnings found. Met Éireann: unsettled week ahead, no Donegal warning yet.",
    sources: [
      'https://www.meretmarine.com/fr/vie-portuaire/les-syndicats-du-remorquage-lancent-une-greve-illimitee-au-port-du-havre',
      'https://www.titrespresse.com/31321882603/cherbourg-msc-preziosa',
      'https://www.prix-carburants.gouv.fr/disponibilites-carburants',
      'https://www.irishferries.com/ie-en/sailing-updates/ireland-france/',
    ],
  },
};

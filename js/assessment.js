// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-11-29: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-11-29',
  issuedAt: '2026-11-29T05:58:43Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber, mid-to-top of band; not red. The mass missile strike Zelensky warned of has not yet come: overnight into 28 Nov Russia used 162 drones only, hitting a Kyiv substation and thermal plants (about 10 killed, 7 in Nizhyn); Ukraine has barred media reporting on infrastructure damage. Ukraine sent ~460 drones toward the Moscow region on 27–28 Nov (Russian count) and hit the Novoshakhtinsk refinery again. Latvia drone incursion on 27 Nov confirmed (Danish jets scrambled, alert lifted after 25 minutes); Estonia issued drone warnings. No crossings into Poland, Romania or Moldova on 27–29 Nov; NATO has not decided on Poland's request. No formal Russian answer to Kyiv's Black Sea ceasefire offer. No Oreshnik use; no new ship strikes off Romania or Bulgaria. Taiwan: 33 PLA aircraft on its 28 Nov local-election day.",
      sources: [
        'https://en.lb.ua/news/2026/11/28/51862_russia_attacks_ukraine_162.html',
        'https://www.aljazeera.com/news/2026/11/28/russia-and-ukraine-strike-energy-infrastructure-as-attacks-kill-10',
        'https://kyivindependent.com/ukraine-reportedly-launches-massive-attack-on-moscow-oblast-with-460-drones/',
        'https://www.france24.com/en/europe/20261127-ukraine-submits-black-sea-ceasefire-offer-awaits-russian-response',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, close to amber. No US on-record statement, launch preparations or NOTAMs for the reported nuclear-armed satellite (only the DIA's October assessment); Zakharova calls the reports 'absurd'. The Yasen-M submarine Perm, first standard Zircon carrier, was commissioned on 27 Nov for the Pacific Fleet (planned capability, not an alert change). No Grom exercise, strategic launch or deployment change.",
      sources: [
        'https://www.latintimes.com/russia-nuclear-antisatellite-weapon-december-2026-601723',
        'https://www.bairdmaritime.com/security/naval/naval-submersibles/russia-commissions-perm-zircon-submarine',
        'https://militarnyi.com/en/news/russia-receives-nuclear-submarine-perm-first-standard-carrier-of-zircon-missiles/',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green, no change. No civil-defence alerts, shelter orders, leadership relocations or emergency powers in Switzerland, Ireland or NATO states; only brief local drone alerts in Latvia and Estonia on 27 Nov.",
      sources: [
        'https://www.babs.admin.ch/en',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, borderline. No Russian counter-expulsion yet over the Danish attaché (in 2022 Moscow answered after about four weeks); Cyprus expulsions unconfirmed and denied by Russia. Correction: Kushner's claim (20 Nov) that Russia is comfortable with Article-5-like guarantees for Ukraine was rejected by Moscow on 21 Nov as 'unacceptable'. Prisoner swap: lists still being agreed; Ukraine received 250 bodies on 26 Nov (repatriation, not a swap). No Putin–Trump call since 9 Oct; Putin's G20 attendance undecided. No new closures or ordered departures; the US repeats its standing 'leave Iran immediately' advice.",
      sources: [
        'https://www.zerohedge.com/geopolitical/russia-shoots-down-kushner-article-5-ukraine-unacceptable',
        'https://nikvesti.com/en/news/politics/326995-russia-has-already-agreed-to-portion-of-the-ukrainian-prisoners-of-war',
        'https://www.washingtontimes.com/news/2026/nov/26/trump-tells-putin-pull-back-military-aggression-europe-negotiate-deal/',
        'https://ir.usembassy.gov/security-alert-iran-november-24-2026/',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, holding. No new and sharper nuclear statements on 27–29 Nov. Medvedev's 'preventive nuclear strike' article (23 Nov) remains the high-water mark; Putin spoke of 'weapons with global reach' at the Perm commissioning; Kushner says Putin showed 'restraint' by not using nuclear weapons. Kim's 26 Nov tactical-nuclear expansion call. Trump: if Iran strikes resume 'we will definitely hit Pickaxe Mountain'. No ultimatums.",
      sources: [
        'https://www.manilatimes.net/2026/11/28/world/putin-unveils-new-nuclear-submarine/2479319',
        'https://www.cnn.com/2026/11/26/world/putin-restraint-nuclear-ukraine-kushner-intl',
        'https://www.nbcnews.com/world/asia/north-korea-kim-jong-un-presses-wider-nuclear-deployment-rcna611419',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber, steady. The Cologne/Bonn drone stoppage (27–28 Nov, ~2.5 h) has no attribution and no follow-up. Spain votes today with an election-security network in place against cyberattacks and disinformation; no incident reported yet. Germany has formally blamed Russia for the Leipzig drone-bomb plot. No new cable, pipeline or grid incidents (a 'Baltic cable' piece dated 16 Nov describes 2024 cuts).",
      sources: [
        'https://dronexl.co/2026/11/28/cologne-bonn-airport-drone-sighting-flights-halted-two-and-a-half-hours/',
        'https://www.democrata.es/politica/interior-pone-en-marcha-la-red-de-seguridad-para-anticipar-riesgos-como-ciberataques-y-desinformacion-el-29n/',
        'https://www.latintimes.com/germany-formally-blames-russia-leipzig-airport-drone-bomb-plot-598907',
      ],
    },
    markets: {
      status: 'green',
      note: "Green (feed: VIX 23.8, gold ~$3,640, EUR/CHF 0.916 all green). Brent settled at $95.44 on 27 Nov, up ~7% over five days on Gulf attacks: the geopolitical component, still within green thresholds. OPEC+ meets today; a rollover of current quotas into January is expected, with 2027 baselines the surprise risk. Bitcoin ~$59–60k, ETF outflows near $5.8bn in November.",
      sources: [
        'https://energynow.com/2026/11/oil-prices-fall-friday-as-markets-await-opec-decision-brent-posts-first-weekly-gain-in-november-wti-extends-losing-streak/',
        'https://www.riotimesonline.com/opec-plus-weighs-january-oil-quota-rollover-2026',
        'https://eurasiabusinessnews.com/2026/11/28/crypto-market-today-november-28-2026-bitcoin-near-59500-as-fridays-rebound-fades/',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background), leaning toward escalation. Iran's navy chief claimed on 28 Nov that Iran retook two tankers, hit the USS Abraham Lincoln and charges a $2.5M Hormuz toll; CENTCOM calls this fabricated and says the Lincoln never deployed. Iran says a US drone hit a fishing boat off Sirik on 29 Nov (one missing; Iranian sources only). Blockade: Pacific Archer disabled 26 Nov; Kharg convoy still speculative. Mediation via Qatar and Pakistan has 'slowed' (Iran's envoy). GCC calls the Kuwait deaths a 'dangerous escalation'. Houthi strikes on Riyadh, Ras Tanura and Jazan; Saudi strikes on Sanaa. Israel says it is ready to strike 'at any moment'. NPT bill: no vote.",
      sources: [
        'https://www.cnbc.com/2026/11/28/centcom-iran-abraham-lincoln-hormuz-tanker-claims.html',
        'https://www.aa.com.tr/en/middle-east/iran-says-us-drone-hit-fishing-boat-one-missing/4141756',
        'https://www.anews.com.tr/world/2026/11/28/iran-us-exchange-messages-through-qatar-pakistan-iranian-envoy',
        'https://www.al-monitor.com/originals/2026/11/iranian-drone-attack-kuwait-leaves-two-italians-dead',
      ],
    },
  },
  logistics: {
    status: 'amber',
    note: "Amber. Ferries: Irish Ferries' 29 Nov 16:30 Dublin–Cherbourg sailing is cancelled (official page; rebooking on 28 Nov or via UK landbridge); the ~30 Nov Cherbourg–Dublin return is unconfirmed, so check before relying on it. Hibernia Line's Cork–Boulogne service ceased on 27 Nov (confirmed by RTÉ and Irish Times); alternatives are DFDS Rosslare–Dunkirk and Brittany Ferries Rosslare–Cherbourg, which is running normally. Fuel: last official reading 3% nationally and 6% in Grand Est (27 Nov); Territoire de Belfort remains a local hotspot on trackers; fill up in Switzerland. Rhine at Kaub ~1.95 m (27 Nov). No A16/A36 closures or blockades; TotalEnergies wage talks in December to watch. No Donegal warning found.",
    sources: [
      'https://www.irishferries.com/uk-en/sailing-updates/ireland-france/',
      'https://www.rte.ie/news/regional/2026/1126/1600767-cork-france-ferry/',
      'https://www.irishtimes.com/ireland/2026/11/26/port-of-cork-to-boulogne-sur-mer-ferry-company-to-cease-operations/',
      'https://www.hochwasser.rlp.de/flussgebiet/mittelrhein/kaub',
    ],
  },
};

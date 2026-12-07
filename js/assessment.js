// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-07: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-07',
  issuedAt: '2026-12-07T05:57:54Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber, mid-band, unchanged. Russian strikes on Ukraine continue. Overnight 5–6 Dec: 127 drones; Zaporizhzhia region reports 5 killed and 40 injured over the day. Zelensky says Russia used about 1,750 drones and 82 missiles in the past week and is preparing strikes aimed at causing blackouts. No Russian troop, naval or air moves around Kaliningrad or in the Baltic on 5–7 Dec; Lithuania sees none and has halted its reinforcement. No incursions into NATO airspace, no Article 4 request, no Black Sea or Estonian border incidents, no Oreshnik use. Zelensky is in London (6–7 Dec) for talks with Burnham and the Crimea Platform summit, which Moscow may use rhetorically. Taiwan and North Korea routine.",
      sources: [
        'https://www.vaticannews.va/en/world/news/2026-12/ukraine-russia-winter-zaporizhzhia-strikes-war-conflict-peace.html',
        'https://www.usnews.com/news/world/articles/2026-12-06/russian-strikes-kill-one-injure-over-a-dozen-in-ukraine',
        'https://kyivindependent.com/lithuania-suspends-additional-troop-deployments-along-kaliningrad-border/',
        'https://www.kyivpost.com/post/92109',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, close to amber, unchanged. No formal readiness statement or alert change. No ICBM or SLBM launches, strategic exercises, bomber or submarine moves, or new nuclear-capable deployments to Kaliningrad or Belarus. 'Sputnik-S' has no NOTAMs or launch preparations; the only December Plesetsk launch carried Rassvet internet satellites. Sarov blast (3 Dec): an industrial-safety incident at a non-nuclear site, with no radiation; the Kremlin has 'nothing to add'. No UK, French or US posture changes.",
      sources: [
        'https://www.adn.com/nation-world/2026/12/04/blast-inside-russias-main-nuclear-research-center-kills-at-least-5/',
        'https://russianspaceweb.com/spacecraft-military-soyuz-2-1b-2026-1203.html',
        'https://www.themoscowtimes.com/2026/11/23/kremlin-dismisses-reports-about-alleged-nuclear-armed-satellite-launch-a94349',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter orders, leadership relocations or emergency powers in Switzerland, Ireland or NATO states on 5–7 Dec.",
      sources: [
        'https://kyivindependent.com/lithuania-suspends-additional-troop-deployments-along-kaliningrad-border/',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, borderline. No drawdowns, ordered departures or new 'leave' advisories for Russia or Belarus. Sybiha (6 Dec): no foreign mission plans to leave Kyiv. Russia has set no date for the talks offered on 4 Dec, and Peskov says Europeans must 'clarify their position'. France (6 Dec) will halve 2027 tourist visas for Russians and tighten controls on Russian diplomats' travel. The Danish attaché leaves around 9 Dec. OSCE chair talks continue in Vienna. No Putin–Trump call and no prisoner swap. Irish DFA advice is unchanged.",
      sources: [
        'https://www.themoscowtimes.com/2026/12/05/kremlin-says-it-wants-europeans-to-clarify-position-on-ukraine-talks-a812460',
        'https://kyivindependent.com/no-foreign-embassies-plan-to-leave-kyiv-despite-renewed-russian-threats-sybiha-says/',
        'https://www.france24.com/en/europe/20261206-europe-has-no-intention-of-blockading-russia-kaliningrad-says-french-fm',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, high but steadier. Putin spoke on 6 Dec at the United Russia congress: defiant ('we will only move forward'), with no nuclear, Kaliningrad or transcript content in the excerpts released. No new Lavrov, Medvedev or Zakharova nuclear statements on 6–7 Dec. Peskov hopes 'wiser leaders' replace Europe's current ones. In Lithuania on 6 Dec, France's foreign minister Barrot said Europe has 'no intention' of blockading Kaliningrad, and Lithuania says there is no threat to it. The 3–5 Dec statements stand (Peskov's 'nuclear war' charge, the MoD's 'all available forces', Lavrov's Doha remarks). Still no ultimatum, deadline or readiness statement.",
      sources: [
        'https://www.yahoo.com/news/world/articles/putin-highlights-significance-united-russia-153331681.html',
        'https://english.alarabiya.net/amp/News/world/2026/12/06/europe-has-no-intention-of-blockading-russia-exclave-france-fm',
        'https://tass.com/politics/2230131',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber, unchanged. MI6 chief Metreweli (5 Dec) publicly accused Russia of sabotage, assassinations and cyberattacks in Europe. CFR counts the cyber wave in at least 10 European countries: supermarket fridge tampering, a Polish wastewater plant, French and Swiss bank breaches. Baltic GPS jamming remains heavy (one November episode lasted 243h). Single source: two Russians detained for flying a drone over Les Invalides on 3 Dec. No new airport drones, cable damage or bomb-hoax waves on 5–7 Dec. Correction: rail freight through Narva is expected to continue, so its closure is not imminent.",
      sources: [
        'https://www.24newshd.tv/06-Dec-2026/mi6-chief-accuses-russia-sabotage-assassinations-cyber-attacks',
        'https://link.cfr.org/public/48333942',
        'https://windward.ai/knowledge-base/gps-jamming-monthly-intelligence-report-december-2026/',
      ],
    },
    markets: {
      status: 'green',
      note: "Green by judgement. The feed flags gold amber (3843.6, +6% over its window), but the move is not geopolitical: it followed weak US jobs data and a crypto crash (Bitcoin weekend low about $40.8k). Asia on Monday 7 Dec showed no safe-haven bid: spot gold −0.6% to about $3,767, Brent $92.2, Nikkei flat. EUR/CHF 0.922, VIX 21.7 (Friday). US futures slightly lower. Fed 9 Dec (hike expected), SNB 10 Dec.",
      sources: [
        'https://www.abc.net.au/news/2026-12-07/asx-markets-business-live-news/107467882',
        'https://financefeeds.com/bitcoin-price-43728-sunday-down-26-percent-week-quantum-fears-bull-50000-bear-40833/',
        'https://www.cnbc.com/2026/12/06/stock-market-today-live-updates.html',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background only). Correction: CENTCOM says the F-16 lost on 4 Dec was hit by another US aircraft by mistake, so there is no Iranian shootdown and no retaliation. The blockade continues: CENTCOM disabled a tanker trying to break it on 6 Dec. Iran says Hormuz stays shut, and ships continue to be hit. Israel: Eisenkot has formed a government, with a confidence vote around 9 Dec, and sees no imminent need to strike Iran. Houthi–Saudi: the coalition struck targets across several Yemeni governorates, and a Houthi drone hit Al Faisaliah Tower in Riyadh on 6 Dec. No NPT move, nuclear tests or North Korean launches.",
      sources: [
        'https://thehill.com/policy/defense/6262469-centcom-confirms-us-f16-friendly-fire/',
        'https://www.timesofisrael.com/with-hours-to-spare-eisenkot-announces-he-has-formed-a-government-paving-the-way-to-oust-netanyahu/',
        'https://www.npr.org/2026/12/06/g-s1-157736/skyscraper-saudi-arabia-capital-iran-backed-houthis',
      ],
    },
  },
  logistics: {
    status: 'amber',
    note: "Amber, unchanged. The French tug strike runs to Tue 8 Dec 07:00 (Fos notices to 11 Dec). Talks on 5 Dec made no progress; two tugs were requisitioned at Saint-Nazaire, and a further renewal is likely. There is no proven effect on fuel at the pump. Cherbourg ferries are unaffected: Irish Ferries and Brittany Ferries are running. Grand Est fuel: 5% of stations had problems on 4 Dec. No weather warnings in Doubs, Haut-Rhin or Belfort; MeteoSwiss expects precipitation from 9 Dec, with possible snow to low levels early in the morning. No A16/A36 closures, no national strike, no airport disruption, no Donegal warnings.",
    sources: [
      'https://www.franceinfo.fr/economie/greve/la-greve-des-remorqueurs-est-reconduite-dans-les-ports-francais-des-navires-commerciaux-toujours-bloques_8316426.html',
      'https://www.itransports.fr/greve-remorqueurs-8-decembre-ports-carburant-aucun-effet-prouve',
      'https://www.prix-carburants.gouv.fr/disponibilites-carburants',
      'https://www.watson.ch/schweiz/winter/309181324-wetter-schweiz-schnee-und-nebel-in-zuerich',
    ],
  },
};

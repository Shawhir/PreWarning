// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-04: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-04',
  issuedAt: '2026-12-04T05:58:10Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber, mid-band, unchanged. Russia hit Kyiv in daylight on 1, 2 and 3 Dec, among the most intense daytime attacks since 2022. Drone fragments damaged the UK ambassador's residence on 1 Dec. On 2 Dec a drone came down outside the German embassy, damaging the facade, and 21–25 people were killed across Ukraine. On 3 Dec a Kyiv shopping centre was hit and 4 were killed. Russia claims it struck two cargo ships off Odesa overnight into 3 Dec (unverified). Ukraine hit the Taneco refinery at Nizhnekamsk. No new missiles or drones crossed into NATO territory on 2–4 Dec; the last confirmed incident was the Kh-101s in Poland on 20 Nov. NATO ministers on 2 Dec reached no consensus on Poland's shoot-down idea and approved only an AWACS deployment. Peskov (3 Dec) called the idea 'highly confrontational' and promised a 'symmetrical' response. No Article 4. No Oreshnik use. The Estonia border is shut but quiet. Correction: no source found for a warned '41-ballistic' mass strike; the 1 Dec attack was 4 ballistic plus 36 cruise missiles.",
      sources: [
        'https://www.washingtonpost.com/world/2026/12/02/russian-strike-central-kyiv-kills-8-damages-german-embassy/',
        'https://www.rte.ie/news/world/2026/1203/1601518-ukraine-russia-strike/',
        'https://en.interfax.com.ua/news/general/1246942.html',
        'https://www.nbcnews.com/world/europe/poland-urges-nato-destroy-russian-missiles-drones-land-europe-rcna612328',
        'https://view.asiae.co.kr/en/article/2026120320092903940',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, close to amber, unchanged. The reported nuclear-armed satellite ('Sputnik-S') shows no NOTAM, no visible launch preparation and no US or NATO confirmation. Ryabkov reportedly called it fake (single source). No Grom exercise, no ICBM or SLBM launches, no unusual bomber or submarine activity, and no change in Belarus. UK, French and US posture unchanged.",
      sources: [
        'https://en.interfax.com.ua/news/general/1240696.html',
        'https://www.themoscowtimes.com/2026/11/23/kremlin-dismisses-reports-about-alleged-nuclear-armed-satellite-launch-a94349',
        'https://english.aawsat.com/world/5344590-nato-vows-space-defense-after-russia-nuclear-satellite-report',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter orders, leadership relocations or emergency powers in Switzerland, Ireland or NATO states on 2–4 Dec. Estonia's border closure is a security measure, not an emergency declaration.",
      sources: [
        'https://www.aljazeera.com/news/2026/12/1/why-is-estonia-closing-all-border-crossings-with-russia',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, borderline; friction is still accumulating but no Western drawdown. No Western embassy has left Kyiv after Zakharova's call. Germany's ambassador says the mission stays, and Berlin summoned Russia's envoy over the 2 Dec embassy damage. Russia summoned the UK and French ambassadors over the 'Macron–Burnham transcript', which London calls fake. OSCE Lugano (3–4 Dec): Lavrov and Rubio both absent; Grushko said Europe is 'demonizing Russia'; no walkout; the 2027 chair is unresolved. Kosovo expelled a Russian liaison employee (2 Dec). The Danish attaché expulsion (1 Dec) stands. Prisoner swap not done (Medinsky offered 1,175 for 1,175). US and E3 security advisers meet Rubio on 4 Dec on peace concepts. No new 'leave now' advice; the Irish DFA hashes are unchanged.",
      sources: [
        'https://hromadske.ua/en/war/275426-german-ambassador-says-russia-will-not-drive-diplomats-out-of-kyiv',
        'https://www.euronews.com/2026/12/03/berlin-summons-russian-envoy-and-pledges-more-missiles-to-ukraine',
        'https://tass.com/politics/2229129',
        'https://www.intellinews.com/russia-summons-uk-french-envoys-over-macron-burnham-transcript-london-calls-fake-490874/',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, sharper. Peskov did not distance Moscow from Medvedev. On 3 Dec he said the Kremlin has 'absolutely no doubt' the Macron–Burnham transcript is genuine and that the leaders were 'in essence planning a nuclear war against Russia'. Meduza traces the transcript to Kremlin-linked consultants. Medvedev's first-strike remark was conditional on the transcript being real. Still not red: no ultimatum, no formal readiness statement, and Putin has said nothing nuclear. Kim–Xi visit (1–3 Dec) with no nuclear mention. China says its nuclear position is 'unchanged'.",
      sources: [
        'https://georgiatoday.ge/kremlin-accuses-macron-and-burnham-of-planning-nuclear-war-with-russia-citing-unverified-transcript/',
        'https://www.intellinews.com/russia-summons-uk-french-envoys-over-macron-burnham-transcript-london-calls-fake-490874/',
        'https://meduza.io/en/feature/2026/12/03/meduza-traces-a-fake-macron-burnham-transcript-about-blockading-kaliningrad-to-kremlin-linked-consultants-a-source-says-it-was-meant-to-sideline-europe-in-ukraine-peace-talks',
        'https://www.dagens.com/war/medvedev-threatens-nuclear-first-strike-on-uk-france-germany-over-fake-leak',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber, pressure continuing. Estonia closed its Russian border for at least six months over a GRU-linked arson plot and urged others to follow (2 Dec). The Lugano OSCE meeting passed without a security incident; about 300 protesters and some vandalism were reported (single source). No new sabotage, cable damage, airport drones or grid incidents in the EU on 2–4 Dec; the latest airport drone stoppage was Cologne-Bonn, around 28 Nov. Bild reports German intelligence links Starlink sabotage in Poland, Bulgaria and Lithuania to Russia (unverified). Correction: the 'verge of open war' warning to Estonia dates from 23 Nov.",
      sources: [
        'https://www.euronews.com/2026/12/02/russia-is-attacking-europe-estonian-foreign-minister-calls-for-wider-border-closures',
        'https://www.defensenews.com/global/europe/2026/12/01/estonia-fully-shuts-border-with-russia-after-months-of-increased-hostility/',
        'https://www.tio.ch/ticino/attualita/1966797/osce-no-circa-300-persone-in-marcia-e-diversi-vandalismi',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. Feed (4 Dec 04:21 UTC): VIX 18.46, gold 3713.5, Brent (February contract) 89.45, EUR/CHF 0.9187. Brent is easing on US inventory builds. Gold's +2% on 3 Dec came from a crypto sell-off over cryptography warnings (Bitcoin −11%), not from geopolitics. TTF gas about €84. Stocks flat. US jobs report today, Fed 9 Dec, SNB 10 Dec.",
      sources: [
        'https://www.cboe.com/tradable-products/vix/',
        'https://www.cnbc.com/2026/12/03/gold-jumps-2percent-as-bitcoin-slides-on-latest-encryption-panic-.html',
        'https://www.babypips.com/news/daily-financial-forex-market-recap-2026-12-03',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background only). Fighting in the Strait of Hormuz is the most intense since the summer. The US strikes Iranian coastal missile and air-defence sites almost daily. At least 15 commercial ships have been hit in two weeks. The IRGC claims four tankers hit mines (unverified). Trump says no deal is needed, and diplomacy is 'virtually nonexistent'. Israel is pressing for renewed major strikes. A Houthi missile's debris hit central Riyadh on 3 Dec, wounding four. Iran has made no NPT withdrawal notice. No nuclear tests. Kim visited Xi.",
      sources: [
        'https://time.com/article/2026/12/03/iran-us-strait-hormuz-fighting-war-blockade-trump/',
        'https://washingtonpost.com/world/2026/12/03/iran-is-testing-limits-trumps-blockade-struggling-break-through',
        'https://www.france24.com/en/live-news/20261203-attack-hits-heart-of-saudi-capital-for-first-time-in-houthi-war',
      ],
    },
  },
  logistics: {
    status: 'amber',
    note: "Amber, unchanged. French tug strike: large-ship traffic is blocked at Le Havre, Fos, Dunkirk and Saint-Nazaire; Bordeaux joins from 4 Dec; the Fos oil depot was blockaded and then cleared by police. Fos continues on 5 Dec, and assemblies on 4–5 Dec decide on a national extension. Cherbourg is not affected so far. Grand Est fuel: 6% of stations had problems on 3 Dec (official figure), down from 7%. Correction: the cause is low Rhine barge levels, not the tug strike. Irish Ferries Cherbourg–Dublin is running with only short delays; Brittany Ferries Rosslare–Cherbourg is running. No Météo-France alerts for Doubs, Jura, Belfort or Haut-Rhin, and no A16/A36 closures. Correction: the 4 Dec Donegal small-craft warning could not be confirmed; settled weather is expected 7–13 Dec.",
    sources: [
      'https://lemarin.ouest-france.fr/shipping/au-deuxieme-jour-de-la-greve-du-remorquage-les-ports-au-ralenti-et-bordeaux-entre-dans-le-mouvement-pas-de-deblocage-en-vue-bb8ce19a-ef35-11f1-a017-cdc15e202018',
      'https://www.prix-carburants.gouv.fr/disponibilites-carburants',
      'https://www.irishferries.com/uk-en/sailing-updates/ireland-france/',
      'https://www.met.ie/warnings/today/donegal',
    ],
  },
};

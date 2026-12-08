// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-08: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-08',
  issuedAt: '2026-12-08T05:58:08Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber, mid-band, unchanged. Russia keeps up nightly drone strikes: 114 drones overnight 6–7 Dec, 1 killed in Kryvyi Rih. Ukraine's energy ministry counted about 150 attacks on energy sites last week, with scheduled power cuts in most regions. Zelensky warns of a pre-Christmas blackout campaign. Ukraine struck the Tyumen refinery on 7 Dec; Moscow claims 484 drones targeted the Moscow region on 5–6 Dec. No unusual Russian moves around Kaliningrad or in the Baltic, and no NATO airspace incursions or Article 4 request. Rutte (7 Dec): NATO's eastern posture is 'not up for discussion' in talks. In London, Burnham promised Ukraine a 'significant package' of long-range cruise missiles from January. Russia claims a ship hit in Odesa port on 6 Dec (unconfirmed). Taiwan and North Korea routine.",
      sources: [
        'https://en.lb.ua/news/2026/12/07/53228_overnight_strikes_recorded_19.html',
        'https://kyivindependent.com/russia-launched-150-attacks-on-ukraines-energy-infrastructure-last-week-energy-ministry-says/',
        'https://www.usnews.com/news/world/articles/2026-12-07/natos-eastern-positions-not-up-for-discussion-in-any-peace-talks-rutte-says',
        'https://nbcnews.com/world/united-kingdom/britain-give-ukraine-long-range-missiles-burnham-says-zelenskyy-visits-rcna613414',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, close to amber, unchanged. No 'Sputnik-S' launch preparations or matching NOTAMs; an opinion piece claiming it is 'out of storage' is single-source. No ICBM, SLBM or bomber launches, strategic exercises, or readiness statements. No nuclear deployment to Kaliningrad and no change in Belarus. No UK, French or US posture changes. Rutte says he does not take the Kaliningrad nuclear threat 'that seriously'.",
      sources: [
        'https://www.bloomberg.com/news/articles/2026-11-23/allies-warn-russia-may-launch-nuclear-space-weapon-next-month',
        'https://russianspaceweb.com/spacecraft-military-soyuz-2-1b-2026-1203.html',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter orders, leadership relocations or emergency powers in Switzerland, Ireland or NATO states on 6–8 Dec. Poland's school air-raid drills (finished 4 Dec) were routine and planned.",
      sources: [
        'https://baltic-monitor.com/en/topics/airspace-alerts/',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, borderline. Peskov (7 Dec): no new Russia–US–Ukraine round agreed before New Year, but it is 'premature to say' the process has stalled. Kyiv Independent (single source): Witkoff and Kushner raised the fake transcript with Ukrainians and Europeans, leaving them 'in shock'. A prisoner exchange of more than 1,000 is expected in the coming days (Budanov). No drawdowns, ordered departures or 'leave' advisories; the Danish attaché leaves around 8 Dec. EU 22nd sanctions package due 14 Dec. OSCE chair talks continue in Vienna. Irish DFA advice unchanged. Putin's year-end press conference is on 10 Dec.",
      sources: [
        'https://news.antiwar.com/2026/12/07/kremlin-says-no-new-ukraine-peace-talks-are-planned-before-new-year/',
        'https://kyivindependent.com/exclusive-everyone-was-in-shock-trump-envoys-raised-fake-macron-burnham-call-in-ukraine-peace-talks',
        'https://www.pravda.com.ua/eng/news/2026/12/07/8066386/',
        'https://euobserver.com/253732/this-week-diplomats-seek-eu-budget-and-russia-sanctions-deals-as-far-right-leaders-flex-power-in-rome-and-magdeburg/',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, high but steady. No new Russian nuclear statements on 7–8 Dec, and no ultimatum or readiness statement. Putin's 7 Dec events were civilian. Shoigu is in Beijing for strategic security consultations with Wang Yi; watch for joint language. Watch for a Russian reaction to the UK's long-range missile pledge, and Putin's year-end Q&A on 10 Dec. Trump (7 Dec) threatened to pull US troops from Europe and Asia over a domestic funding fight; this is political leverage and single-source. Earlier statements stand (Peskov's 'nuclear war' charge, Lavrov's Doha remarks, Medvedev).",
      sources: [
        'https://www.fmprc.gov.cn/eng/xw/wsrc/202612/t20261207_12074613.html',
        'https://tass.com/politics/2230871',
        'https://www.nst.com.my/world/world/2026/11/1586411/putin-hold-annual-year-end-conference-december-10',
        'https://trend.az/world/us/4254948.html',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber, unchanged. Zelensky (7 Dec) warned that Russia plans hybrid attacks on London's financial sector and on European financial centres. MI6's chief warns of more sabotage and 'cognitive warfare'. Hoax bomb threats at several French schools on 7 Dec look local. The FSB claims it foiled a plot against an energy site in Ivanovo. No new airport drones, cable damage or grid incidents in Europe on 6–8 Dec; Baltic GPS jamming data covers November only. Estonia's road border stays closed, and rail is open.",
      sources: [
        'https://time.com/article/2026/12/07/zelensky-ukraine-russia-hybrid-attacks-europe/',
        'https://www.wmur.com/article/russia-plans-attacks-europe-zelenskyy-says/74627162',
        'https://www.euronews.com/2026/12/01/hundreds-of-trucks-stuck-at-russian-latvian-border-after-estonia-closes-crossing',
      ],
    },
    markets: {
      status: 'green',
      note: "Green, on watch. Feed (7 Dec close): VIX 23.26, gold 3805.7, Brent 89.44, EUR/CHF 0.9259. Monday's sell-off (S&P −1.0%, Nasdaq −1.5%) came from AI stocks and the Fed; Europe was flat. Gold fell to about $3,781 and the franc weakened, so there is no safe-haven bid. Brent fell below $90 on a supply-surplus outlook despite tanker attacks off the UAE. TTF gas €79, but EU storage is only about 61% full against 74% a year ago. Bitcoin recovered to about $47k. Fed on 9 Dec (25bp hike about 95% priced), SNB and US CPI on 10 Dec.",
      sources: [
        'https://stockmarketwatch.com/digest/2026-12-07',
        'https://www.riotimesonline.com/gold-silver-precious-metals-monday-december-7-2026/',
        'https://www.fxstreet.com/news/swiss-franc-safe-haven-lags-peers-as-snb-stays-cautious-rabobank-202612071217',
        'https://www.cnbc.com/2026/12/07/fed-december-interest-rate-hike-borrowers.html',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background only). Fighting in the Strait of Hormuz continues, with six or more tankers hit off Fujairah and Khor Fakkan on 4–7 Dec. The US blockade holds and diplomacy has stalled. Israel: Eisenkot's minority government faces a confidence vote, probably on 10–11 Dec. Houthi–Saudi: the truce has collapsed, with a drone hit on the Faisaliah Tower in Riyadh (6 Dec) and a missile intercepted over Riyadh (7 Dec). No Iranian NPT notice. North Korea's nuclear submarine hull is nearly complete. No nuclear tests.",
      sources: [
        'https://gcaptain.com/six-tankers-attacked-in-four-days-as-u-s-disables-blockade-runner-and-loses-f-16-near-hormuz/',
        'https://www.timesofisrael.com/eisenkot-announced-he-formed-a-government-what-happens-now/',
        'https://irishtimes.com/world/middle-east/2026/12/07/houthis-strike-landmark-skyscraper-in-saudi-arabias-capital',
      ],
    },
  },
  logistics: {
    status: 'amber',
    note: "Amber, under some pressure. Grand Est fuel is worsening: 10% of stations had problems on 7 Dec (official, single source), up from 5% on 4 Dec, caused by low Rhine levels; fill up early. The French tug strike was still on 7 Dec; port assemblies vote today (8 Dec) on whether to continue, and a technical meeting with the Commission is set for 14 Dec. Cherbourg ferries are unaffected so far, with no cancellations. Weather: Météo-France has a yellow snow/ice warning for Wednesday 9 Dec covering Doubs and Jura, with freezing rain in the morning and a possible upgrade to orange. Snow to low levels in Switzerland on Wednesday. Avoid driving the A36 on Wednesday morning. No A16/A36 closures or airport disruption. Donegal not checked.",
    sources: [
      'https://www.prix-carburants.gouv.fr/disponibilites-carburants',
      'https://www.ouest-france.fr/mer/greve-des-remorqueurs-la-reprise-du-travail-ou-non-votee-en-assemblee-generale-ce-mardi-8-decembre-581aaf9c-f283-11f1-bc2f-c3f38f7e51a5',
      'https://www.cnews.fr/france/2026-12-08/neige-verglas-voici-les-15-departements-places-en-vigilance-jaune-ce-mercredi',
      'https://www.hgvireland.com/french-tugboat-strike-puts-irish-hauliers-on-alert-for-ferry-delays/',
    ],
  },
};

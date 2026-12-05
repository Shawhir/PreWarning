// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-05: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-05',
  issuedAt: '2026-12-05T05:58:12Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber, mid-band, unchanged. Strikes on Kyiv continue. On the evening of 4 Dec ballistic missiles killed 2 and injured about 12, and drones damaged the Suspilne office. Early on 5 Dec about five ballistic missiles injured 5; overnight 71 drones hit 12 locations. No new embassy damage since 2 Dec. No missiles or drones crossed into NATO territory on 3–5 Dec. NATO has no consensus on Poland's shoot-down proposal, and Peskov threatened 'symmetrical actions'. Russia claims two cargo ships hit off Odesa on 3 Dec; nothing in Romanian or Bulgarian waters. Estonia's road crossings remain shut with no incidents. No Oreshnik use, Article 4 request or Kaliningrad military moves found. Taiwan activity is elevated but routine (23 sorties and 9 ships on 5 Dec). Unconfirmed: Tu-160M Kh-101 strike on 5 Dec (single source).",
      sources: [
        'https://en.lb.ua/news/2026/12/04/52914_russians_strike_kyiv_ballistic.html',
        'https://en.interfax.com.ua/news/general/1247046.html',
        'https://en.h.ua/2026/12/05/russia-attacks-kyiv-ballistic-missiles-drones-december-5',
        'https://kyivindependent.com/kremlin-threatens-symmetrical-actions-if-poland-shoots-down-russian-missiles-over-ukraine/',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, close to amber, unchanged. An explosion at a non-nuclear munitions site of VNIIEF in Sarov (the warhead design centre) killed 5 on 3/4 Dec. Officials report no radiation and the IAEA has asked for details; this is not a posture change. A Soyuz-2.1b launched from Plesetsk on 3 Dec, reported as Rassvet broadband satellites; there is no link to the alleged nuclear-armed 'Sputnik-S'. Still no NOTAM or launch preparations for that satellite, but Russia has stopped registering military launches with the UN. No strategic exercise, ICBM or SLBM launches, or readiness statements. A France–Denmark deterrence coordination report (4 Dec) is single-source.",
      sources: [
        'https://www.themoscowtimes.com/2026/12/04/explosion-kills-5-at-top-nuclear-research-facility-in-nizhny-novgorod-a812449',
        'https://russianspaceweb.com/spacecraft-military-soyuz-2-1b-2026-1203.html',
        'https://tass.com/science/2228665',
        'https://www.janes.com/defence-intelligence-insights/defence-news/air/germany-taking-very-seriously-reports-of-russian-plans-for-nuclear-armed-satellite',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter orders, leadership relocations or emergency powers in Switzerland, Ireland or NATO states on 3–5 Dec.",
      sources: [
        'https://www.aljazeera.com/news/2026/12/1/why-is-estonia-closing-all-border-crossings-with-russia',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, borderline and leaning amber. Lavrov (4 Dec) ruled out talks with Macron and Burnham, and Peskov calls European involvement in peace talks 'very, very problematic'. Russia summoned the UK and French ambassadors (3–4 Dec); France reportedly summoned Russia's chargé (single source). The OSCE ministerial closed on 4 Dec without a 2027 chair, a first; talks move to Vienna. Still absent: no Western embassy drawdown in Kyiv (UK and Germany say they stay) and no 'leave' advisories; Irish DFA advice is unchanged. The US track continues: Witkoff and Kushner met the UK, French and German national security advisers on 3 Dec ('constructive'), and the advisers met Rubio on 4 Dec (no outcome reported). No Putin–Trump call and no prisoner swap.",
      sources: [
        'https://www.swissinfo.ch/eng/foreign-affairs/osce-ministerial-council-concludes-without-appointing-a-chair-for-2027/92488165',
        'https://www.france24.com/en/europe/20261203-russia-summons-uk-french-ambassadors-over-fake-macron-burnham-call-on-ukraine',
        'https://meduza.io/en/news/2026/12/04/russian-foreign-minister-ruled-out-talks-with-macron-and-burnham-citing-a-fake-transcript-of-the-two-plotting-to-blockade-kaliningrad-and-crimea',
        'https://www.pravda.com.ua/eng/news/2026/12/03/8065909/',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, sharper, close to red. The fake Macron–Burnham transcript, which alleges a Kaliningrad blockade, has become an official Russian war scare. Peskov (3–4 Dec): no doubt it is genuine, they were 'planning a nuclear war', and such a plan could lead to 'catastrophe'. Lavrov (4 Dec): 'every reason to believe' it is authentic. The Defence Ministry says it would use 'all available forces and means' against any blockade. Medvedev's conditional first-strike remark stands, and state TV is threatening nuclear annihilation. Not red: no ultimatum or deadline, no formal readiness statement, and nothing from Putin. Macron and Burnham jointly called it a 'new low'; the US NATO ambassador called it 'absolute nonsense'. Watch for Putin endorsing the claim, any blockade-related deadline, or military moves around Kaliningrad.",
      sources: [
        'https://www.aljazeera.com/news/2026/12/4/uk-france-ambassadors-summoned-by-russia-after-fake-call-what-we-know',
        'https://english.news.cn/20261203/b0e0133843674fbdb3a97cedcd3e74ba/c.html',
        'https://kyivindependent.com/fact-check-russia-turns-fake-macron-burnham-call-into-kaliningrad-war-scare/',
        'https://meduza.io/en/news/2026/12/04/france-and-britain-say-russia-s-fake-transcript-of-a-call-between-macron-and-burnham-marks-a-new-low-for-the-kremlin',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber, unchanged. The transcript operation is counted under rhetoric, not here. Estonia's road border is shut and the Narva rail crossing is the next step it has named. Cyber items (single source): a European Commission IT outage on 3 Dec, and a cyberattack with data leak at BRED Banque Populaire on 1 Dec. NATO's Cyber Coalition exercise ended in Tallinn on 4 Dec. No new drones at airports or bases, cable or pipeline damage, GPS jamming or bomb-hoax waves found for 3–5 Dec.",
      sources: [
        'https://www.aljazeera.com/news/2026/12/1/why-is-estonia-closing-all-border-crossings-with-russia',
        'https://foreignpolicy.com/2026/12/02/nato-russia-hybrid-warfare-attacks-drones-bomb-threats-ukraine',
      ],
    },
    markets: {
      status: 'green',
      note: "Green, on watch. Feed (4 Dec 22:31 UTC): VIX 21.67, gold 3820, Brent 91.44, EUR/CHF 0.9223. Friday's sell-off came from macro data and AI stocks, not geopolitics. November payrolls fell by 6,000 against a consensus gain of about 90k. The S&P fell 1.5% and the Nasdaq 2.4% after a report that OpenAI is missing its revenue targets. Bitcoin fell to about $46k. Gold rose after the jobs data. The franc weakened, so there is no geopolitical safe-haven bid. Europe was flat. TTF gas about €78. Fed 9 Dec, SNB 10 Dec.",
      sources: [
        'https://www.morningstar.com/economy/november-us-jobs-report-6000-fall-payrolls-sharply-below-forecasts',
        'https://aa.com.tr/en/economy/us-stocks-close-sharply-lower-on-surprise-job-losses-ai-sell-off/4148472',
        'https://www.kitco.com/news/article/2026-12-04/gold-climbs-toward-3800-silver-gains-weak-us-jobs-data-lifts-metals-kitco',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background only). Fighting in the Strait of Hormuz remains the most intense since the summer, with at least 15 merchant ships hit since mid-November and the US blockade turning back 163 vessels. Iran says Hormuz stays closed until its seven conditions are met; Pezeshkian says Iran is ready for talks. Trump (4 Dec) said renewed Israeli strikes 'would certainly make sense' once Israel forms a government. Houthi–Saudi exchanges continue after missile debris hit central Riyadh on 3 Dec. No NPT notice, nuclear tests or North Korean launches.",
      sources: [
        'https://www.timesofisrael.com/us-iran-fighting-around-hormuz-said-to-reach-highest-intensity-since-summer/',
        'https://political.org/2026/12/04/iran-says-hormuz-reopening-terms-are-non-negotiable-as-trump-says-new-israeli-strikes-would-make-sense/',
        'https://www.france24.com/en/live-news/20261203-attack-hits-heart-of-saudi-capital-for-first-time-in-houthi-war',
      ],
    },
  },
  logistics: {
    status: 'amber',
    note: "Amber, unchanged. The French tug strike is renewed: Le Havre for 72h from 4 Dec (to about 7 Dec), Fos continues on 5 Dec, and Bordeaux has joined. The Fos oil depot was blockaded again on 4 Dec and cleared by police; this affects the south, not the A36 corridor. Cherbourg lost a cruise call, but no ferry has been cancelled. Grand Est fuel: 5% of stations had problems on 4 Dec (official figure), still improving. Irish Ferries Cherbourg–Dublin and Brittany Ferries Cherbourg–Rosslare are running, with weather delays only. Weekend: freezing fog and lows around 0°C in the east, so expect black ice on the A36; no official weather warnings found. No A16/A36 closures. Farmers' road blockades are in the south-west only. No Donegal warnings found.",
    sources: [
      'https://france3-regions.franceinfo.fr/provence-alpes-cote-d-azur/bouches-du-rhone/fos-sur-mer/bateaux-et-camions-coinces-greve-reconduite-le-depot-petrolier-de-fos-sur-mer-totalement-paralyse-par-la-greve-des-marins-du-remorquage-3460214.html',
      'https://www.hgvireland.com/french-tugboat-strike-puts-irish-hauliers-on-alert-for-ferry-delays/',
      'https://www.prix-carburants.gouv.fr/disponibilites-carburants',
      'https://www.irishferries.com/ie-en/sailing-updates/ireland-france/',
    ],
  },
};

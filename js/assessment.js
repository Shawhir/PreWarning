// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-09: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-09',
  issuedAt: '2026-12-09T05:58:34Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber, mid-band, unchanged. Russia struck Ukraine's grid with drones only on 8 Dec: 129 drones, energy sites hit in 11 regions, 1–4 killed. No large combined missile strike since 4–5 Dec, but a pre-Christmas blackout strike remains a near-term risk. Ukraine hit a Rosneft depot in Krasnodar (single source). Russia claims a cargo ship hit at Yuzhny port on 8 Dec (single source). No incursions into NATO airspace, no Article 4 request, and no Russian moves around Kaliningrad. Lithuania drafted (not signed) an order limiting Russian transit to Kaliningrad to two routes within 24h; no Russian reaction yet. Estonia deported the first Russian since closing the border. Taiwan routine.",
      sources: [
        'https://en.lb.ua/news/2026/12/08/53404_russia_attacks_ukraine_overnight.html',
        'https://kyivpost.com/post/92394',
        'https://brusselssignal.eu/2026/12/lithuania-moves-to-confine-russian-transit-to-kaliningrad-to-fixed-routes/',
        'https://www.themoscowtimes.com/2026/12/08/estonia-deports-first-russian-since-closing-border-earlier-this-month-a812472',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, close to amber, unchanged. No 'Sputnik-S' launch indicators. No strategic exercise, ICBM or SLBM launches, or bomber or submarine surge. No new deployments to Kaliningrad or Belarus, and no formal readiness statement. Shoigu and Wang Yi held strategic security talks in Beijing on 8 Dec: 'new common understandings' on strategic stability, with no nuclear announcement. No UK, French or US posture change.",
      sources: [
        'https://www.fmprc.gov.cn/eng/wjbzhd/202612/t20261209_12075691.html',
        'https://www.themoscowtimes.com/2026/11/23/kremlin-dismisses-reports-about-alleged-nuclear-armed-satellite-launch-a94349',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter orders, leadership relocations or emergency powers in Switzerland, Ireland or NATO states on 7–9 Dec.",
      sources: [
        'https://www.rte.ie/news/ireland/2026/1208/1602094-ireland-ukraine/',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, borderline and leaning amber. Russia now openly ties any settlement to US and allied forces leaving Central and Eastern Europe (Zhdanova at the Vienna talks, 6 Dec). Rutte (7 Dec): 'not under consideration, not at all'. Peskov (8 Dec): the refusal 'significantly complicates' a settlement and Russia will pursue its goals militarily, though it is 'premature' to call talks broken; no round is planned before New Year. Held at green because these are words, not actions: no drawdowns, expulsions beyond the Danish attaché, or 'leave' advisories, and channels stay open. The prisoner swap (1,000+) is being worked out with Ushakov, with the aim of finishing before Christmas. Putin skips the G20 (Lavrov goes). Trump (7 Dec) threatened to pull US troops from Europe over a domestic funding fight; the deadline is 11 Dec.",
      sources: [
        'https://en.apa.az/cis-countries/kremlin-natos-refusal-to-withdraw-troops-from-eastern-member-states-complicates-peace-prospects-in-ukraine-540919',
        'https://en.h.ua/2026/12/07/nato-rejects-russian-troop-withdrawal-demand',
        'https://meduza.io/en/news/2026/12/08/trump-envoy-jared-kushner-says-big-russia-ukraine-prisoner-swap-is-planned-before-christmas',
        'https://www.nbcnews.com/world/ukraine/trump-threatens-pull-ukraine-aid-government-shutdown-rcna613445',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, high. On 8 Dec the State Duma unanimously adopted an appeal to European parliaments over the fake Macron–Burnham transcript. It warns that any threat to Russia's territory would meet its 'whole arsenal of forces and means', with 'nuclear catastrophe' wording. This is parliamentary signalling, not a head-of-state ultimatum or readiness statement. No new nuclear statements from Putin, Lavrov, Peskov or Medvedev on 7–8 Dec. A senator says the UK missile pledge costs London a seat at the table; no formal Kremlin response yet. Putin's Direct Line is Thu 10 Dec at 09:00 UTC and he is expected to address the transcript; that is the key watch point. A red trigger would be an ultimatum, a deadline or a readiness announcement.",
      sources: [
        'http://duma.gov.ru/en/news/64643/',
        'https://unn.ua/en/news/russias-state-duma-threatened-europe-with-a-nuclear-catastrophe-over-a-fake-conversation-between-macron-and-burnham',
        'https://meduza.io/en/news/2026/12/08/russia-s-state-duma-calls-on-european-parliaments-to-investigate-a-fake-transcript-of-macron-and-british-prime-minister-andy-burnham-plotting-to-blockade-kaliningrad',
        'https://tass.com/politics/2231577',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber, unchanged. Zagreb airport closed for about 3 hours on 7 Dec after a bomb hoax, part of the wave of hoaxes since November. Zelensky warns of hybrid attacks on London's financial sector; nothing has happened so far. Cyber: no confirmed new attack on European infrastructure on 7–8 Dec, with 55 known attacks in Europe so far in December. Baltic GPS jamming remains high. Estonia's road border stays shut. Not current: the Île Longue drone overflight (2025) and earlier airport drone closures. Single source: HMS Prince of Wales targeted by a drone in the Red Sea.",
      sources: [
        'https://aviationa2z.com/index.php/2026/12/07/zagreb-airport-closed-after-turkish-airlines-737-bmb-threat/',
        'https://www.yahoo.com/news/world/articles/zelenskyy-warns-uk-threat-russian-062400127.html',
        'https://fmcybersecurity.com/en/insights/attacks/europe/2026-12/',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. Feed (8 Dec close): VIX 21.83, gold 3782.5, Brent 90.67; the EUR/CHF fetch failed (HTTP 503), and the ECB reference rate was 0.9278 (franc weaker, no safe-haven bid). US stocks rebounded on 8 Dec (S&P +0.5%); Europe was slightly lower before the Fed. Brent is about $90 despite five tanker attacks in the Gulf of Oman since 4 Dec; UKMTO has raised its threat level to 'substantial'. TTF gas in the high €70s, with EU storage 61% full against 74% a year ago. Bitcoin about $46–47k. Asia fell on Wednesday on chip stocks. Fed decides today (25bp hike about 94% priced); US CPI and SNB on 10 Dec.",
      sources: [
        'https://stockmarketwatch.com/digest/2026-12-08',
        'https://oilprice.com/Latest-Energy-News/World-News/Brent-Crude-Slips-Below-90-as-Traders-Shrug-Off-Tanker-Attacks.html',
        'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-chf.en.html',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background only). Fighting in the Strait of Hormuz continues. Iran attacked a Qatari LNG tanker on 7 Dec, the IRGC claims tankers hit mines, the US is striking anti-ship sites almost daily, and new US sanctions came on 8 Dec. Houthi–Saudi is escalating: a strike damaged Riyadh's Kingdom Centre tower on 9 Dec, injuring at least 13. Israel's confidence vote on the Eisenkot government is due between 10 and 14 Dec and looks uncertain. Iran says NPT withdrawal 'assessments are under way', but there is no vote or notice. No nuclear tests.",
      sources: [
        'https://www.euronews.com/2026/12/08/iran-strikes-qatari-tanker-as-gulf-states-project-new-regional-security-reality',
        'https://www.thenationalnews.com/news/gulf/2026/12/09/at-least-13-injured-as-houthi-attack-damages-landmark-saudi-tower/',
        'https://www.aljazeera.com/news/liveblog/2026/12/9/iran-war-live-us-tightens-sanctions-houthi-missile-hits-tower-in-riyadh',
      ],
    },
  },
  logistics: {
    status: 'amber',
    note: "Amber, easing. The French tug strike was suspended on 8 Dec and ports are returning to normal, but an unlimited strike notice applies from 15 Dec if the France–Commission meeting on 14 Dec fails. Grand Est fuel: 9% of stations had problems on 8 Dec, down from 10% on 7 Dec; Haut-Rhin was about 19% on 3 Dec (aggregator), concentrated at TotalEnergies stations. Weather today: yellow snow/ice in Doubs, Jura, Haut-Rhin and Belfort until mid-afternoon; orange in Haute-Saône (next to the A36), Vosges, Haute-Marne and Meurthe-et-Moselle. A thaw this afternoon; no warnings for Thursday. Snow to low levels in Switzerland this morning. Ferries running. Rail strikes on TGV Sud-Est 10–14 Dec; airport strike notice for Roissy and Orly 17–20 Dec. No Donegal warnings.",
    sources: [
      'https://www.meretmarine.com/fr/marine-marchande/remorquage-portuaire-les-marins-suspendent-leur-greve-le-preavis-reste-sur-la-table',
      'https://www.prix-carburants.gouv.fr/disponibilites-carburants',
      'https://www.ouest-france.fr/meteo/neige-et-verglas-quatre-departements-de-lest-en-vigilance-orange-des-chutes-de-neige-et-des-pluies-verglacantes-attendues-cfe99ee2-f38d-11f1-9da8-b471bf7a4477',
      'https://infostourisme.com/a-la-une/prochaine-greve-france-decembre-2026-roissy-orly-noel/2026/',
    ],
  },
};

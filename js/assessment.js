// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-25: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-25',
  issuedAt: '2026-12-25T05:56:47Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (upper band), unchanged in status. NATO edge: Finnish F/A-18s shot down a suspected drone or missile that crossed from Russia near Pihtipudas on 23 Dec, Finland's first shoot-down in its airspace since 1944; launcher (Russian or Ukrainian) unknown, investigation open. Ukraine truce (from 00:01 Moscow 24 Dec) largely holding: Ukraine reports 100+ small-scale Russian violations on day one (FPV drones, artillery, small arms), Russia accuses Ukraine of hundreds of drone launches; no long-range missile or drone strikes reported since it began; Putin calls violations 'minor'. A Russian barrage on 23 Dec killed about 17-19 before the truce. US-Iran: no new strike on Iranian territory or US bases found 23-25 Dec; Trump says 'no rush' to strike but would 'finish it off'; the IRGC's vowed response to the 21 Dec Iraq strike has not come. Gulf shipping: Qatar blames Iran for a strike on the LNG carrier Al Shamal (third Nakilat carrier hit this month); tankers hit off Basra and an LNG carrier near Fujairah (24 Dec). Black Sea: nothing new. No North Korean launch since 16 Dec.",
      sources: [
        'https://www.washingtontimes.com/news/2026/dec/23/finnish-fighter-jets-shoot-suspected-drone-central-finland/',
        'https://www.thestar.com.my/news/world/2026/12/23/finland-fighter-jet-shoots-down-drone-in-latest-security-scare',
        'https://www.npr.org/2026/12/24/nx-s1-6091208/russia-and-ukraine-accuse-each-other-of-violating-christmas-ceasefire',
        'https://www.aljazeera.com/news/2026/12/24/russia-ukraine-begin-christmas-ceasefire-after-a-day-of-deadly-strikes',
        'https://thedefensepost.com/2026/12/24/qatar-iran-lng-carrier/',
        'https://www.thenationalnews.com/news/gulf/2026/12/24/iran-steps-up-attacks-on-shipping-in-and-around-gulf-as-year-draws-to-close/',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. No Russian nuclear exercise, SSBN or bomber activity, unusual NOTAMs or Sarmat/Burevestnik/Poseidon events found for 23-25 Dec; no US/UK/French posture change or DEFCON reports. North Korea's 'decisive measures' remain unspecified; the Supreme People's Assembly (end of December) has not yet convened (see strategic).",
      sources: [
        'https://www.koreatimes.co.kr/foreignaffairs/northkorea/20261130/n-korea-to-convene-parliamentary-session-in-late-december-to-discuss-budget-laws',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter activations, leadership relocations or Doomsday-aircraft activity found for 23-25 Dec in Russia, NATO states, Switzerland or Ireland.",
      sources: [
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green. Christmas truce in effect (Russia: 00:01 24 Dec to 00:01 26 Dec Moscow time; Ukraine gives 23:01-23:01 Kyiv time); a US European Command monitoring mission with both sides' military intelligence is reported. Peskov (23 Dec) vows an 'instant, large-scale' response to violations and says Europeans have not taken up Moscow's invitation to talks; next trilateral round after New Year, no date; no Putin-Trump call before year-end, Christmas greetings only. Prisoner exchange: further swaps possible, none at Christmas. No Russian countermeasures to the EU 22nd package; no expulsions, drawdowns or closures found 23-25 Dec. US-Iran: no talks; Qatar now publicly blames Iran for hitting its LNG carrier.",
      sources: [
        'https://aa.com.tr/en/russia-ukraine-war/christmas-ceasefire-between-russia-ukraine-goes-into-effect/4169217',
        'https://aa.com.tr/en/politics/kremlin-vows-immediate-response-to-christmas-ceasefire-violations-in-ukraine/4168691',
        'https://www.washingtonpost.com/world/2026/12/24/hours-into-holiday-ceasefire-ukraine-russia-allege-violations/',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, steady. Ryabkov (23 Dec, Valdai) said traditional nuclear deterrence is faltering worldwide and doubted arms-control talks can start; analytical, not a threat, but it is a senior nuclear statement, so the quiet clock is reset. No ultimatum, readiness announcement or sudden silence found 22-25 Dec. Peskov's 'instant, large-scale' response pledge concerns truce violations (conventional). Lower to green after a quiet week (from 24 Dec).",
      sources: [
        'https://tass.com/politics/2240101/amp',
        'https://ria.ru/20261223/ryabkov-2140676835.html',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. Correction: Poland's 21 Dec naming of FSB Centre 16 concerns attacks on about 30 solar and wind farms and a CHP plant on 29 Dec 2025 (a formal attribution of an old attack; the UK sanctioned the unit the same day), not a new incident. Open items: Orlen/Tauron ransomware (17-18 Dec, ministers point to Russia); Coevorden-Bad Bentheim rail tampering; Bedag (Canton Bern); Prva Iskra. No new cable, pipeline, grid, rail, GPS-jamming or airport-drone event found 23-25 Dec. Hormuz war-risk premiums about 7% of hull value; cover still available.",
      sources: [
        'https://www.pv-magazine.com/2026/12/21/poland-names-russian-fsb-unit-behind-attacks-on-30-solar-and-wind-farms/',
        'https://www.insurancejournal.com/news/international/2026/12/21/896623.htm',
        'https://gcaptain.com/hormuz-war-insurance-costs-rise-after-latest-wave-of-attacks/',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. 23 Dec: S&P 500 7,378 (+0.8%), highest since 3 Dec, helped by a six-month US-China trade-truce extension; US 10-year about 5.02%. Brent touched about 94 intraday then fell to about 88.6 (-3.5%) after Trump said there was no immediate plan to strike Iran. Gold about 3,640-3,647, down about 17% on the year. VIX about 15-17 (feed 14.8). EUR/CHF about 0.925. Markets closed 25-26 Dec. No safe-haven flows.",
      sources: [
        'https://www.commbank.com.au/articles/newsroom/2026/12/chip-stocks-rebound-lift-wall-street.html',
        'https://oilprice.com/Energy/Crude-Oil/Brent-Surges-to-94-in-Pre-Christmas-Rally.html',
        'https://tradingeconomics.com/commodity/gold/news/612273',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped), pressure rising. Iran widening its Gulf shipping campaign (14 ships struck in 4 days, per Orbital Risk), Trump keeps strike option open. Finland's first shoot-down since 1944 adds to NATO-edge incidents (Romania, Finland). North Korea: nuclear expansion for 2027, Supreme People's Assembly pending. Arms control: Ryabkov doubts talks can start. No China-Taiwan drills found yet; watch 29-31 Dec.",
      sources: [
        'https://www.washingtontimes.com/news/2026/dec/23/us-attacks-iranian-figures-could-foreshadow-next-stage-war/',
        'https://www.insurancejournal.com/news/international/2026/12/21/896623.htm',
      ],
    },
  },
  logistics: {
    status: 'green',
    note: "Green. No routes suspended, no sell-outs or price spikes found (search coverage over Christmas is thin). Dublin Airport closed 25 Dec, normally reopens about 06:00 on 26 Dec; 27 Dec usually the busiest post-Christmas day. No Met Eireann, MeteoSwiss or Meteo-France warnings found; no ferry disruption or Zurich/Geneva/Basel/Dublin cancellations found. No French rail or road strike notices for the holidays.",
    sources: [
      'https://www.dublinairport.com/latest-news/2024/12/23/dublin-airport-is-ready-for-santa-his-reindeers',
    ],
  },
};

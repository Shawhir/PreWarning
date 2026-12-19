// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-19: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-19',
  issuedAt: '2026-12-19T05:57:14Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (upper band), unchanged in status. Gulf: maritime security sources told Reuters Iran hit at least 8 tankers on 16-17 Dec (Basra, Fujairah, Hormuz, Ras al-Khafji, Gulf of Aden), the most in one day since the war began; UKMTO's count is 6. The IRGC says 2 more tankers were on fire on 18 Dec and threatens a crackdown on ship-to-ship transfers. CENTCOM calls the Iranian mine claims false. No direct US-Iran warship exchange found since Rezaei's 14 Dec order. Yemen: Houthi offensive on Taiz since about 10 Dec, Saudi-led air support, Houthi strikes on Saudi energy sites (17-18 Dec); no US forces involved. Russia-Ukraine: heavy mutual drone strikes (Ukraine 400+ drones into Russia on 17 Dec; reported hit on the Crimean Bridge 18 Dec, unconfirmed). No incursions into NATO states, no Article 4/5. Iran is not a nuclear power, so this cannot make the category red.",
      sources: [
        'https://www.newarab.com/news/eight-tankers-hit-hormuz-houthis-target-saudi-energy-sites',
        'https://www.euronews.com/2026/12/18/at-least-six-tankers-hit-near-hormuz-as-irgc-announces-new-phase-of-control',
        'https://www.aljazeera.com/news/liveblog/2026/12/18/iran-war-live-eight-oil-tankers-hit-in-hormuz-in-record-single-day-toll',
        'https://united24media.com/war-in-ukraine/ukraines-overnight-drone-barrage-spans-14-regions-reaching-deep-into-russia-25307',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. No Russian nuclear exercise, SSBN or bomber activity, unusual NOTAMs or Sarmat/Burevestnik/Poseidon events found for 17-19 Dec; no US/UK/French posture change or DEFCON reports. North Korea's year-end plenary opened on 18 Dec (KCNA); its nuclear decisions are not yet published (see strategic).",
      sources: [
        'https://www.koreatimes.co.kr/foreignaffairs/northkorea/20261219/n-korean-leader-presides-over-key-party-meeting-to-set-2027-policy-direction-state-media',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter activations, leadership relocations or Doomsday-aircraft activity found for 17-19 Dec in Russia, NATO states, Switzerland or Ireland. Background only: Denmark is boosting its emergency agency over rising sabotage threats (17 Dec).",
      sources: [
        'https://cphpost.dk/2026-12-17/news/round-up/denmark-to-boost-emergency-agency-amid-rising-sabotage-threat/',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, with strain. US-Ukraine rift widening: Zelensky says Trump is 'taking Putin's side' and proposes a leaders' trilateral summit outside Ukraine, Russia and Belarus; Politico reports Rubio has stopped taking Zelensky's calls (18 Dec). No talks broken off, no new round scheduled. Russian deputy FM Galuzin says Russia 'won't allow any games' around Kaliningrad over Lithuanian transit limits (19 Dec). Prisoner exchange: 1,002 per side done; remaining ~700 not yet reported. Holiday truces (24-26 Dec, 31 Dec-2 Jan, 6-8 Jan) unchanged. EU 22nd package publication still unconfirmed; no Russian countermeasures. No expulsions, drawdowns or consulate closures 17-19 Dec. No US-Iran talks scheduled.",
      sources: [
        'https://kyivindependent.com/these-are-dangerous-signals-zelensky-slams-trump-for-saying-kyiv-doesnt-want-peace/',
        'https://www.pravda.com.ua/eng/news/2026/12/18/8068314/',
        'https://tass.com/politics/2238225',
        'https://aa.com.tr/en/world/russia-ukraine-complete-large-prisoner-exchange-returning-1-002-people-each/4161549',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, steady (no longer easing): Russian nuclear references resumed on 18-19 Dec, all low-key. Zakharova said adversaries know Russia's nuclear doctrine and warned of 'catastrophic consequences' of a direct Russia-NATO clash; Galuzin claimed some neighbours are ready to host nuclear weapons (19 Dec); Medvedev warned about AI in nuclear deterrence and said Putin, Xi and Trump discussed arms limits (18 Dec, TASS only). No ultimatum, readiness announcement or sudden silence. The plan to lower to green on 21 Dec is reset: needs a further quiet week.",
      sources: [
        'https://tass.com/politics/2237819',
        'https://tass.com/politics/2238235',
        'https://tass.com/politics/2238167',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. Open cases with no news since 13-15 Dec: Coevorden-Bad Bentheim rail tampering (no arrests), Bedag cyberattack on Canton Bern (no ransom demand, data theft unclear), Serbia's Prva Iskra blast (sabotage not ruled out). A 16 Dec tally puts Russian hybrid incidents in Europe at 393 for Jan-Nov, up more than 80%. Baltic GPS jamming described as constant (report to 6 Dec). No new Western European cable, grid, pipeline or airport-drone event found 17-19 Dec. Gulf shipping attacks counted under conventional.",
      sources: [
        'https://www.newsmax.com/world/globaltalk/russia-nato-europe/2026/12/16/id/1279716/',
        'https://www.plattformj.ch/artikel/249417/',
        'https://www.eurointegration.com.ua/eng/news/2026/12/14/7252091/',
        'https://www.hellenicshippingnews.com/gps-jamming-monthly-intelligence-report-december-2026/',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. 18 Dec: S&P 500 +1.5% (week +3.3%), Nasdaq +1.9%, STOXX 600 about +1.1%; VIX down to about 17-18, lowest since 11 Nov. Brent about 88-90, up about 5% on the week on the Gulf tanker attacks (the main geopolitical premium). Gold about 3,670, second weekly loss; EUR/CHF about 0.93; TTF about 70 EUR/MWh. No safe-haven flows. BoJ hiked to 1.5%.",
      sources: [
        'https://ceoeconomy.com/article/nyse-market-close-2026-12-18',
        'https://centrinocapital.com/insights/market-news-2026-12-18',
        'https://unbiasedheadlines.com/article/brent-eases-to-8847-friday-still-set-for-5-weekly-gain-after-eight-tanker-day',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped), pressure rising. North Korea's year-end plenary opened 18 Dec, with 'additional measures to strengthen nuclear forces' on the agenda; Trump reportedly expects to meet Kim next year. Iran asserts a Hormuz clearance regime, record tanker strikes, no US talks scheduled. US-Ukraine and US-Europe strain deepening. Arms control: only an uncorroborated Medvedev claim of leader-level discussion; New START expired in Feb 2026. No China-Taiwan drills found for December.",
      sources: [
        'https://whtc.com/2026/12/18/north-korea-says-it-convened-key-party-plenary-meeting/',
        'https://aljazeera.com/news/2026/12/15/north-korea-sets-nuclear-programme-goals-defying-calls-to-denuclearise',
        'https://www.kyivpost.com/post/93180',
      ],
    },
  },
  logistics: {
    status: 'green',
    note: "Green. No routes suspended, no sell-outs or price spikes found. Paris ADP strike confirmed cancelled (CGT and FO signed a deal on 16 Dec). French tug strike: open-ended notice, no restart found. Grand Est fuel last reported at 7% of stations with difficulties (16 Dec). Met Eireann yellow wind warning for Donegal and western counties 17:00 19 Dec to 05:00 20 Dec; coastal gale warning ended 04:00 19 Dec. No ferry or Zurich/Geneva/Basel/Dublin flight cancellations found.",
    sources: [
      'https://air-journal.fr/2026-12-17-greve-evitee-a-roissy-et-orly-adp-et-les-syndicats-signent-un-accord-a-la-veille-des-vacances-de-noel-5282027.html',
      'https://www.thejournal.ie/weather-forecast-47-7263187-Dec2026/',
    ],
  },
};

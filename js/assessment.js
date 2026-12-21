// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-21: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-21',
  issuedAt: '2026-12-21T05:57:02Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (upper band), unchanged in status; two theatres heating, neither a direct state-on-state clash with a nuclear power. Black Sea: drones hit three merchant ships near Sulina in Romanian waters on 18 Dec (one captain missing); Romania's Defence Ministry confirms its F-16s shot down a drone over the Black Sea on 19 Dec; President Dan said on 20 Dec the drones were Russian, launched from Crimea. NATO held a council discussion; reports differ on whether NATO formally blamed Russia. No Article 4 request, no further ship hits after 18 Dec. Gulf: IRGC claims two 'non-compliant' tankers mined (20 Dec); UKMTO reports projectile hits on a tanker (20 Dec) and a bulk carrier (21 Dec); CENTCOM says it has diverted 174 vessels and disabled 7 under the blockade; Rubio says the US is 'not close' to ending the Iran war. No US-Iran warship clash. Correction: the 'ceasefire on massive life support' quote in yesterday's note was Trump's from May 2026. Ukraine: 200+ Ukrainian drones and missiles on the Crimean Bridge overnight 20 Dec (rail halted, Crimea blacked out); Russia launched 311 drones the same night.",
      sources: [
        'https://thedefensepost.com/2026/12/19/romanian-f-16s-shoot-down-drone-over-black-sea/',
        'https://www.cbsnews.com/news/romania-russia-drone-ship-f16-interception-nato-war/',
        'https://www.euronews.com/2026/12/19/captain-missing-after-drones-strike-three-merchant-ships-in-black-sea',
        'https://www.cnbc.com/2026/12/21/us-iran-war-trump-hormuz-rubio.html',
        'https://kyivindependent.com/ukraine-war-latest-ukraine-claims-destruction-of-crimean-bridge-rail-line-in-overnight-attack-as-blackout-hits-occupied-peninsula/',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. No Russian nuclear exercise, SSBN or bomber activity, unusual NOTAMs or Sarmat/Burevestnik/Poseidon events found for 19-21 Dec; no US/UK/French posture change or DEFCON reports. North Korea's plenary is in its fourth day, with draft decisions going to a Politburo session on 21 Dec; 'additional measures to strengthen nuclear forces' expected but not yet announced (see strategic).",
      sources: [
        'https://www.koreatimes.co.kr/foreignaffairs/northkorea/20261221/n-korea-holds-key-party-meeting-for-3rd-day-to-deliberate-draft-decisions',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter activations, leadership relocations or Doomsday-aircraft activity found for 19-21 Dec in Russia, NATO states, Switzerland or Ireland.",
      sources: [
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, watch Romania. NATO held a dedicated council discussion on the Black Sea ship strikes; Romania is in 'permanent contact' with NATO and keeps Article 4 open; the EU condemned the attacks; Russia's MFA blames Kyiv. No ambassador expulsions or summonses found yet. Ukraine talks: Rubio (20 Dec) says the sides are 'not yet ready' for a final deal; Witkoff wants an immediate follow-up round (Abu Dhabi or elsewhere); Russia is stalling over European participation, and Kyiv refuses talks without Europeans. Not broken off. Holiday truces: details unsettled (Rubio speaks of two 72-hour pauses; Russia announced three 48-hour pauses). Prisoner exchange: ~700 per side remaining, no date. Russia promised a 'proper response' to the EU 22nd package; none yet. Qatar's US-Iran mediation continues without a breakthrough.",
      sources: [
        'https://www.usnews.com/news/world/articles/2026-12-19/romanian-president-blames-russia-for-drone-strikes-on-ships-in-the-black-sea',
        'https://bnn-news.com/world/nato-to-discuss-attacks-on-ships-in-the-black-sea-3nmg8bv',
        'https://en.lb.ua/news/2026/12/20/55430_russia_ukraine_yet_ready_final.html',
        'https://aa.com.tr/en/russia-ukraine-war/us-eyes-immediate-follow-up-russia-ukraine-peace-talks/4161228',
        'https://www.aljazeera.com/news/2026/12/18/qatar-continuing-mediation-efforts-between-us-and-iran-prime-minister-says',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, steady. No new Russian nuclear statement found for 19-21 Dec (Putin, Medvedev, Peskov, Lavrov, Zakharova, Ryabkov, Galuzin, Shoigu). Latest items remain the low-key 18-19 Dec remarks (Zakharova on doctrine, Galuzin on neighbours hosting nuclear weapons, Medvedev on AI). No ultimatum, readiness announcement or sudden silence. Lower to green if quiet holds to about 26 Dec.",
      sources: [
        'https://tass.com/politics/2237819',
        'https://tass.com/politics/2238235',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. Newly found: a cyberattack on Poland's Orlen on 17 Dec halted gas trading, cut IT links at the Plock refinery and shut stations in Lithuania; the company said it was likely 'from the East' (restart not yet reported). Coevorden-Bad Bentheim: equipment stolen from three technical rooms, sabotage 'highly likely', full service expected from 21 Dec, no arrests. Bedag (Canton Bern) and Prva Iskra (Serbia): no updates. No new cable, grid, airport-drone or GPS-jamming event found 19-21 Dec. Black Sea and Gulf shipping attacks are counted under conventional; Houthi attack on Jazan port (about 20-21 Dec) noted as Gulf context.",
      sources: [
        'https://www.thestar.com.my/tech/tech-news/2026/12/17/poland039s-orlen-hit-by-cyberattack-halts-gas-trading',
        'https://www.railwaygazette.com/germany/2026/12/17/sabotage-suspected-as-disruption-mars-revival-of-german-dutch-cross-border-passenger-service/',
        'https://www.khaleejtimes.com/world/mena/us-israel-iran-saudi-arabia-yemen-war-live-updates-december-21-2026',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. Monday 21 Dec: Asian stocks up (Nikkei about +1.5%, Kospi about +2%). Brent about 90.8, up about 5-6 dollars in a week on Gulf shipping attacks, the only geopolitical premium. Gold about 3,675, slightly up after a 2% weekly fall; EUR/CHF about 0.93; VIX last about 17-18. No broad safe-haven flows.",
      sources: [
        'https://business-standard.com/markets/news/asian-markets-edge-higher-but-inflation-nvidia-concerns-remain-a-risk-126122100048_1.html',
        'https://www.nationthailand.com/news/world/40074861',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped), pressure rising. North Korea's plenary (since 18 Dec) is ratifying decisions, with stronger nuclear forces expected; closing communique likely 22-23 Dec. Iran war: Rubio says the US is 'not close' to a resolution. Black Sea spillover is drawing Romania and NATO closer to the war. No arms-control talks (New START expired Feb 2026). No China-Taiwan drills found yet; watch the 29-30 Dec anniversary of last year's drills.",
      sources: [
        'https://www.koreatimes.co.kr/foreignaffairs/northkorea/20261221/n-korea-holds-key-party-meeting-for-3rd-day-to-deliberate-draft-decisions',
        'https://www.cnbc.com/2026/12/21/us-iran-war-trump-hormuz-rubio.html',
      ],
    },
  },
  logistics: {
    status: 'green',
    note: "Green. No routes suspended, no sell-outs or price spikes found. Weekend yellow wind warning for Donegal has expired; no new Met Eireann warnings or ferry cancellations found. Paris: ADP notice ended 20 Dec; Air France pilots lifted their notice, cabin crew still called out to 26 Dec (not on the Zurich-Dublin route). The CGT rail strike from 22 Dec reported yesterday was a 2025 notice; no 2026 Christmas rail strike call. French tug strike: notice open, no restart found. Grand Est fuel last reported 7% of stations with difficulties (16 Dec). Swiss outlook mild, no snow warnings. No Zurich/Geneva/Basel/Dublin cancellations found.",
    sources: [
      'https://www.economiematin.fr/greve-air-france-transavia-adp-noel-2026',
      'https://www.actu-alt-plus.com/idees-solutions/prochaine-greve-sncf-decembre-2026-noel-preavis/42679/',
    ],
  },
};

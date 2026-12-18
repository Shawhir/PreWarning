// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-18: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-18',
  issuedAt: '2026-12-18T05:57:52Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (upper-mid band), unchanged. US-Iran: the IRGC says two more tankers hit mines east of Hormuz on 17 Dec while using 'unauthorized routes', after its 16 Dec claim of four tankers on fire and a 'new phase' requiring Iranian clearance; it also claims to have seized a third US unmanned surface vessel (16 Dec). CENTCOM says the main lanes are clear of mines; none of the claims is independently confirmed, and no clash with a US warship has been reported since Rezaei's 14 Dec order. Russia-Ukraine: overnight into 17 Dec, 152 drones, energy hit in Vinnytsia, 1 killed and 20+ injured in Zaporizhzhia. Lithuania's president calls the 40,000-troop Kaliningrad figure exaggerated (15 Dec). No incursions into NATO states 16-18 Dec, no Article 4/5, no new North Korean launch found.",
      sources: [
        'https://www.usnews.com/news/world/articles/2026-12-17/iran-says-two-tankers-hit-mines-during-oil-transfers-as-part-of-new-hormuz-management-phase',
        'https://www.koreatimes.co.kr/world/20261217/iran-says-oil-tankers-on-fire-in-hormuz-announces-new-phase-of-management',
        'https://en.lb.ua/news/2026/12/17/55002_overnight_strikes_recorded_19.html',
        'https://dailymaverick.co.za/article/2026-12-17-more-than-20-injured-as-russian-strikes-batter-southeastern-ukraine',
        'https://thedefensepost.com/2026/12/15/lithuania-russian-force-kaliningrad/',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. No Russian nuclear exercise, SSBN surge, bomber patrols, unusual NOTAMs or Sarmat/Burevestnik/Poseidon news found for 16-18 Dec (Sarmat 'combat duty' remains a 13 Dec declaration; service entry was promised by end-2026). No US/UK/French/NATO posture change or DEFCON reports. North Korea's year-end plenary, due to propose faster nuclear growth, has not yet been reported as opened.",
      sources: [
        'https://aljazeera.com/news/2026/12/15/north-korea-sets-nuclear-programme-goals-defying-calls-to-denuclearise',
        'https://www.elysee.fr/en/emmanuel-macron/2026/12/03/joint-statement-on-strengthening-franco-danish-cooperation-on-forward-deterrence',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No alerts, shelter activations, leadership relocations or Doomsday-aircraft activity found for 16-18 Dec in Russia, NATO states, Switzerland or Ireland. Background only: Denmark is boosting its emergency agency over rising sabotage threats (17 Dec); Poland opened its first new-programme shelter (16 Dec).",
      sources: [
        'https://cphpost.dk/2026-12-17/news/round-up/denmark-to-boost-emergency-agency-amid-rising-sabotage-threat/',
        'https://notesfrompoland.com/2026/12/16/poland-opens-first-shelter-built-under-new-government-civilian-protection-programme/',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, with strain. Trump said after the G20 that Putin wants peace and Zelensky does not; Zelensky called it 'nonsense' (17 Dec) and proposed a ceasefire on current lines; one report says Kyiv may skip the next trilateral round, but talks have not been broken off. The 17-18 Dec European Council was cancelled (Spanish politics); a short Ukraine meeting was held on 16 Dec. Prisoner exchange: about 1,000 per side done, about 700 per side to come. Holiday truces 24-26 Dec, 31 Dec-2 Jan, 6-8 Jan still scheduled. EU 22nd package endorsed, publication not yet confirmed; no Russian countermeasures. No expulsions, drawdowns or consulate closures 16-18 Dec. No US-Iran talks.",
      sources: [
        'https://thedefensepost.com/2026/12/17/zelensky-trump-ukraine-peace/',
        'https://www.manilatimes.net/2026/12/17/world/americas-emea/zelenskyy-gets-eu-show-of-support-after-trump-broadside/2493131',
        'https://www.aljazeera.com/news/2026/12/14/russia-agrees-additional-holiday-pause-in-hostilities-against-ukraine',
        'https://kyivindependent.com/eu-ministers-endorse-22nd-package-of-russia-sanctions-but-denmark-disappointed-with-where-it-fell-short/',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, easing: no Russian nuclear statement found for 15-18 Dec (Peskov, Lavrov, Zakharova, Ryabkov, Shoigu all quiet on nuclear issues); no ultimatum, readiness announcement or silence. Latest items remain Putin's 10 Dec press-conference boasts, his 13 Dec 'ready to repel' and 14 Dec 'no winners' remarks, and Medvedev's 3 Dec first-strike threat and 11 Dec doctrine restatement. Plan: lower to green if quiet holds through 21 Dec (one week).",
      sources: [
        'https://www.euronews.com/2026/12/10/putin-gives-no-timeline-to-end-war-on-ukraine-in-marathon-end-of-year-news-conference',
        'https://ru.themoscowtimes.com/2026/12/03/medvedev-prigrozil-nanesti-yadernyy-udar-po-evrope-posle-publikacii-rasshifrovki-a813496',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. Open cases with no news since 13 Dec: Coevorden-Bad Bentheim rail tampering (German police lead, no suspects), Bedag cyberattack on Canton Bern (no ransom demand, data leak not ruled out), Serbia's Prva Iskra blast (organised-crime prosecutor; sabotage not excluded). Denmark funds counter-GPS-jamming at sea amid a rising sabotage threat (17 Dec). No new Western European grid, cable, pipeline or airport-drone event found 16-18 Dec. Hormuz shipping: further Iranian mine claims (17 Dec), disputed by CENTCOM.",
      sources: [
        'https://nltimes.nl/2026/12/13/unknown-perpetrators-suspected-sabotage-newly-opened-netherlands-germany-railway',
        'https://www.netzwoche.ch/news/2026-12-11/cyberkriminelle-greifen-it-infrastruktur-der-bedag-an',
        'https://n1info.rs/english/news/serbian-military-analyst-warns-against-ruling-out-sabotage-after-unprecedented-prva-iskra-explosion/',
        'https://cyprus-mail.com/2026/12/17/iran-says-two-tankers-hit-mines-during-oil-transfers-as-part-of-new-hormuz-management-phase',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. 17 Dec: S&P 500 +3.2% (Nvidia-led), STOXX 600 +1.2%, SMI +0.2%; VIX down to 20.4. Brent up about 3-4% to about 87-89 on the Hormuz tanker claims, the only geopolitics-linked move. Gold about 3,680-3,710, flat to slightly up on a weaker dollar; EUR/CHF about 0.93, no franc bid. ECB hiked to 2.75% citing Middle East energy inflation; BoE held 5-4; BoJ hiked to 1.5% (18 Dec). US futures slightly lower on 18 Dec.",
      sources: [
        'https://www.irishtimes.com/business/2026/12/17/european-shares-rally-as-tech-stocks-gain-and-investors-digest-ecb-hike/',
        'https://www.cnbc.com/2026/12/17/boe-ecb-fed-interest-rates.html',
        'https://www.fool.com.au/2026/12/18/5-things-to-watch-on-the-asx-200-on-friday-18-december-2026/',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped), pressure rising. Iran asserts a Hormuz clearance regime and has no talks with the US. North Korea's year-end plenary is due to speed nuclear growth 'qualitatively and quantitatively'; Seoul says its first nuclear-powered submarine is near completion. US-Europe strain deepened over Trump's Zelensky remarks. No arms-control talks since New START expired (Feb 2026). No China-Taiwan drills found for December.",
      sources: [
        'https://aljazeera.com/news/2026/12/15/north-korea-sets-nuclear-programme-goals-defying-calls-to-denuclearise',
        'https://www.pravda.com.ua/eng/news/2026/12/17/8068169/',
      ],
    },
  },
  logistics: {
    status: 'green',
    note: "Green. No routes suspended, no sell-outs or price spikes found. The ADP strike at Roissy/Orly was reportedly lifted late on 16 Dec after a deal (ADP and CGT to AFP). French tug strike: open-ended notice, no restart confirmed. Grand Est fuel last reported at 7% of stations with difficulties (16 Dec). No Irish Sea or Celtic Sea ferry cancellations found 16-18 Dec (minor Rosslare-Cherbourg retime 15 Dec). No weather warnings or Zurich/Geneva/Basel/Dublin cancellations found.",
    sources: [
      'https://www.leconseilpatrimoine.fr/consommation/greve-levee-roissy-orly-noel-accord-adp-vols/',
      'https://www.ferryhopper.com/en/ferry-disruptions?tripDate=20261215&country=all',
    ],
  },
};

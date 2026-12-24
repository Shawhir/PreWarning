// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-24: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-24',
  issuedAt: '2026-12-24T05:57:00Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (upper band), unchanged in status. US-Iran: the IRGC says it fired missiles at a US Patriot site at Kuwait's Ali Al Salem base (21-22 Dec; Kuwait intercepted missiles and drones, called it a 'dangerous escalation', did not confirm damage), after a US drone strike in Iraq killed 3 Iranians and a Kataib Hezbollah commander (21 Dec). A US aircraft disabled the cargo ship Ken G in the Gulf of Oman (22 Dec); on 23 Dec an LNG tanker was hit by a projectile and Iran claims more vessels on fire. US officials warn hostilities could 'escalate rapidly'; Trump ruled out immediate strikes on Iran. Iran is not a nuclear power, so this cannot make the category red. Ukraine: about 15 missiles on Kyiv energy targets on 22 Dec and a 23 Dec barrage killing at least 17-20, hours before the 48h truce, which began 00:01 Moscow 24 Dec with no violations reported in the first hours. Black Sea: no new ship strikes since 18 Dec. No NATO airspace incursions or North Korean launches found.",
      sources: [
        'https://www.aljazeera.com/news/2026/12/22/irans-irgc-says-it-hits-us-patriot-missile-site-at-kuwait-military',
        'https://gulfnews.com/world/gulf/kuwait/iran-claims-missile-strike-on-us-patriot-system-in-kuwait-after-alleged-jask-attack-1.500792062',
        'https://euronews.com/2026/12/23/us-warns-hostilities-with-iran-may-escalate-rapidly-as-iranian-attacks-and-hormuz-clashes-',
        'https://www.aljazeera.com/news/2026/12/23/russian-strikes-kill-at-least-7-in-kyiv-hours-before-christmas-ceasefire',
        'https://www.france24.com/en/europe/20261223-fragile-christmas-truce-begins-in-ukraine-after-deadly-russian-strikes',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. No Russian nuclear exercise, SSBN or bomber activity, unusual NOTAMs or Sarmat/Burevestnik/Poseidon events found for 22-24 Dec; no US/UK/French posture change or DEFCON reports. North Korea's 'decisive measures' remain unspecified; the Supreme People's Assembly is due in late December (see strategic).",
      sources: [
        'https://www.koreatimes.co.kr/foreignaffairs/northkorea/20261222/nk-leader-highlights-unspecified-decisive-measures-to-expand-nuclear-capability-at-key-party-meeting',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter activations, leadership relocations or Doomsday-aircraft activity found for 22-24 Dec in Russia, NATO states, Switzerland or Ireland.",
      sources: [
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green. The 48h holiday truce started 00:01 Moscow 24 Dec; both sides warn they will respond to violations; next pauses 31 Dec-2 Jan and 6-8 Jan. Peskov (21-22 Dec): next trilateral round hoped for after New Year, Kyiv showing 'little flexibility'; no Putin-Trump call scheduled, a Christmas greeting planned; work on a new prisoner exchange continues (lists being checked). Kuwait's Foreign Ministry calls the Ali Al Salem strike a sovereignty violation. No Russian countermeasures to the EU 22nd package, no Romania-Russia summons, no new expulsions, drawdowns or closures found 22-24 Dec. US-Iran: no contacts found; Qatar channel deadlocked.",
      sources: [
        'https://www.presstv.co.uk/Detail/2026/12/23/783924/russia-ukraine-christmas-ceasefire-takes-effect-amid-warnings-of-retaliation',
        'https://english.news.cn/europe/20261221/af9ae0367c474e7e81734b524522293c/c.html',
        'https://thehill.com/policy/international/6300825-trump-administration-commemorate-ceasefire',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, steady. No Russian nuclear statement, ultimatum or readiness announcement found for 20-24 Dec (five quiet days). Iran vows a 'strong' response and 'painful revenge' to the Iraq strike (conventional threats). North Korea rejects denuclearisation (counted under strategic). Lower to green if Russian quiet holds through 26 Dec.",
      sources: [
        'https://middleeastmonitor.com/20261222-iran-threatens-painful-revenge-against-enemies-over-assassinations',
        'https://abc7ny.com/post/iraq-attack-today-iran-blames-usa-rare-drone-strike-dhi-qar-killed-3-iranians-iraqi-amid-ongoing-war/20187954/',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. New: Poland's CERT named a Russian FSB unit behind attacks on 30 solar and wind farms (21 Dec). Orlen/Tauron: ransomware; Tauron reports possible customer data theft and a ransom demand; ministers point to Russia, no formal attribution. Romania says it foiled several Russian-linked sabotage attempts (18 Dec). Heathrow 27L drone report (21 Dec) still unconfirmed; landings continued. No new cable, pipeline, grid, rail or GPS-jamming event found 22-24 Dec.",
      sources: [
        'https://www.pv-magazine.com/2026/12/21/poland-names-russian-fsb-unit-behind-attacks-on-30-solar-and-wind-farms/',
        'https://www.helpnetsecurity.com/2026/12/21/poland-energy-companies-cyberattacks-orlen-tauron/',
        'https://aljazeera.com/news/2026/12/18/romania-says-it-foiled-multiple-russian-linked-sabotage-attempts',
        'https://dronexl.co/2026/12/22/heathrow-27l-drone-report-ba923-unconfirmed/',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. 22 Dec: STOXX 600 about +0.6% (banks and defence); S&P 500 at its highest close since 3 Dec (21 Dec). Signals feed 24 Dec: VIX about 15.7, gold about 3,629, Brent about 88.5, EUR/CHF about 0.925. No reaction to the Kuwait strike; no safe-haven flows.",
      sources: [
        'https://brusselsmorning.com/stoxx-600-rises-0-6-on-bank-gains-tech-lags-frankfurt-2026/107968/',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped), pressure rising. US-Iran: direct tit-for-tat (Iraq, Kuwait, Gulf of Oman), US warns of rapid escalation, no talks. North Korea: 'decisive measures' to strengthen nuclear posture, 2027 expansion goals, Supreme People's Assembly due late December. Black Sea: 18 ships hit since October. No arms-control talks. No China-Taiwan drills found yet; watch from 25 Dec (last year's drills ran 29-31 Dec).",
      sources: [
        'https://euronews.com/2026/12/22/north-koreas-leader-kim-vows-to-bolster-nuclear-forces-at-year-end-party-meeting',
        'https://gulfnews.com/uae/middle-east-war-trump-rules-out-immediate-iran-strikes-as-gulf-tankers-hit-1.500793324',
      ],
    },
  },
  logistics: {
    status: 'green',
    note: "Green. No routes suspended, no sell-outs or price spikes found. Met Eireann forecast a relatively mild Christmas Eve and Day; no warning found. Dublin Airport closed 25 Dec, reopens 26 Dec. Paris strike notices (to 26 Dec) reported withdrawn for Air France crews; only relevant if routing via Paris. French tug strike: status unknown, Cherbourg and Roscoff not mentioned. No ferry cancellations, MeteoSwiss or Meteo-France warnings, or Zurich/Geneva/Basel/Dublin cancellations found (search coverage thin for 23-24 Dec).",
    sources: [
      'https://www.irishtimes.com/environment/2026/12/18/met-eireann-issues-strong-wind-warnings-for-western-counties-throughout-weekend/',
      'https://airmappr.com/cabin-crew/news/2026-12/air-france-cabin-crew-pilots-christmas-strike-called-off-2026',
    ],
  },
};

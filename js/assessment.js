// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-26: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-26',
  issuedAt: '2026-12-26T05:57:22Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (upper band), unchanged in status. Ukraine: the Christmas truce largely paused the long-range air campaign (front-line violations claimed by both sides), then Russia struck Kyiv with missiles moments after it expired on 26 Dec (five-storey building hit, 11 injured); the pre-truce barrage on 23 Dec used about 40 cruise and 36 ballistic missiles and 295 drones, killing at least 20. Finland: wreckage of the object shot down on 23 Dec found in Pyhajarvi on 24 Dec; origin, type and warhead unconfirmed; Finnish media's first hypothesis is a stray Ukrainian drone; Helsinki has accused no one, the Border Guard contacted its Russian counterpart, PM Orpo calls the situation 'stable'. US-Iran: IRGC claims an MQ-9 downed near Jask and a US unmanned surface vessel destroyed (24 Dec) and four tankers hit west of Hormuz (25 Dec); Bessent calls the tanker claim a lie; Vahidi threatens a response 'without geographical restrictions'. No confirmed direct US-Iran exchange 24-26 Dec. Black Sea, Kaliningrad, NATO airspace: nothing new. No North Korean launch since 16 Dec.",
      sources: [
        'https://www.kmbc.com/article/russian-missiles-drones-ukraine-christmas-truce-ends/74795279',
        'https://www.aljazeera.com/news/2026/12/24/russia-ukraine-begin-christmas-ceasefire-after-a-day-of-deadly-strikes',
        'https://swedenherald.com/article/wreckage-of-object-shot-down-over-central-finland-found-on-christmas-eve',
        'https://valtioneuvosto.fi/en/-/prime-minister-orpo-finland-s-security-situation-stable-despite-drone-incident',
        'https://aa.com.tr/en/middle-east/iran-says-electronic-warfare-operation-brought-down-us-drone-over-gulf/4170458',
        'https://www.aninews.in/news/world/us/crumbling-irgc-leadership-is-lying-us-treasury-secretary-bessent-hits-out-over-claims-of-oil-tankers-hitting-mines20261225063708/',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. No Russian nuclear exercise, SSBN or bomber activity, unusual NOTAMs or Sarmat/Burevestnik/Poseidon events found for 24-26 Dec; no US/UK/French posture change or DEFCON reports. North Korea's Supreme People's Assembly (end of December) not yet reported.",
      sources: [
        'https://ru.themoscowtimes.com/2026/12/13/eshche-budem-dorabatyvat-putin-s-opozdaniem-na-shest-let-obyavil-o-postanovke-na-a814201',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter activations, leadership relocations or Doomsday-aircraft activity found for 24-26 Dec in Russia, NATO states, Switzerland or Ireland (Kyiv's routine air-raid shelter call on 26 Dec only).",
      sources: [
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green. Putin (24 Dec) said the truce was 'generally being observed' and that he had received no proposal to merge the three truces; the Kremlin rejected a Zelensky/European proposal to extend the pause to 8 Jan and claims 3,000+ Ukrainian breaches. New Year and Orthodox Christmas pauses still listed (dates vary by source: about 30/31 Dec-1/2 Jan and 5/6-7/8 Jan). Trilateral talks hoped for after New Year, no date. Finland has not summoned Russia's ambassador over the 23 Dec object. Qatar condemned Iran over its LNG carrier (23 Dec); no further escalation. US-Iran: messages via intermediaries only. No expulsions, drawdowns or closures found 24-26 Dec.",
      sources: [
        'https://meduza.io/en/news/2026/12/24/putin-says-christmas-ceasefire-with-ukraine-is-generally-holding-and-denies-receiving-proposal-to-combine-three-short-holiday-truces-into-one',
        'https://informat.ro/en/international/kremlin-rejects-extension-of-christmas-truce-in-ukraine-153597',
        'https://thedefensepost.com/2026/12/24/russia-ukraine-christmas-truce/',
        'https://aljazeera.com/news/2026/12/24/finland-shoots-down-flying-object-probes-suspected-airspace-violation',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, steady. No Russian nuclear statement, ultimatum or readiness announcement found for 24-26 Dec; the latest is Ryabkov's 23 Dec remark that nuclear deterrence is faltering (analytical). Iran's Vahidi threatens a response 'without geographical restrictions' (conventional). North Korea: nothing new. Lower to green if Russian quiet holds to about 30 Dec.",
      sources: [
        'https://tass.com/politics/2240101/amp',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. No new hybrid attack in Europe found for 24-26 Dec. Finland reports a near-miss in early December: a shadow-fleet tanker, newly reflagged to Russia, was reported to plan dragging its anchor across Gulf of Finland cables and left the Baltic without incident (reported 22-24 Dec). IISS counts Russian sabotage in Europe up 16% in the year to September. Open items: Orlen/Tauron ransomware; Coevorden-Bad Bentheim rail tampering; Bedag (Canton Bern); Prva Iskra. Hormuz war-risk premiums about 7% of hull value.",
      sources: [
        'https://foreignpolicy.com/2026/12/22/baltic-sea-sabotage-russia-finland-shadow-fleet/',
        'https://www.eurointegration.com.ua/news/2026/12/24/7252780/index.amp',
        'https://breakingdefense.com/2026/12/sabotage-drones-and-europes-changing-defense-posture-2026-in-review/',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. 24 Dec short session: S&P 500 +0.7% to about 7,431, highest close since 13 Nov, all sectors up. Brent about 90.3-90.8 after touching 94 before Christmas. Gold about 3,650, rallying from a four-week low near 3,569. VIX about 15 (feed 14.8); EUR/CHF about 0.925 (feed; one unconfirmed report of a brief dip below 0.91). European markets closed 25-26 Dec. No safe-haven flows.",
      sources: [
        'https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-thursday-12242026-nid24122026/',
        'https://www.5paisa.com/news/oil-prices-extend-losses-as-brent-falls-0-3-percent-to-90-34',
        'https://www.bullionvault.com/gold-news/gold-price-news/gold-silver-christmas-dollar-122420261',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped), pressure rising. Iran's IRGC claims escalating action against US drones and vessels and threatens 'no geographical restrictions'; US denies. Ukraine war resumed at full intensity right after the truce; Kremlin rejects a longer pause. NATO-edge incidents (Romania, Finland) continue. North Korea: nuclear expansion plans for 2027. No arms-control talks. No China-Taiwan drills found yet; watch 29-31 Dec.",
      sources: [
        'https://www.aninews.in/news/world/us/crumbling-irgc-leadership-is-lying-us-treasury-secretary-bessent-hits-out-over-claims-of-oil-tankers-hitting-mines20261225063708/',
        'https://gbnews.com/news/world/russia-launches-missile-attack-kyiv',
      ],
    },
  },
  logistics: {
    status: 'green',
    note: "Green. No routes suspended, no sell-outs or price spikes found. Dublin Airport resumes normal operations 26 Dec (about 100,000 passengers a day expected to 2 Jan). Met Eireann: blustery St Stephen's Day, mild and unsettled week, no warnings found for 26-30 Dec. MeteoSwiss: possible heavy-snow warning for the eastern Alps only (date unconfirmed); lowlands mild. No French rail or road strike notices, ferry cancellations or Zurich/Geneva/Basel cancellations found.",
    sources: [
      'https://www.irishtimes.com/ireland/2026/12/21/waiting-for-white-christmas-alas-its-a-no-show-for-snow-this-year/',
      'https://www.rustourismnews.com/2026/12/14/dublin-airport-expects-1-1-million-christmas-travelers-before-closing-on-december-25/',
    ],
  },
};

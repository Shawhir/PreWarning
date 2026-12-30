// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-30: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-30',
  issuedAt: '2026-12-30T05:57:17Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (upper band), unchanged in status. New: US strikes on Cuba (28 Dec): F-35 'precision strikes' on a Havana naval shipyard and military facility, confirmed by Rubio and Hegseth and widely reported; Trump says the US 'may go all the way' and threatens bigger strikes if Cuba retaliates. Cuba is not a nuclear power and Russia has announced no military response (its 2025 pact with Cuba has no mutual-defence clause), so this is not combat between nuclear powers; it is a US action against a Russian partner and is weighed here and in strategic context. Ukraine: Russian strikes before the New Year truce: 197 drones overnight into 28 Dec (at least 4 killed, Kyiv blackout); ballistic missiles on Kyiv early 30 Dec; Zelensky warns about 70 missiles are readied. NATO edge: Finland police confirmed the Kh-101 (27 Dec); Poland's Sikorski says the 26 Dec drone crash (likely Geran-5) 'will not go unanswered' and set 48 hours to decide; no new incursions 28-30 Dec. ISW: continued heavy airlift into Kaliningrad. US-Iran: more tankers hit off Khasab and in Hormuz (28-29 Dec); CENTCOM says a US aircraft destroyed an IRGC sea drone suspected of laying mines (28 Dec). Iraq: Kataib Hezbollah ultimatum lapsed without attack; Iran brokered a temporary truce; KH called talks with PM al-Zaidi 'positive' (29 Dec). No PLA exercise around Taiwan; no North Korean launch since 16 Dec. Not red: no sustained direct combat between nuclear powers.",
      sources: [
        'https://axios.com/2026/12/28/trump-cuba-attack-strikes-drones',
        'https://www.cnbc.com/2026/12/28/cuba-precision-strike-trump-missile.html',
        'https://www.twz.com/news-features/u-s-executes-unprecedented-strikes-on-cuba',
        'https://euronews.com/2026/12/28/russian-overnight-strikes-kill-at-least-four-in-ukraine-and-trigger-blackout-in-kyiv',
        'https://www.arabnews.com/world/russia-fires-missiles-on-kyiv-hours-before-new-year-truce-3018237',
        'https://www.eurointegration.com.ua/eng/news/2026/12/28/7252894/',
        'https://gulfnews.com/world/mena/two-tankers-struck-off-oman-in-single-day-as-hormuz-tensions-escalate-1.500798892',
        'https://www.newarab.com/news/iran-brokers-temporary-truce-between-iraq-and-kataib-hezbollah',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. No Russian nuclear exercise, SSBN or bomber activity, unusual NOTAMs or Sarmat/Burevestnik/Poseidon events found for 28-30 Dec, including after the US strikes on Cuba; no US/UK/French posture change or DEFCON reports. Ryabkov rules out 'aggressive' Sarmat deployment while 'keeping powder dry' (29 Dec). Heavy airlift into Kaliningrad continues (ISW 27 Dec, conventional logistics). North Korea's SPA had not convened as of 28 Dec.",
      sources: [
        'https://www.criticalthreats.org/analysis/russian-offensive-campaign-assessment-december-27-2026',
        'https://koreatimes.co.kr/foreignaffairs/northkorea/20261228/n-koreas-kim-attends-constitution-day-ceremony-for-2nd-straight-year',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter activations, leadership relocations or Doomsday-aircraft activity found for 28-30 Dec in Russia, NATO states, Switzerland or Ireland. Russia issued an advisory to its citizens in Cuba (routine consular step).",
      sources: [
        'https://www.cubaheadlines.com/articles/349317',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, watch. Cuba: the Kremlin calls the US strike 'unprovoked aggression' that may affect US-Russia contacts but says dialogue continues; Putin expressed 'firm solidarity' to Diaz-Canel (29 Dec); Russia and China back Cuba's call for an emergency UN Security Council session. Not 'talks broken off', so below amber. Finland: Stubb says further measures will be decided with EU and NATO partners; Sweden summoned Russia's ambassador over the Finnish airspace violation (about 28-29 Dec). Poland's response to its drone crash is due. No expulsions, drawdowns or closures found 28-30 Dec. New Year truce confirmed: 22:01 CET 30 Dec to 22:01 CET 1 Jan; Orthodox Christmas truce about 6-8 Jan. Kyiv proposes trilateral talks in Abu Dhabi after New Year. Iran rejects direct US talks and condemned the Cuba strike.",
      sources: [
        'https://www.usnews.com/news/world/articles/2026-12-28/kremlin-calls-us-strike-on-cuba-an-unprovoked-act-of-aggression-that-may-hurt-us-russia-ties',
        'https://www.euronews.com/2026/12/29/putin-expresses-firm-solidarity-with-cuba-after-us-strikes-on-havana',
        'https://swedenherald.com/article/sweden-summons-russian-ambassador-over-violation-of-finnish-airspace',
        'https://www.npr.org/2026/12/29/g-s1-161471/russia-finland-missile',
        'https://www.aljazeera.com/news/2026/12/29/zelenskyy-warns-russia-planning-massive-new-years-eve-missile-strike',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, steady. Ryabkov interview (29 Dec): hopes arms-control talks resume but insists French and UK arsenals be counted; Il Sole reports him warning that a European challenge could force Russia to consider nuclear use; this restarts the quiet clock. Medvedev mocked the Cuba strike as a 'small victorious operation', no nuclear threat. No ultimatum with a deadline or readiness announcement; no Putin New Year address yet. North Korea: nothing new. Lower to green only after a week without Russian nuclear references (earliest about 5 Jan).",
      sources: [
        'https://tass.com/politics/2242745',
        'https://tass.com/politics/2242749',
        'https://www.nacionale.com/en/articles/would-russia-defend-cuba-us-strike-what-moscow-said-ryabkov-military-agreement',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. No new hybrid attack in Europe found for 28-30 Dec. Background: GPS problems for up to 77% of aircraft over the Baltic states (18-23 Dec); Renfe data breach (19 Dec); cyberattacks on Caixa Geral, E.Leclerc and Spain's DGT (20-21 Dec). Open items: Orlen/Tauron ransomware; Coevorden-Bad Bentheim rail tampering; Bedag (Canton Bern); Prva Iskra. Hormuz: JMIC threat 'severe', further attacks highly likely; about 16 vessels hit since 1 Dec; traffic about 80% below pre-war.",
      sources: [
        'https://gulfnews.com/world/mena/251-maritime-incidents-jmic-warns-of-more-attacks-on-tankers-in-strait-of-hormuz-1.500797724',
        'https://militarnyi.com/en/news/in-december-up-to-77-of-aircraft-had-gps-problems-over-the-baltic-states-aerowiki/',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. 28 Dec close: S&P 500 7,419 (-0.2%) on the Cuba strikes and new US chip-export curbs on China; a mild move, no flight to safety. Gold fell to about 3,600 (28 Dec) and 3,554 (feed, 29 Dec) on a firm dollar and bets on a January Fed hike: the opposite of a fear signal. Brent about 91 on 28 Dec; the feed's 86.9 (-4.3%) is unverified and may reflect the February contract's expiry on 30 Dec. VIX about 15.5; EUR/CHF 0.924. Fed minutes due 30 Dec.",
      sources: [
        'https://www.thestar.com.my/news/world/2026/12/29/us-stocks-close-lower-following-us-strike-on-cuba',
        'https://www.kitco.com/news/off-the-wire/2026-12-28/firm-dollar-and-fed-rate-hike-bets-pressure-gold',
        'https://financefeeds.com/brent-crude-near-91-last-week-of-2026/',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped), pressure rising. US military action against Cuba, a Russian partner, with threats of more; Russia and China rally diplomatically. US-Iran: blockade and Gulf shipping attacks continue; Trump says Iran is 'holding out' on a deal. Russia-NATO: Finland and Poland weighing responses to incursions; Russia demands UK and French arsenals be counted in any arms control. Taiwan rejects a Trump claim that 'Taiwan is China' (29 Dec); no PLA drills. North Korea: nuclear expansion plans for 2027.",
      sources: [
        'https://abcnews.com/International/live-updates/iran-live-updates-bulk-carrier-hit-projectile-strait/?id=139085063',
        'https://www.taipeitimes.com/News/front/archives/2026/12/29/2003870251',
      ],
    },
  },
  logistics: {
    status: 'green',
    note: "Green. No routes suspended, no sell-outs or price spikes found. Weather turning: Ireland cold snap from New Year's Eve (2-7 C, hail, sleet, thunder, snow on mountains; no Met Eireann warnings); France: front with heavy rain and strong westerlies 29-30 Dec, gale risk 31 Dec, possible storm with snow 1 Jan (10 departments yellow on 27 Dec); Switzerland: cold front 31 Dec, lowland gusts about 50 km/h, snow line to about 800 m (no MeteoSwiss warning level found). Belgian air traffic control (Skeyes) strike notice runs to 9 Jan, unions say holidays spared. No ferry, Dublin Airport or French strike disruption found.",
    sources: [
      'https://www.irishtimes.com/ireland/2026/12/28/cold-snap-with-possible-hail-and-sleet-to-follow-warmest-christmas-on-record/',
      'https://www.blick.ch/wetter/silvester-wetter-schneefallgrenze-sinkt-unter-1000-meter/f34939p',
      'https://www.letribunaldunet.fr/meteo/tempete-1er-janvier-2027-rafales-neige.html',
      'https://www.deplacementspros.com/mobility-management/belgique-les-controleurs-aeriens-deposent-un-preavis-de-greve-jusqu-au-9-janvier',
    ],
  },
};

// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-28: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-28',
  issuedAt: '2026-12-28T05:56:59Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (upper band), unchanged in status; NATO-edge incidents converging. Finland: after the Kh-101 cruise missile shot down on 23 Dec (reported to be heading for the Haapajarvi depot), a Russian An-124 transport entered Finnish airspace near Porvoo for about 2 minutes on 26 Dec. ISW (26 Dec) judges it 'implausible' the missile strayed in unintentionally, against Stubb's 'not deliberate'. Rutte expressed 'full solidarity'; no Article 4 request. Poland reported a suspected Russian drone near Hrubieszow and one crashed in Moldova (about 26-27 Dec, dates unconfirmed). Ukraine: Russia hit Kyiv with ballistic missiles and 73 drones as the truce ended (26 Dec), then 229 drones overnight into 27 Dec (at least 10 killed, power cut in Kyiv and five regions); ISW expects large strikes around the New Year truce. Ukraine struck a Bryansk electronics plant with its own missiles; the reported Volgograd refinery strike is unconfirmed. US-Iran: tanker hit by an unidentified projectile 18 nm NE of Khasab, Oman (27 Dec, UKMTO via one outlet); Kataib Hezbollah warned people away from the US embassy area in Baghdad (26 Dec). No confirmed direct US-Iran exchange. Not red: no sustained direct combat between nuclear powers.",
      sources: [
        'https://www.euronews.com/2026/12/26/finland-reports-new-suspected-russian-plane-violation-after-protest-over-downed-missile',
        'https://thedefensepost.com/2026/12/26/finland-probes-suspected-russian-military-aircraft-airspace-violation-off-porvoo/',
        'https://www.criticalthreats.org/analysis/russian-offensive-campaign-assessment-december-26-2026',
        'https://www.kyivpost.com/post/94048',
        'https://www.npr.org/2026/12/26/g-s1-161161/russia-hits-kyiv-with-missiles-after-christmas-truce-ends',
        'https://www.aljazeera.com/news/2026/12/26/iraq-tightens-security-as-kataib-hezbollah-warns-people-to-avoid-us-embassy',
        'https://ua.news/en/dovkolo-svitu/nevstanovlenii-snariad-uraziv-tanker-u-prototsi-ormuz-bilia-omanu-anadolu',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. No Russian nuclear exercise, SSBN or bomber activity, unusual NOTAMs or Burevestnik test found for 26-28 Dec. No US/UK/French posture change or DEFCON reports. North Korea: Ju Chang Il nominated to chair the SPA Standing Committee; no SPA session date yet.",
      sources: [
        'https://thedefensepost.com/2026/12/26/how-far-can-russias-burevestnik-nuclear-cruise-missile-fly/',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter activations, leadership relocations or Doomsday-aircraft activity found for 26-28 Dec in Russia, NATO states, Switzerland or Ireland.",
      sources: [
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green. Russia sent Finland an unpublished written reply over the missile; Peskov declines comment. No expulsions, drawdowns or closures found 26-28 Dec, so below the amber bar. Truces: New Year pause 00:01 31 Dec to 00:01 2 Jan (Moscow); Orthodox Christmas pause about 6-8 Jan; neither cancelled. Zelensky warns of 'really strong steps' if Russia keeps striking (27 Dec). Trilateral talks and a further 700-for-700 prisoner swap expected after New Year. US says it is pushing for direct talks with Iran (28 Dec); no Iranian reply yet.",
      sources: [
        'https://www.nacionale.com/en/articles/what-has-russia-said-finland-missile-shot-down-ambassador-summoned-peskov',
        'https://www.business-standard.com/amp/markets/commodities/oil-falls-as-us-push-for-direct-talks-with-iran-reduces-west-asia-tensions-126122800078_1.html',
        'https://www.pravda.com.ua/eng/news/2026/12/23/8069060/',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, steady. Russian MFA (25 Dec) accused NATO of aggression and threatened to ensure security 'by force', with no nuclear reference found. No Russian nuclear statement, ultimatum or readiness announcement found for 24-28 Dec. Iran and North Korea: nothing new. Lower to green if Russian nuclear quiet holds to about 30 Dec.",
      sources: [
        'https://gordonua.com/ukr/section-politics/news-v-myd-rf-pryhrozyly-nato-chto-obespechat-bezopasnost-sylovyim-putem-25-12-2026.html',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. Single unverified report (27 Dec): Western officials link predawn fires at European factories and warehouses to Russian sabotage, and the North Atlantic Council reportedly called it a 'synchronized hybrid campaign'; needs a second source before it counts. Russian drone strikes cut power in Kyiv and five Ukrainian regions (27 Dec, counted under conventional). No Baltic cable, rail, grid, GPS-jamming or major cyber incident found 26-28 Dec. Open items: Orlen/Tauron ransomware; Coevorden-Bad Bentheim rail tampering; Bedag (Canton Bern); Prva Iskra. Hormuz war-risk premiums about 7% of hull value.",
      sources: [
        'https://theprimary.com/government/2026-12-27/europe-predawn-fires-russian-sabotage',
        'https://www.insurancejournal.com/news/international/2026/12/21/896623.htm',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. 28 Dec early trade: Brent about 90.25 (-0.6%), WTI about 80.4, easing on the US push for direct talks with Iran; the signals feed's 87.4 (-7%) is wrong (stale or bad baseline). Gold about 3,645-3,670. EUR/CHF about 0.92-0.93 (feed timed out). VIX about 15. No safe-haven flows.",
      sources: [
        'https://www.business-standard.com/amp/markets/commodities/oil-falls-as-us-push-for-direct-talks-with-iran-reduces-west-asia-tensions-126122800078_1.html',
        'https://exchangerate.guru/eur/chf/',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped), pressure rising. Repeated Russian incursions at NATO's edge (Finland missile and An-124, Poland and Moldova drones); ISW doubts the missile was accidental. US-Iran tit-for-tat continues but the US now pushes for direct talks. China ran a maritime 'special law enforcement' operation east of Taiwan from 23 Dec; no PLA exercise announced; watch 29-31 Dec. No arms-control talks.",
      sources: [
        'https://www.arabnews.com/world/taiwan-condemns-china-maritime-drills-urges-ships-to-disregard-orders-3017778',
        'https://cbc.ca/news/world/russia-ukraine-attacks-drones-9.7475319',
      ],
    },
  },
  logistics: {
    status: 'green',
    note: "Green. No routes suspended, no sell-outs or price spikes found. No Met Eireann warnings or named storm for 28 Dec-2 Jan. Brittany Ferries Cherbourg-Rosslare running (Barfleur). No MeteoSwiss/Meteo-France warnings, French New Year strikes, or Zurich/Geneva/Basel/Dublin cancellations found.",
    sources: [
      'https://www.aferry.com/ferry-deals/no8287/brittany-ferries-route-changes/',
    ],
  },
};

// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-06: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-06',
  issuedAt: '2026-12-06T05:58:35Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber, mid-band, unchanged. Overnight 4–5 Dec Russia fired 25 Kh-101 cruise missiles (all shot down), ballistic missiles and 123 drones; at least 2 were killed in Kyiv and 8 across Ukraine, and the EU calls the strikes possible war crimes. Poland scrambled jets during the strikes with no violation of its airspace (single source). No Russian naval or air moves around Kaliningrad or the Suwałki gap. Lithuania paused its border reinforcement on 3 Dec because intelligence showed no new Russian troop movements. No Article 4 request; Reuters says some allies are holding back because they are unsure of US support. Russia claims another cargo ship hit off Odesa on 5 Dec (single source). Estonia's road crossings stay shut and rail freight continues. Ukraine and Poland's 'Proxy Break' operation targeted a Russian-run sabotage network. No Oreshnik use.",
      sources: [
        'https://www.clickondetroit.com/news/world/2026/12/05/russia-pummels-kyiv-with-ballistic-missiles-killing-2-and-wounding-17/',
        'https://euronews.com/2026/12/05/eu-says-recent-russian-attacks-could-be-war-crimes-as-strikes-kill-four-in-ukraine',
        'https://euromaidanpress.com/2026/12/04/lithuania-stands-down-its-troops-on-russias-kaliningrad-border-but-wants-russian-missiles-stopped-before-they-reach-nato-skies/',
        'https://defence24.com/defence-policy/russian-missiles-in-poland-allies-cautious-over-nato-article-4',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, close to amber, unchanged. Sarov VNIIEF blast (late 3 Dec): 5 dead, officially a propellant charge going off in a conventional-munitions building, with no radiation. A claim that a senior missile designer's deputy died there is single-source. 'Sputnik-S' is still only an allegation, with no NOTAMs or launch preparations; the 3 Dec Plesetsk launch carried Rassvet internet satellites. No strategic exercise, ICBM or SLBM launches, bomber or submarine surge, or new deployments to Kaliningrad or Belarus. No formal readiness statement. No UK, French or US posture changes.",
      sources: [
        'https://www.themoscowtimes.com/2026/12/04/explosion-kills-5-at-top-nuclear-research-facility-in-nizhny-novgorod-a812449',
        'https://www.washingtontimes.com/news/2026/dec/4/explosion-inside-russias-main-nuclear-research-center-kills-5/',
        'https://russianspaceweb.com/spacecraft-military-soyuz-2-1b-2026-1203.html',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter orders, leadership relocations or emergency powers in Switzerland, Ireland or NATO states on 4–6 Dec. Lithuania is calming public fears over the blockade claims, and its long-term shelter programme continues with no new orders.",
      sources: [
        'https://www.lrt.lt/en/news-in-english/19/3134260/lithuania-calms-fears-as-russia-accuses-europe-of-plotting-kaliningrad-blockade',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, borderline and leaning amber. The trend is Moscow shutting Europe out of talks rather than relations breaking: there are no drawdowns, expulsions or new 'leave' advisories. On 4 Dec the EU, E5, NATO and Ukraine, with Witkoff and Kushner, said they are ready for envoy-level talks and asked Russia to set a date. Peskov (5 Dec) said talks with Europeans 'may be completely pointless' and wants Europe to 'clarify' its position; the Ushakov invitation to Moscow is stalled. CIA chief Ratcliffe says Putin is unlikely to consider a deal before spring. France summoned Russia's chargé after the 3–4 Dec Russian summonses. OSCE talks on a 2027 chair move to Vienna this week. No Putin–Trump call, no prisoner swap. Irish DFA advice unchanged.",
      sources: [
        'https://www.consilium.europa.eu/en/press/press-releases/2026/12/04/statement-by-the-eu-e5-nato-and-ukraine-on-today-s-ukraine-peace-and-security-consultation/',
        'https://www.themoscowtimes.com/2026/12/05/kremlin-says-it-wants-europeans-to-clarify-position-on-ukraine-talks-a812460',
        'https://tass.com/politics/2230097',
        'https://www.spokesman.com/stories/2026/dec/05/russia-unlikely-to-weigh-deal-to-end-ukraine-war-u/',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, close to red, unchanged. Lavrov at the Doha Forum (5 Dec) said Paris and London wrongly assumed Russia would not use nuclear weapons against them despite violations of its red lines. He cited Storm Shadow/SCALP missiles and France's plan to extend its nuclear umbrella, called the fake transcript proof of their 'real intentions', and questioned resuming US–Russia nuclear talks. Russian state TV (4 Dec) threatened France and Britain with nuclear annihilation. Medvedev's 3 Dec remarks: a conditional first strike, plus a call for the 'elimination' of Macron and Burnham. Still not red: Putin has said nothing, and there is no ultimatum, deadline or formal readiness statement. Macron and Burnham call it 'a new low'.",
      sources: [
        'https://mid.ru/en/foreign_policy/news/themes/id/2171820/',
        'https://tass.com/politics/2230131',
        'https://meduza.io/en/feature/2026/12/04/a-fake-transcript-had-macron-and-burnham-plotting-to-blockade-kaliningrad-and-crimea-now-russian-state-tv-is-threatening-france-and-britain-with-nuclear-annihilation',
        'https://www.cbsnews.com/news/russia-macron-burnham-fake-call-transcript/',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber, unchanged. Estonia's road border stays shut and the Narva rail crossing is still open for freight. Correction: the European Commission IT outage (3 Dec) is officially put down to maintenance, not a cyberattack; a separate cyberattack that began in October is still being investigated. 'Proxy Break' (4 Dec) targeted a Russia-linked paid-sabotage network in Ukraine and Poland. Dutch media link the September rail-sabotage suspects to a group that planned to attack the NATO summit. No new drones at airports, cable damage, GPS-jamming spikes or bomb hoaxes on 4–6 Dec.",
      sources: [
        'https://securityaffairs.com/204621/security/eu-commission-it-outage-leaves-thousands-unable-to-work.html',
        'https://nltimes.nl/2026/12/04/railway-sabotage-suspects-linked-sovereign-group-planned-attack-nato-summit',
        'https://www.aljazeera.com/news/2026/12/1/why-is-estonia-closing-all-border-crossings-with-russia',
      ],
    },
    markets: {
      status: 'green',
      note: "Green, on watch over the weekend (markets closed). Feed: VIX 21.67, gold 3783, Brent 91.63, EUR/CHF 0.9223. The Friday sell-off came from AI stocks and payrolls. Bitcoin fell below $42k on Saturday (lowest since early 2024) and recovered to about $44–45k, driven by quantum fears and liquidations, not geopolitics. This week: Fed on 9 Dec (25bp hike expected), US CPI and SNB on 10 Dec.",
      sources: [
        'https://portfolio-terminal.com/markets/stock-market-close/december-4-2026',
        'https://cryptoslate.com/bitcoin-drops-below-42000-as-two-days-of-crypto-liquidations-top-7-billion/',
        'https://www.newsquawk.com/headlines/week-in-focus-december-7-11th-2026---highlights-include-fomc-us-cpi-rba-rbnz-snb-boc-and-uk-gdp',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background only). A US F-16 went down near Hormuz on 4 Dec and the pilot was rescued. US officials suspect an Iranian missile; Iran says friendly fire. The IRGC claims it seized a US drone boat (unconfirmed). The blockade has turned back 163 vessels, and Iran says the strait stays shut. Trump says renewed Israeli strikes 'would certainly make sense' once Israel forms a government. Houthi missiles at Riyadh again on 5 Dec, and a port pier was hit at Farasan; the coalition promises a 'decisive military response'. No NPT notice and no nuclear tests.",
      sources: [
        'https://www.axios.com/2026/12/05/f-16-downed-iran-hormuz-usv',
        'https://www.aljazeera.com/news/2026/12/5/us-f-16-aircraft-downed-near-hormuz-what-happened-and-how',
        'https://www.manilatimes.net/2026/12/06/world/americas-emea/saudi-led-coalition-downs-missile-bound-for-riyadh/2484287',
      ],
    },
  },
  logistics: {
    status: 'amber',
    note: "Amber, unchanged. The French tug strike was renewed on 5 Dec until Tue 8 Dec 07:00 across about 15 ports; Le Havre has 'nothing in, nothing out' and the Fos depot is under threat of renewed blockade. No talks so far. Cherbourg ferries are not affected: Irish Ferries Cherbourg–Dublin and Brittany Ferries Rosslare–Cherbourg are running. Grand Est fuel: 5% of stations had problems on 4 Dec, caused by low Rhine levels. Sunday morning: freezing fog and black ice in Franche-Comté and high fog over the Swiss Mittelland; no official weather warnings found. No A16/A36 closures. Farmer blockades are in the south only. No airport disruption and no Donegal warnings.",
    sources: [
      'https://libnanews.com/greve-des-remorqueurs-plusieurs-grands-ports-francais-restent-perturbes-jusqua-mardi/',
      'https://www.cestlagreve.fr/greve/ports-decembre-2026/',
      'https://www.prix-carburants.gouv.fr/disponibilites-carburants',
      'https://www.macommune.info/meteo-en-franche-comte-un-week-end-froid-et-sec-attendu-les-5-et-6-decembre-2026/',
    ],
  },
};

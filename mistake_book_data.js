/**
 * Mistake Book — one entry per question.
 * Rich text in wrong / correct / note:
 *   **bold**  *italic*  __underline__
 *   [red]…[/red] [forest] [navy] [amber] [teal] [coral] — coloured emphasis
 */
window.MISTAKE_BOOK = {
  pyq: {
    polity: [
      {
        exam: "EPFO 2026",
        year: 2026,
        qref: "Article 39 — Directive Principles (Part IV)",
        wrong: "TODO: what you marked, and the question wording.",
        correct: "**Article 39** directs the State to ensure:\n\n• **(a) Livelihood:** equal right for men and women to an adequate means of livelihood.\n• **(b) Material resources:** ownership and control of community material resources distributed for the common good.\n• **(c) Wealth concentration:** an economic system that avoids concentrating wealth and means of production to the common detriment.\n• **(d) Equal pay:** equal pay for equal work for men and women.\n• **(e) Workers and tender age:** protection of workers' health and strength, and keeping citizens out of jobs unsuited to their age or strength because of economic necessity.\n• **(f) Children and youth:** opportunities for healthy development in freedom and dignity, and protection from exploitation and from moral or material abandonment.",
        note: ""
      }
    ],
    history: [],
    geography: [
      {
        exam: "UPSC CSE Prelims",
        year: 2025,
        qref: "Geography — countries with most time zones",
        wrong: "Ranked by **mainland size only** (e.g. Russia #1) or ignored __overseas territories__ when counting zones.",
        correct: "**TOP 10** (official zone count **includes territories**):\n\n• [coral]France — 13[/coral] — overseas global footprint (Society, Austral, Tuamotu UTC−10; among last to welcome New Year)\n• [navy]Russia — 11[/navy] — east–west span; Kaliningrad exclave\n• [navy]United States — 11[/navy] — 4 contiguous + Alaska + Hawaii + 5 Pacific/Caribbean (Baker/Howland UTC−12, Wake UTC+12)\n• Australia — 9 — mainland UTC+8…+10; Heard/McDonald +5, Christmas +7, Norfolk +11\n• United Kingdom — 9 — Pitcairn UTC−8 → BIOT UTC+6; London UTC±0\n• Canada — 6 — Pacific to Newfoundland; many regions use DST\n• Denmark — 5 — metro UTC+1; **Greenland** (Pituffik UTC−4, etc.)\n• New Zealand — 5 — main + Cook + Chatham; Niue / Tokelau date-line split\n• Brazil — 4 — UTC−2 (atolls) to UTC−5 (Amazonas)\n• Mexico — 4 — Quintana Roo −5, bulk −6, Baja belts −7 / −8\n\n**Also 3 zones:** Chile, Indonesia, Kiribati.\n**2 zones each:** DRC, Ecuador, Micronesia, Kazakhstan, Netherlands (Kingdom), Mongolia, PNG, Portugal, South Africa, Spain.\n\n**Ladder:** [gold]13 → 11 → 9 → 6 → 5[/gold] (France → Rus/US → Aus/UK → Canada → Den/NZ).",
        note: "UTC ≈ [teal]UTC−12 to UTC+14[/teal]; zones are *political*, not neat meridians. **GMT = UTC** in practice. *China = one zone* (Beijing time) despite width — classic trap. 1884 date line mostly in Pacific."
      }
    ],
    economy: [],
    environment: [],
    science: [],
    culture: [],
    current: [],
    misc: []
  },
  mock: {
    polity: [],
    history: [],
    geography: [],
    economy: [],
    environment: [],
    science: [],
    culture: [],
    current: [],
    misc: []
  }
};

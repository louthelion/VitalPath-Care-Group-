/* VitalPath Care Group — News Center story store.
 *
 * This file is the single source of truth for the /vitalpath-news page
 * (and /medical-news, which serves the same page). The page renders
 * whatever is stored here — newest first — in two lanes:
 *   lane "florida"  -> "Florida & Community"
 *   lane "national" -> "National & World"
 *
 * HOW A DAILY EDITOR PASS UPDATES THE NEWS:
 *   1. Research the day's real health news (Florida / Central Florida
 *      for the "florida" lane; national and world health for the
 *      "national" lane). Health scope only — no other topics.
 *   2. Add one record per story to the TOP of the VITALPATH_NEWS array
 *      below, following the exact shape of the existing records.
 *      The page sorts by dateISO automatically, so position is a
 *      courtesy, not a requirement — the date fields decide the order.
 *   3. Write the full briefing in plain language in the "body" array:
 *      one string per paragraph. Never invent a story, a number, a
 *      date, or a quote — every fact must come from the named source.
 *   4. End every record with its "source" line naming the original
 *      source and its date in plain text, e.g.
 *      "Source: Florida Department of Health announcement — November 19, 2026".
 *   5. Save the file. Nothing else needs editing: news.js renders the
 *      new stories, the lane sections, and the "Latest edition" line
 *      automatically.
 *
 * HARD RULE — NO DOORS BY CONSTRUCTION: a story record has NO link or
 * URL field, and none may ever be added. Stories are read in full on
 * this page; the source is named in plain text only, never linked.
 *
 * PARKED-COMPANY RULE: VitalPath news is information and education
 * only. No offers, no service claims, no prices, no booking or
 * lead-capture language inside any story.
 *
 * Record shape:
 * {
 *   headline:   string  — the story headline
 *   dateISO:    string  — "YYYY-MM-DD", the story's date
 *   dateDisplay:string  — the same date written out, e.g. "Friday, November 20, 2026"
 *   lane:       string  — "florida" or "national"
 *   body:       [string, ...] — full briefing, one string per paragraph
 *   source:     string  — "Source: <source name> — <source date>"
 * }
 */
window.VITALPATH_NEWS = [
  {
    headline: "Orlando Health confirms its Epic return begins today, December 31, with patient census fully reconciled and payroll set for January 4",
    dateISO: "2026-12-31",
    dateDisplay: "Thursday, December 31, 2026",
    lane: "florida",
    body: [
      "Orlando Health's systemwide return to its Epic electronic health record begins today, Thursday, December 31, the health system confirmed in its December 30 update on its cyber event page — the follow-up to the plan it first announced on December 29. Go-live teams will monitor the process, and the system said it will keep communicating as the step progresses. Orlando Health took select IT systems offline on December 20 after a cyberattack, and staff across its hospitals have been working through the outage since then.",
      "The step that had to be finished first is now done. Census reconciliation — matching each hospital's list of current patients back against the record system — stands at 100 percent across the organization and is being maintained in real time, the update said, adding that it is imperative that the census at every site stays up to date in real time. A day earlier the work was still described as nearly complete, so the December 30 update closes that phase of the recovery.",
      "Payroll is the other workforce piece the update settles. Orlando Health said it remains committed to delivering payroll as scheduled on Monday, January 4, while noting that some team members may receive their funds early and that the timing of availability may vary by financial institution because of the New Year's Day bank holiday. A dedicated call center will be available for team members with paycheck questions, with the number to be shared in a future update, and paycheck stubs will be accessible once system access to Team Member Connect has been restored.",
      "Care continued at volume during the outage. The same update reported that in a single day across the system, teams completed 502 surgeries, 92 heart catheterizations, 14 electrophysiology procedures and 140 endoscopy procedures, and it repeated that all Orlando Health emergency rooms in Florida are open. The December 30 update did not state whether patient data was taken in the attack, and no such finding is claimed here. This story is health-system and workforce information only, never medical advice."
    ],
    source: "Source: Orlando Health cyber event updates page, December 30, 2026 update — December 30, 2026"
  },
  {
    headline: "New federal health law extends community health center and National Health Service Corps funding through the end of 2027",
    dateISO: "2026-12-31",
    dateDisplay: "Thursday, December 31, 2026",
    lane: "national",
    body: [
      "President Trump has signed H.R. 2290, the Health Care Extenders and Improvement Act, the House Energy and Commerce Committee announced on December 29, The Staffing Wire reported on December 30. The law reauthorizes the Community Health Center Fund, the National Health Service Corps and the Special Diabetes Programs through December 31, 2027. It also renews public health preparedness programs, including the Strategic National Stockpile.",
      "The National Health Service Corps is one of the federal government's main tools for placing and keeping clinicians in communities that struggle to recruit them, and community health centers are a major employer of primary-care staff in those same areas. For staffing, The Staffing Wire noted, the extensions give community health centers and National Health Service Corps sites another year of budget certainty for clinician hiring, including contract and temporary coverage. Because the extensions run only through the end of 2027, the same funding question returns next December.",
      "Other parts of the law reach beyond workforce funding. It requires hospitals to post standard prices for their items and services and to list shoppable services in a consumer-friendly format, bans pharmacy benefit manager spread pricing in Medicaid, adds Medicare Part B payment for some pharmacist services tied to testing and treating respiratory illness, and requires serial numbers on pill presses to curb counterfeit drugs. This story is health policy and workforce information only, never medical advice."
    ],
    source: "Source: The Staffing Wire, reporting the House Committee on Energy and Commerce announcement — December 30, 2026"
  },
  {
    headline: "New Hampshire hospital sent some women in labor an hour away after its OB/GYN group shrank from five doctors to two",
    dateISO: "2026-12-31",
    dateDisplay: "Thursday, December 31, 2026",
    lane: "national",
    body: [
      "Cheshire Medical Center in Keene, New Hampshire, has sent some women in labor to Dartmouth Hitchcock Medical Center in Lebanon, more than an hour away, about two to three times this year, The Boston Globe reported on December 30, as summarized by The Staffing Wire. Dartmouth Health, which runs both hospitals, cited physician staffing limits and capacity constraints. The latest diversion ran from December 26 to December 29.",
      "The cause is a small workforce that got smaller. Cheshire is down to two OB/GYN physicians from five after two retired and one moved away in the past six months. The system has advertised for labor and delivery physicians since at least June, and the openings remain part of a recruiting effort that has not yet rebuilt the group.",
      "Coverage in the meantime is being patched together from inside the system. Dartmouth Hitchcock physicians and an OB hospitalist group are helping cover the unit, which averages about 425 deliveries a year, and Dartmouth Hitchcock OB/GYNs will take on more clinic and surgery work at Cheshire in 2027. The episode is a plain example of how losing three doctors in a small specialty group can change where patients have to travel for care. This story is healthcare workforce information only, never medical advice."
    ],
    source: "Source: The Staffing Wire, reporting The Boston Globe — December 30, 2026"
  },
  {
    headline: "Orlando Health sets Thursday morning, December 31, to start bringing its Epic record system back across all 28 hospitals after a cyberattack",
    dateISO: "2026-12-30",
    dateDisplay: "Wednesday, December 30, 2026",
    lane: "florida",
    body: [
      "Orlando Health will start moving its whole organization back onto its Epic electronic health record on the morning of Thursday, December 31, Becker's Hospital Review reported on December 29, citing the health system's update of that day. Orlando Health is a 28-hospital system based in Orlando, Florida. It took select IT systems offline on December 20 after a cyberattack, and its staff have been working through the outage since then.",
      "The step that had to come first was census reconciliation — matching each hospital's list of current patients back against the record system. In its December 29 update, the system said that reconciliation was nearly finished across the enterprise and should reach 100 percent by midday, with access teams from IT, Epic, nursing and revenue management doing the work. The announcement came one day after Orlando Health finished census reconciliation at its first five hospitals, a step it had described as the first toward bringing Epic back online in a limited capacity.",
      "Orlando Health called the systemwide go-live schedule aggressive, and said its team members, nurses and physicians wanted that pace; go-live teams will monitor the process. The same update told leaders and timekeepers to enter all timesheet adjustments into the UKG timekeeping system by 5 p.m. Eastern on December 29 — a sign of how much of the recovery runs through the workforce systems that track who worked, and when, during the days the main systems were down.",
      "The system has linked the attack to Artex, an AI-enabled hacking tool, and said on December 26 that it believed the incident was contained. Becker's noted that in November the FBI warned that attackers were using Artex against healthcare and nine other sectors. The December 29 Becker's report did not state whether patient data was taken in the attack, and no such finding is claimed here. This story is health-system and workforce information only, never medical advice."
    ],
    source: "Source: Becker's Hospital Review, reporting Orlando Health's December 29, 2026 update — December 29, 2026"
  },
  {
    headline: "Florida flu report for December 13–19: emergency flu diagnoses held level, positive tests rose, and seniors' hospital admissions climbed fastest",
    dateISO: "2026-12-30",
    dateDisplay: "Wednesday, December 30, 2026",
    lane: "florida",
    body: [
      "Florida's newest flu report, covering December 13 to 19, is the first the Florida Department of Health has posted since the week that ended November 21, and it was the newest state data available as of Monday, December 28, The Florida Press reported. The share of emergency department visits that ended in a flu diagnosis did not change from the average of the previous three weeks — read from the state's chart, a little more than 3 percent of visits that week — while the share of flu tests coming back positive increased, and emergency visits for flu-like symptoms also increased. The main strain remained influenza A H1N1, and three new flu outbreaks were reported: two in Seminole County, in Central Florida, and one in Highlands County.",
      "Older Floridians are carrying the heaviest load. Counting hospital admissions with a flu diagnosis since the season began on October 4, per 100,000 people, the rate for adults 65 and older reached 158.3 by December 19, up from 87.8 in the November report — compared with 27.6 for people 17 and younger and 30.8 for adults 18 to 64. The report put a person 65 or older at about five times as likely to be admitted with flu as an adult under 65. Flu deaths followed the same pattern, at 4.3 per 100,000 in the oldest group, up from 2.0 in November, against 0.3 for adults 18 to 64. One child has died of a flu-related illness in Florida this season; the report listed the child as unvaccinated and as having an underlying medical condition.",
      "By region, only Florida's central east region was rising in the latest week: the northwest and north central regions and the southeast decreased, and the northeast, central west and southwest showed no change. A 'decreased' label in the state report means the latest week was at least a tenth of a percentage point below the recent average — it does not mean flu is gone from that region.",
      "The numbers come with a warning from the department itself. Its tracking system, ESSENCE-FL, had an outage, and the department says data from some hospitals and clinics may be missing or incomplete, calling the result a temporary gap in reporting, not a real decrease in respiratory illness activity. No state reports were posted for the three weeks between November 21 and December 13; the latest report drew on 404 emergency departments, and all of its figures are provisional and may be revised. For national context, the same article cited the CDC report for the week ending December 12, which estimated at least 10 million flu illnesses, 140,000 hospitalizations and 7,800 deaths across the United States so far this season. This story is general public-health information only, never medical advice."
    ],
    source: "Source: The Florida Press, reporting the Florida Department of Health flu review for December 13–19, 2026 — December 28, 2026"
  },
  {
    headline: "About 1,000 nurses at a Hartford hospital file to unionize, citing staffing levels and patient safety",
    dateISO: "2026-12-30",
    dateDisplay: "Wednesday, December 30, 2026",
    lane: "national",
    body: [
      "About 1,000 registered nurses at Saint Francis Hospital in Hartford, Connecticut, have filed a petition to unionize, with dual representation from the Massachusetts Nurses Association and National Nurses United, the Hartford Courant reported on December 29. The nurses filed for an election with the National Labor Relations Board on December 22; the board will decide the logistics and timing of the election, according to the Massachusetts Nurses Association. Hospital management did not agree to recognize the nurses' union after a recognition letter was delivered, the association said.",
      "The nurses say they have raised concerns for several years about inadequate staffing levels, a lack of equipment and patient safety, and that administrators at Trinity Health of New England, which owns the hospital, have not addressed them. Laura Veneziano, a registered nurse at the hospital, said: “We are organizing because we have a professional, ethical and moral obligation to advocate for the safety of our patients.” Nurses who spoke to the Courant said staffing has not kept pace with a growing number of patients, and that when support staff are also limited, nurses end up doing the work of nursing assistants as well as their own.",
      "Staffing-plan compliance is part of the dispute. The nurses said the hospital is not in compliance with a state law that requires hospitals to meet their staffing plans for nurse-to-patient ratios 80 percent of the time. Brittany Schaefer, a spokesperson for the Connecticut Department of Public Health, said that on July 1 the hospital attested it was not in compliance with at least 80 percent of the nursing assignments in its staffing plan, and that the hospital was issued a civil penalty of $5,000. Over the last two years, the state department has cited Saint Francis for inadequate staffing, three patient deaths, and failure to comply with state and federal regulations, and the hospital has been identified nine times for immediate jeopardy since August 2023, a federal category for noncompliance that has placed patients at risk of serious harm.",
      "A Trinity Health of New England spokesperson told the Courant that patient and colleague safety remain the system's top priority, that it respects nurses' right to decide about representation, and that it continues to focus on recruiting, onboarding and retaining experienced nurses, integrating nurses from its graduate nursing residency program, and recruiting and retaining ancillary staff. State Senator Saud Anwar, co-chair of the legislature's Public Health Committee, noted that Connecticut continues to face a shortage of nurses across the state, and said the hospital is collaborating with the University of Saint Joseph to recruit nurses. This story is healthcare workforce information only, never medical advice."
    ],
    source: "Source: Hartford Courant, reported by the Connecticut Hospital Association — December 29, 2026"
  },
  {
    headline: "Florida's record dengue year reaches 761 locally caught cases as new cases continue into winter",
    dateISO: "2026-12-29",
    dateDisplay: "Tuesday, December 29, 2026",
    lane: "florida",
    body: [
      "Florida's dengue outbreak has continued into the winter weeks, according to the latest state figures reported on December 24. The Florida Department of Health counted 761 cases of dengue caught locally inside Florida in 2026 as of December 19. That total is far above the state's previous modern record of 199 cases in 2023, and well above the 62 cases recorded in 2025. The report described this year's outbreak as the largest in the United States in decades.",
      "New cases had eased for a few weeks, then rose again. The state reported 33 locally acquired cases in the week ending December 12, and 21 new cases in the week ending December 19. Twenty of those 21 latest cases were in Hillsborough and Pinellas counties, on Florida's west coast southwest of Orlando. Hillsborough County has been the center of the outbreak, with 525 cases as of December 19, while Pinellas County had climbed to 176 cases. In total, locally acquired cases have been reported in 12 Florida counties, and the state has also recorded 618 cases in people who had traveled to a dengue-endemic area in the two weeks before their illness began.",
      "Cooler weather has not ended the risk, according to specialists quoted in the report. Eva Buckner, an associate professor and extension specialist with the UF/IFAS Florida Medical Entomology Laboratory, said by email that many mosquito species can survive cooler conditions and that mosquito eggs can remain viable until conditions become favorable again, so activity can rebound when temperatures rise. She also noted that Florida continues to have local transmission of the dengue virus in the Tampa Bay area, and that travel-associated cases can provide future opportunities for local transmission.",
      "State officials said they are continuing mosquito surveillance and control work with local partners. Florida Department of Health press secretary Isabella White urged residents to use insect repellent, avoid areas with large mosquito populations, and wear long pants and shirts when possible, especially around sunrise and sunset when mosquitoes are most active. The department also describes a general “drain and cover” approach for households — draining standing water from containers around the home and covering exposed skin — as part of its public information on mosquito-borne illness. This story is general public-health information only, never medical advice."
    ],
    source: "Source: Sarasota Herald-Tribune, reporting Florida Department of Health figures — December 24, 2026"
  },
  {
    headline: "New federal forecast: U.S. nursing shortage narrows for registered nurses by 2039, but stays deep for practical nurses and rural areas",
    dateISO: "2026-12-29",
    dateDisplay: "Tuesday, December 29, 2026",
    lane: "national",
    body: [
      "A new federal workforce forecast published in December 2026 projects that the United States will remain short of nurses for years, though the gap for registered nurses is expected to get smaller over time. The Health Resources and Services Administration (HRSA), the federal agency that models health workforce supply and demand, expects a shortage of 227,960 registered nurses in 2029 — a gap of about 7 percent. By 2039, that registered-nurse gap is projected to narrow to 97,440 full-time positions, or about 3 percent of the need.",
      "The picture is much harder for practical nurses. HRSA projects a shortage of 252,560 practical nurses in 2039, equal to about 30 percent of the need — meaning there may be only about 70 practical nurses for every 100 needed. Where a person lives also matters a great deal. For 2039, HRSA expects an 11 percent registered-nurse shortage outside large city areas, compared with only 1 percent in metro areas. State results vary widely: Georgia is expected to have only 75 percent of the registered nurses it needs, while California is projected to have the largest numerical shortfall, at about 76,000 registered nurses.",
      "The summaries of the federal data point to several reasons behind the shortage. More than 138,000 nurses left the work between 2022 and 2024, and about 40 percent of nurses say they plan to leave or retire by 2029. Nursing schools also turned away more than 92,000 qualified applications in 2025, with limited teachers, clinical placements, and funding cited as constraints. At the same time, demand for care continues to grow as the population ages — the median age of nurses in the 2024 survey was 50.",
      "There are some signs of easing in hospitals today. The newest hospital report cited in the summary puts the share of open registered-nurse jobs at 8.6 percent, down from 9.6 percent the year before, though the report counts those jobs in a new way, so part of the change may reflect the method rather than the staffing itself. The Bureau of Labor Statistics counts about 180,800 openings for registered nurses each year. HRSA notes that its figures are forecasts, not facts about the future, and that they change if graduation, leaving, or participation patterns change. This story is workforce information only, never medical advice."
    ],
    source: "Source: Nursevia, summarizing HRSA December 2026 workforce projections — December 25, 2026"
  },
  {
    headline: "Florida dengue cases reach 651 in the largest U.S. outbreak in decades; Orange County is under a mosquito-borne illness alert",
    dateISO: "2026-11-20",
    dateDisplay: "Friday, November 20, 2026",
    lane: "florida",
    body: [
      "Florida's record dengue outbreak is still growing, though more slowly than a week ago. The Florida Department of Health counted 27 new locally acquired cases in the week ending November 14, bringing the statewide total for the year to 651 — the largest dengue outbreak in the United States in decades. The week before had added 100 new cases.",
      "Most cases are on Florida's west coast: 487 in Hillsborough County and 116 in Pinellas County. Central Florida is part of the picture too, with 15 cases in Orange County and 2 in Seminole County. Orange County is one of ten counties under a mosquito-borne illness alert — the stronger of the state's two warning levels — and eleven more counties are under an advisory. One death has been confirmed in Hillsborough County.",
      "Dengue is spread by mosquito bites, not from person to person. Health officials call it “breakbone fever” because of the severe muscle and joint pain it can cause, along with sudden fever, headache and eye pain, usually starting three to fourteen days after a bite. There is no specific cure; most people recover within about a week, but about one in twenty people infected develops severe dengue, which is a medical emergency.",
      "The Department of Health's standing advice is to “drain and cover”: drain standing water from garbage cans, old tires, pool covers and any other containers where water collects around the home, and cover up outdoors — long sleeves and pants where practical, and repellent on exposed skin — especially around sunrise and sunset, when mosquitoes are most active. Recent heavy rain has left standing water across much of Florida, which is why officials expect case numbers may keep rising in the weeks ahead."
    ],
    source: "Source: Sarasota Herald-Tribune (USA TODAY Network–Florida), reporting Florida Department of Health data — November 20, 2026"
  },
  {
    headline: "Orange County health department offices close November 25–27 for Thanksgiving",
    dateISO: "2026-11-18",
    dateDisplay: "Wednesday, November 18, 2026",
    lane: "florida",
    body: [
      "The Florida Department of Health in Orange County (DOH-Orange) has announced that all of its Orange County offices will be closed in observance of the Thanksgiving holiday on Wednesday, November 25, Thursday, November 26 and Friday, November 27.",
      "Regular office hours will resume on Monday, November 30. The department reminds residents and visitors to celebrate safely over the holiday, and notes that anyone facing a medical emergency that needs immediate assistance should call 911.",
      "Families who use county health department services — clinic visits, immunization records, or program paperwork — may want to plan around the three-day closure and take care of time-sensitive business earlier that week."
    ],
    source: "Source: Florida Department of Health in Orange County announcement — November 18, 2026"
  },
  {
    headline: "FDA approves first treatments for two rare diseases: type 3 Gaucher disease and infantile-onset Niemann-Pick disease type C",
    dateISO: "2026-11-18",
    dateDisplay: "Wednesday, November 18, 2026",
    lane: "national",
    body: [
      "The U.S. Food and Drug Administration announced two first-of-their-kind approvals for rare diseases this week. On November 18, the agency approved Infilbray (venglustat), the first drug approved to treat the neurological symptoms of type 3 Gaucher disease, a rare inherited disorder.",
      "A day earlier, on November 17, the FDA approved Lembaz (adrabetadex), the first drug shown to help patients with infantile-onset Niemann-Pick disease type C live longer. Niemann-Pick disease type C is a rare inherited condition that begins in infancy.",
      "Approvals like these matter because rare diseases often have no approved treatment at all for the symptoms that most affect daily life. Families dealing with either condition should talk with their own specialists about what these approvals may mean for them."
    ],
    source: "Source: U.S. Food and Drug Administration news releases — November 17 and 18, 2026"
  },
  {
    headline: "United States loses its measles elimination status after more than a year of unbroken spread",
    dateISO: "2026-11-17",
    dateDisplay: "Tuesday, November 17, 2026",
    lane: "national",
    body: [
      "The Pan American Health Organization (PAHO) announced on November 17 that the United States has lost its measles elimination status, a standing the country had held since 2000. Reviewers concluded that a single chain of measles transmission, which began on January 20, 2025, has persisted unbroken for more than twelve months — which means measles transmission is considered re-established in the United States. The elimination status for rubella in the United States remains unchanged.",
      "The numbers behind the decision are the highest in decades. The CDC has confirmed 5,412 measles cases in the United States so far in 2026, as of November 12, most of them among unvaccinated people. Across the Americas, 58,213 confirmed measles cases and 82 deaths had been reported as of November 13. Mexico and Bolivia lost their measles elimination status in the same announcement; Canada had lost its status in 2025.",
      "PAHO's director, Dr. Jarbas Barbosa, said the current situation requires urgent attention and called on countries across the Americas to close vaccination gaps and strengthen surveillance and outbreak response. Countries that lose elimination status are expected to submit a corrective action plan, and to earn the status back the United States would have to stop continuous spread for at least twelve months."
    ],
    source: "Source: Pan American Health Organization (PAHO) announcement — November 17, 2026"
  },
  {
    headline: "Flu season is off to a very early start, with high activity in seven states",
    dateISO: "2026-11-14",
    dateDisplay: "Saturday, November 14, 2026",
    lane: "national",
    body: [
      "The U.S. flu season has started unusually early this year and is intensifying quickly. In its latest weekly update, posted Friday, November 13, the Centers for Disease Control and Prevention reported that seven states were reporting high flu activity — up from two states the week before — and that more than 3% of doctors' office visits were for flu-like illness, a sign that flu season is genuinely underway.",
      "The early surge is centered in the South and West. The states reporting high activity are California, Louisiana, Oregon, South Carolina, Tennessee, Texas and Washington, with Louisiana seeing the worst of it so far. The CDC estimates that flu has already caused at least 2.6 million illnesses, 36,000 hospitalizations and 2,100 deaths so far this season.",
      "Health officials say early-season activity is higher than what is usually seen at this point of the year, though it is not yet clear whether that will mean a worse season overall. Doctors expect spread to pick up further as people travel and gather for Thanksgiving later this month."
    ],
    source: "Source: Associated Press, reporting Centers for Disease Control and Prevention data — November 14, 2026"
  }
];

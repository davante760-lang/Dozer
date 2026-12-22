// Research checked December 1, 2026. Company marks identify research prospects, not endorsements.
export const targetGroups = [
  {
    "id": "similar",
    "title": "Like Dozer’s customers.",
    "description": "Match the work, equipment and reasons customers bought.",
    "note": "Starting point: Smith Denison, a publicly featured Dozer customer in underground utilities."
  },
  {
    "id": "ai",
    "title": "Already using AI for safety.",
    "description": "Find companies that already see value in safety cameras.",
    "note": "Their current systems may already cover the problem. Find out what still needs help."
  },
  {
    "id": "change",
    "title": "New leaders or new owners.",
    "description": "Use a recent change as a reason to ask about priorities."
  },
  {
    "id": "rates",
    "title": "Rising reported injury rates.",
    "description": "Use a change in the numbers to start a careful conversation.",
    "note": "These examples use company reports, not matched OSHA jobsite records."
  }
];

export const targetCompanies = [
  {
    "id": "preston",
    "group": "similar",
    "name": "Preston Companies",
    "region": "California",
    "logo": "assets/logos/preston.svg",
    "tag": "Underground utilities",
    "summary": "A close work-type match to Dozer’s publicly featured utility customer.",
    "facts": [
      {
        "label": "The work",
        "value": "Wet + dry utilities",
        "detail": "Preston Pipelines and Preston Electric perform underground utilities, joint trench and excavation.",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "The equipment",
        "value": "90+ excavators",
        "detail": "The company’s fleet page also lists 42+ wheel loaders. These are company-reported fleet figures.",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "A person to approach",
        "value": "Kyle Preston",
        "detail": "The official leadership page lists him as VP of Fleet Management.",
        "date": "Undated · checked Dec 1, 2026"
      }
    ],
    "why": "Smith Denison and Preston both work around underground utilities. I would ask where ground crews and moving equipment are hardest to keep in view.",
    "buyers": [
      "Safety director",
      "Kyle Preston · VP of Fleet Management",
      "Field operations leader"
    ],
    "opener": "Where do operators lose sight of crews during trenching or backfill, and would one machine be useful for a trial?",
    "nextStep": "Choose one utility crew and one machine, then agree what better visibility would look like.",
    "caveat": "Similar work is confirmed. Their buying reason, current camera coverage and budget are still questions.",
    "links": [
      {
        "label": "Read about the utility work",
        "url": "https://www.prestonco.com/companies/prestonelectric/",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "See the equipment fleet",
        "url": "https://www.prestonco.com/expertise/equipment/",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "Meet the leadership team",
        "url": "https://www.prestonco.com/about/professional-management/",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "See Dozer’s featured customer",
        "url": "https://www.dozer.ai/",
        "date": "Undated · checked Dec 1, 2026"
      }
    ]
  },
  {
    "id": "teichert",
    "group": "similar",
    "name": "Teichert Utilities",
    "region": "California",
    "logo": "assets/logos/teichert.svg",
    "tag": "Trenching + excavation",
    "summary": "A utility contractor with its own crews and equipment.",
    "facts": [
      {
        "label": "The work",
        "value": "Gas, electric + communications",
        "detail": "Its teams build joint trench and perform excavation, backfill and utility installation.",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "Project example",
        "value": "PG&E gas-main replacement",
        "detail": "The company reports a Folsom project awarded in January 2025. Confirm its current phase.",
        "date": "Awarded Jan 2025"
      },
      {
        "label": "More relevant work",
        "value": "Broadband construction",
        "detail": "Its website describes trenching and fiber-conduit installation for California’s middle-mile network.",
        "date": "Undated · checked Dec 1, 2026"
      }
    ],
    "why": "This is the same type of work I would learn from Smith Denison: utility crews working close to machines. I would start with one local operation.",
    "buyers": [
      "Utilities operations leader",
      "Safety director",
      "Equipment manager"
    ],
    "opener": "Which utility crews work closest to moving excavators, and where would another view help the operator?",
    "nextStep": "Find an active utility job, review the current controls and choose a specific problem to test.",
    "caveat": "The public projects show relevant work. They do not establish an open equipment-safety purchase.",
    "links": [
      {
        "label": "Read the company’s utility details",
        "url": "https://teichert.com/build/utilities/",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "Compare Smith Denison’s work",
        "url": "https://smithdenisonco.com/",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "See Dozer’s featured customer",
        "url": "https://www.dozer.ai/",
        "date": "Undated · checked Dec 1, 2026"
      }
    ]
  },
  {
    "id": "pacific",
    "group": "similar",
    "name": "Pacific Underground Construction",
    "region": "San Jose, California",
    "logo": "assets/logos/pacific.gif",
    "tag": "Regional utility contractor",
    "summary": "A Northern California contractor doing comparable underground work.",
    "facts": [
      {
        "label": "The work",
        "value": "Joint trench + pipelines",
        "detail": "The company lists water, sewer, storm drains, communications and joint-trench work.",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "The area",
        "value": "Northern California",
        "detail": "Its service area overlaps the Bay Area utility market served by Smith Denison.",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "Recent activity",
        "value": "2026 bid materials",
        "detail": "Pacific Grove’s bid documents list the San Jose company as a plan holder. This shows activity, not a contract award.",
        "date": "Feb 2026"
      }
    ],
    "why": "This is a regional peer to investigate for a first machine trial. The shared work type gives me a relevant opening without assuming a safety problem.",
    "buyers": [
      "Owner or operations manager",
      "Safety lead",
      "Equipment manager"
    ],
    "opener": "Could we test whether an excavator camera gives your operator a better view of people around a trench?",
    "nextStep": "Confirm an active crew, who owns the equipment and whether the operator wants better visibility.",
    "caveat": "No recent equipment-safety buying trigger is confirmed. This is the San Jose company, not another similarly named contractor.",
    "links": [
      {
        "label": "Read the company details",
        "url": "https://www.pacificunderground.com/",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "View the 2026 project bid materials",
        "url": "https://files.cityofpacificgrove.org/Document_Center/Bids%20%26%20RFPs/2026/2026-02-13%20Addendum%2003.pdf?t=202602161503200",
        "date": "Feb 2026"
      },
      {
        "label": "See Dozer’s featured customer",
        "url": "https://www.dozer.ai/",
        "date": "Undated · checked Dec 1, 2026"
      }
    ]
  },
  {
    "id": "allan-myers",
    "group": "ai",
    "name": "Allan Myers",
    "region": "Mid-Atlantic",
    "logo": "assets/logos/allan-myers.svg",
    "tag": "AI in trucks + plants",
    "summary": "The company already uses AI cameras in two parts of its operations.",
    "facts": [
      {
        "label": "Vehicle cameras",
        "value": "Netradyne AI",
        "detail": "Allan Myers says every company-owned vehicle has the Netradyne Driver system.",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "Plant cameras",
        "value": "23 asphalt plants",
        "detail": "It says all 23 plants use AI imaging to check truck positioning before loading.",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "Relevant work",
        "value": "Heavy civil + materials",
        "detail": "Its work includes construction, site development, paving, aggregates and asphalt.",
        "date": "Undated · checked Dec 1, 2026"
      }
    ],
    "why": "They already understand the value of safety cameras. I would learn whether a specific moving machine still has a visibility problem.",
    "buyers": [
      "Safety leader",
      "Equipment leader",
      "Area operations leader"
    ],
    "opener": "You’ve already invested in AI for trucks and asphalt loading. How are you handling people working close to moving equipment on your jobsites?",
    "nextStep": "Review one site’s existing cameras and identify a problem the team wants to improve.",
    "caveat": "Existing AI use is confirmed by the company. An uncovered need for Dozer is not.",
    "links": [
      {
        "label": "Read the company’s AI examples",
        "url": "https://www.allanmyers.com/about/innovation/",
        "date": "Undated · checked Dec 1, 2026"
      }
    ],
    "logoTheme": "dark"
  },
  {
    "id": "desilva-gates",
    "group": "ai",
    "name": "DeSilva Gates Construction",
    "region": "California",
    "logo": "assets/logos/desilva-gates.png",
    "tag": "AI cameras + heavy equipment",
    "summary": "A contractor using AI dash cams with a large construction-equipment fleet.",
    "facts": [
      {
        "label": "Safety cameras",
        "value": "Samsara AI Dash Cams",
        "detail": "Samsara describes camera use for driver safety, coaching and reviewing claims.",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "Equipment",
        "value": "350+ construction assets",
        "detail": "The customer story lists this fleet size and describes excavation, earthwork and demolition.",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "Dated confirmation",
        "value": "Named Samsara customer",
        "detail": "A Samsara construction announcement also names DeSilva Gates.",
        "date": "Apr 3, 2025"
      }
    ],
    "why": "The fleet and work fit an equipment-safety conversation. I would ask what currently warns operators when people move near an excavator or loader.",
    "buyers": [
      "Safety leader",
      "Equipment superintendent",
      "Project operations leader"
    ],
    "opener": "You’re already using AI cameras for drivers. What warns an excavator or loader operator when someone gets too close on a busy job?",
    "nextStep": "Ask safety and equipment leaders to choose one unresolved machine-visibility problem.",
    "caveat": "The fleet count and results come from a vendor customer story. Current coverage and buying interest need confirmation.",
    "links": [
      {
        "label": "Read the customer story",
        "url": "https://www.samsara.com/customers/desilva-gates-construction",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "Read the dated customer announcement",
        "url": "https://www.samsara.com/company/news/press-releases/thousands-of-construction-companies-standardize-on-samsara-to-operate-smarter-with-AI",
        "date": "Apr 3, 2025"
      }
    ]
  },
  {
    "id": "rasmussen",
    "group": "ai",
    "name": "Rasmussen Group",
    "region": "Midwest",
    "logo": "assets/logos/rasmussen.svg",
    "tag": "AI in fleets + sites",
    "summary": "The group already uses both vehicle and site cameras.",
    "facts": [
      {
        "label": "Vehicle cameras",
        "value": "Samsara AI Dash Cams",
        "detail": "Samsara documents camera deployment across its construction and heavy-equipment businesses.",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "Site cameras",
        "value": "Samsara Site Visibility",
        "detail": "The existing site-camera program is part of the coverage I would review first.",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "Relevant work",
        "value": "Concrete, asphalt + gravel",
        "detail": "The customer story describes heavy haul, dump trucks and construction-materials operations.",
        "date": "Undated · checked Dec 1, 2026"
      }
    ],
    "why": "I would start with one operating company, then look for a machine or work area where the team still wants better visibility.",
    "buyers": [
      "Operating-company safety leader",
      "Equipment manager",
      "Group operations leader"
    ],
    "opener": "You’ve invested in AI cameras for drivers and sites. Where are people still hard to see around loaders or other equipment?",
    "nextStep": "Choose one operating company and compare its current camera coverage with a specific field problem.",
    "caveat": "They already have site cameras. Do not assume that buying AI elsewhere leaves a gap for Dozer.",
    "links": [
      {
        "label": "Read the customer story",
        "url": "https://www.samsara.com/customers/rasmussen-group",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "Read the dated customer announcement",
        "url": "https://www.samsara.com/company/news/press-releases/thousands-of-construction-companies-standardize-on-samsara-to-operate-smarter-with-AI",
        "date": "Apr 3, 2025"
      }
    ],
    "logoTheme": "dark"
  },
  {
    "id": "rumpke",
    "group": "ai",
    "name": "Rumpke Waste & Recycling",
    "region": "United States",
    "logo": "assets/logos/rumpke.png",
    "tag": "AI safety in hauling trucks",
    "summary": "Its hauling-truck program gives us a reason to ask about disposal-site equipment.",
    "facts": [
      {
        "label": "Confirmed adoption",
        "value": "Netradyne Driver·i",
        "detail": "A dated customer presentation describes AI-powered driver coaching and scoring.",
        "date": "Jun 16, 2026"
      },
      {
        "label": "Historical rollout",
        "value": "2,500 hauling vehicles",
        "detail": "Rumpke’s 2025 report says these vehicles received Netradyne during 2024. This is not a current fleet count.",
        "date": "2024 rollout · 2025 report"
      },
      {
        "label": "Where I would look",
        "value": "A landfill or transfer site",
        "detail": "Ask operations whether a loader or compactor has a visibility problem worth testing.",
        "date": "Undated · checked Dec 1, 2026"
      }
    ],
    "why": "Rumpke already sees value in AI safety for hauling. I would qualify a separate, specific need around equipment at one disposal facility.",
    "buyers": [
      "Safety leader",
      "Disposal operations leader",
      "Landfill or transfer-station manager"
    ],
    "opener": "You’ve invested in AI safety for hauling trucks. What protection do operators have when people work near loaders or compactors at disposal sites?",
    "nextStep": "Confirm the facility, machine, operator need and person who can approve a trial.",
    "caveat": "Truck-camera adoption does not prove a gap at disposal sites. Confirm the exact machine and operating conditions.",
    "links": [
      {
        "label": "Watch the customer presentation",
        "url": "https://www.netradyne.com/customer-connect/rumpke-waste-recycling",
        "date": "Jun 16, 2026"
      },
      {
        "label": "Read Rumpke’s rollout details",
        "url": "https://www.rumpke.com/media/0c1jtmiv/rumpke-sustainability-report-2025.pdf#page=24",
        "date": "2025 report · printed page 22"
      }
    ]
  },
  {
    "id": "granite",
    "group": "change",
    "name": "Granite Construction",
    "region": "Utah + Tennessee",
    "logo": "assets/logos/granite.svg",
    "tag": "Acquisitions closed Nov 13",
    "summary": "Newly acquired operations create a timely reason to discuss equipment safety.",
    "facts": [
      {
        "label": "The change",
        "value": "Two acquisitions completed",
        "detail": "Granite acquired Construction Materials Company in Utah and Ford Construction businesses in Tennessee.",
        "date": "Closed Nov 13, 2026 · announced Nov 16"
      },
      {
        "label": "Utah operations",
        "value": "3 aggregate facilities",
        "detail": "CMC also adds five ready-mix concrete plants.",
        "date": "Nov 16, 2026 announcement"
      },
      {
        "label": "Tennessee operations",
        "value": "Construction + materials",
        "detail": "Ford adds paving, bridge and marine construction, asphalt plants and sand-and-gravel sites.",
        "date": "Nov 16, 2026 announcement"
      }
    ],
    "why": "I would ask whether the new locations are reviewing equipment-safety practices as they join Granite, then start with one regional operation.",
    "buyers": [
      "Regional safety leader",
      "Regional operations leader",
      "Equipment manager"
    ],
    "opener": "With CMC and Ford joining Granite, are you reviewing how crews stay safe around moving equipment across the new sites?",
    "nextStep": "Find the regional owner of that review and ask whether one site and one machine would be useful for a trial.",
    "caveat": "The acquisitions are confirmed. They do not establish a safety problem, integration deadline or available budget.",
    "links": [
      {
        "label": "Read the acquisition announcement",
        "url": "https://www.graniteconstruction.com/newsroom/granite-completes-acquisitions-construction-materials-company-and-ford-construction",
        "date": "Nov 16, 2026"
      }
    ]
  },
  {
    "id": "us-aggregates",
    "group": "change",
    "name": "US Aggregates",
    "region": "Indiana",
    "logo": "assets/logos/us-aggregates.svg",
    "tag": "Seven locations added",
    "summary": "Recently acquired quarries and plants are a reason to ask about consistent practices.",
    "facts": [
      {
        "label": "The change",
        "value": "New Point Stone + Harrison",
        "detail": "US Aggregates announced it had acquired New Point Stone and Harrison Sand and Gravel.",
        "date": "Announced Sep 4, 2026"
      },
      {
        "label": "Added locations",
        "value": "5 quarries + 2 plants",
        "detail": "The announcement describes five limestone quarries and two sand-and-gravel plants in southeast Indiana.",
        "date": "Sep 4, 2026 announcement"
      },
      {
        "label": "Where I would start",
        "value": "One acquired operation",
        "detail": "Ask the regional safety and operations teams about people working near moving equipment.",
        "date": "Undated · checked Dec 1, 2026"
      }
    ],
    "why": "Bringing locations together may prompt a review of how operators and ground crews work safely. I would ask what the teams want to standardize.",
    "buyers": [
      "US Aggregates safety leader",
      "Operations leader for the acquired sites",
      "Quarry or plant manager"
    ],
    "opener": "As the new quarries join US Aggregates, are you bringing their equipment-safety practices onto one standard?",
    "nextStep": "Choose a loading area with the local manager and learn whether current visibility meets the team’s needs.",
    "caveat": "September 4 is the announcement date; the exact closing day was not stated. No purchase plan is confirmed.",
    "links": [
      {
        "label": "Read the acquisition announcement",
        "url": "https://heritagebuilds.com/news/continued-investment-in-growth-enables-us-aggregates-acquisition-of-new-point-stone-and-harrison-sand-and-gravel/",
        "date": "Sep 4, 2026"
      }
    ]
  },
  {
    "id": "shimmick",
    "group": "change",
    "name": "Shimmick",
    "region": "United States · Idaho project example",
    "logo": "assets/logos/shimmick.png",
    "tag": "New COO in April",
    "summary": "New operations leadership and active earthwork provide a relevant opening.",
    "facts": [
      {
        "label": "The leadership change",
        "value": "Sarah Tacker became COO",
        "detail": "She was appointed to improve execution, processes and consistent performance.",
        "date": "Effective Apr 28, 2026"
      },
      {
        "label": "Relevant field work",
        "value": "Husky 1 haul road",
        "detail": "A company update describes self-performed earthwork, drainage and haul-road construction in Soda Springs, Idaho.",
        "date": "Project update Sep 2, 2026"
      },
      {
        "label": "Project timing",
        "value": "Work began in April",
        "detail": "The September update described ongoing work. Confirm the current phase before choosing a trial.",
        "date": "Apr–Sep 2026"
      }
    ],
    "why": "I would connect equipment visibility to the stated focus on better field execution and qualify one active earthwork job.",
    "buyers": [
      "Project or division safety leader",
      "Equipment manager",
      "Operations leader"
    ],
    "opener": "With operations focused on consistent execution, where would better visibility around moving equipment help your field teams?",
    "nextStep": "Find one active job and the project leader who can define a useful machine trial.",
    "caveat": "The leadership change is confirmed. A Dozer initiative is not; the current project phase also needs checking.",
    "links": [
      {
        "label": "Read the leadership announcement",
        "url": "https://investors.shimmick.com/news-releases/news-release-details/shimmick-corporation-appoints-sarah-tacker-executive-vice",
        "date": "Apr 28, 2026"
      },
      {
        "label": "Read about the earthwork project",
        "url": "https://www.shimmick.com/shimmick-advances-construction-on-husky-1-haul-road-phase-ii-project/",
        "date": "Sep 2, 2026"
      }
    ]
  },
  {
    "id": "primoris",
    "group": "rates",
    "name": "Primoris Services",
    "region": "United States",
    "logo": "assets/logos/primoris.png",
    "tag": "Reported rate rose in 2025",
    "summary": "A small annual increase is a reason to ask what the safety team is working to improve.",
    "facts": [
      {
        "label": "Reported change",
        "value": "0.50 to 0.53",
        "detail": "Recordable incident rate for 2024 and 2025. Both figures appear on page 23 of the same presentation.",
        "date": "2024 → 2025 · published Jun 2026"
      },
      {
        "label": "What it measures",
        "value": "Company-wide rate",
        "detail": "The measure accounts for hours worked. It is not an incident count or a rate for a specific jobsite.",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "Relevant work",
        "value": "Heavy civil + utilities",
        "detail": "The presentation describes site preparation, pipeline and industrial construction.",
        "date": "Jun 2026 presentation"
      }
    ],
    "why": "I would ask what is behind the change and whether equipment visibility is among the team’s priorities. The numbers alone do not answer that.",
    "buyers": [
      "Business-unit safety leader",
      "Heavy-civil or pipeline operations leader",
      "Equipment leader"
    ],
    "opener": "Which equipment-and-people interactions are you most focused on improving this year, and would a small camera trial help?",
    "nextStep": "First learn whether moving equipment is part of the problem; only then discuss a trial.",
    "caveat": "Company-reported figures, not matched OSHA location records. The rate remains below its cited industry benchmark; no machinery cause is established.",
    "links": [
      {
        "label": "Read the safety figures · page 23",
        "url": "https://ir.prim.com/~/media/Files/P/Primoris-IR-v2/presentations/2026/2q2026-investor-deck-primoris-services-corporation.pdf#page=23",
        "date": "Jun 2026"
      },
      {
        "label": "Read about the construction work · page 15",
        "url": "https://ir.prim.com/~/media/Files/P/Primoris-IR-v2/presentations/2026/2q2026-investor-deck-primoris-services-corporation.pdf#page=15",
        "date": "Jun 2026"
      }
    ],
    "rate": {
      "earlierYear": 2024,
      "laterYear": 2025,
      "earlier": 0.5,
      "later": 0.53,
      "metric": "Recordable incident rate",
      "scope": "Company-wide; company-reported"
    }
  },
  {
    "id": "myr",
    "group": "rates",
    "name": "MYR Group",
    "region": "United States + Canada",
    "logo": "assets/logos/myr.svg",
    "tag": "Reported rate rose in 2025",
    "summary": "Its annual reports show a higher company-wide recordable incident rate.",
    "facts": [
      {
        "label": "Reported change",
        "value": "0.78 to 0.92",
        "detail": "The values appear in the 2024 and 2025 Corporate Responsibility Reports, on pages 8 and 25.",
        "date": "2024 → 2025 · reports published 2025 and 2026"
      },
      {
        "label": "What it measures",
        "value": "Combined company rate",
        "detail": "It combines transmission/distribution and commercial/industrial work, adjusted for employee hours.",
        "date": "Undated · checked Dec 1, 2026"
      },
      {
        "label": "Relevant work",
        "value": "Electrical infrastructure",
        "detail": "The company describes specialized equipment for transmission construction and foundations.",
        "date": "Undated · checked Dec 1, 2026"
      }
    ],
    "why": "I would speak with safety and transmission or substation operations leaders to find out which field problems they want to improve.",
    "buyers": [
      "Corporate safety leader",
      "Transmission or substation operations leader",
      "Operating-company equipment leader"
    ],
    "opener": "Where would better visibility around equipment help your transmission or substation crews most?",
    "nextStep": "Confirm a relevant equipment issue at one operating company before proposing a trial.",
    "caveat": "Company reports, not matched OSHA locations. The rate remains below its cited benchmark and cannot be assigned to one subsidiary or machinery-related cause.",
    "links": [
      {
        "label": "Read the 2024 safety figures · page 8",
        "url": "https://myrgroup.com/wp-content/uploads/2025/04/MYRG-2024-Corporate-Responsibility-Report.pdf#page=8",
        "date": "2024 report · published 2025"
      },
      {
        "label": "Read the 2025 safety figures · page 8",
        "url": "https://myrgroup.com/wp-content/uploads/2026/04/MYR-Corporate-Responsibility-Report_2025.pdf#page=8",
        "date": "2025 report · published 2026"
      },
      {
        "label": "Read about the equipment and work",
        "url": "https://myrgroup.com/capabilities/transmission-construction/",
        "date": "Undated · checked Dec 1, 2026"
      }
    ],
    "rate": {
      "earlierYear": 2024,
      "laterYear": 2025,
      "earlier": 0.78,
      "later": 0.92,
      "metric": "Recordable incident rate",
      "scope": "Company-wide; company-reported"
    }
  }
];

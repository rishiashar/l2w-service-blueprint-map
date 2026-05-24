const stages = [
  {
    title: "Preparation",
    icon: "ph:clipboard-text-bold",
    fallbackIcon: "icon-prep",
    phase: "Onboarding & Set-up",
    color: "#1f8b84",
    summary:
      "A new link worker or SALC staff member gets oriented to L2W, receives hub access, and understands the role before touching live service delivery.",
    handoff:
      "OACAO initiates program enrollment, SALC provides local context, and the Hub turns scattered starter materials into one clear entry point.",
    tools:
      "Welcome email, Hub login, Getting Started playbook, role overview, local centre orientation, continuity checklist.",
    roles: {
      linkWorker: "Reviews the L2W role, logs into the Hub, and learns where core resources live.",
      salc: "Provides local orientation, centre context, staffing expectations, and day-to-day support.",
      oacao: "Initiates onboarding and shares approved program guidance.",
      hub: "Presents a start-here path organised around link worker tasks.",
      manager: "Maintains onboarding content, tags, starter resources, and archived updates.",
      champion: "Available for practical onboarding questions from newer centres or staff.",
    },
    story: [
      "A new worker opens the welcome email and follows the Hub login.",
      "The starter path explains what L2W is and how referrals work.",
      "Local orientation and approved guidance line up before service delivery begins.",
    ],
  },
  {
    title: "Training",
    icon: "ph:chalkboard-teacher-bold",
    fallbackIcon: "icon-training",
    phase: "Onboarding & Set-up",
    color: "#7b8f45",
    summary:
      "Training turns the service from a set of documents into practical confidence: workshops, recordings, task guides, and future AI practice scenarios.",
    handoff:
      "OACAO handles structured learning while SALC reinforces training through shadowing and local operational practice.",
    tools:
      "Training modules, workshop recordings, AI practice scenarios, FAQs, onboarding videos, discussion prompts.",
    roles: {
      linkWorker: "Completes modules, reviews recordings, practises scenarios, and saves useful references.",
      salc: "Allocates time for learning and creates shadowing opportunities.",
      oacao: "Runs onboarding sessions, workshops, check-ins, and program updates.",
      hub: "Organises training by task rather than by file type.",
      manager: "Uploads recordings, cleans up resource titles, and keeps training content current.",
      champion: "Shares lived examples of how centres actually apply the guidance.",
    },
    story: [
      "The worker practises explaining social prescribing before making real calls.",
      "A recording answers a question that would otherwise live in someone’s inbox.",
      "Workshop insights become reusable guidance for the next cohort.",
    ],
  },
  {
    title: "Outreach / Promotion",
    icon: "ph:megaphone-bold",
    fallbackIcon: "icon-outreach",
    phase: "Onboarding & Set-up",
    color: "#c8753f",
    summary:
      "The link worker and SALC build relationships with healthcare providers and community partners so referrals have a stronger local pathway.",
    handoff:
      "SALC brings local program knowledge; OACAO and the Hub provide consistent outreach language, templates, and examples.",
    tools:
      "Healthcare provider outreach guides, community organisation outreach, flyers, sample emails, shared practice examples.",
    roles: {
      linkWorker: "Identifies referral partners, adapts outreach materials, and follows up with potential partners.",
      salc: "Provides local program details, flyers, schedules, and relationship context.",
      oacao: "Supports program positioning and approved messaging where needed.",
      hub: "Stores outreach templates, partner scripts, and examples from other SALCs.",
      manager: "Updates outreach materials when program messaging changes.",
      champion: "Can share how other centres opened doors with referral partners.",
    },
    story: [
      "The worker chooses outreach material for a local clinic.",
      "A peer example shows how another SALC explained the program clearly.",
      "The local centre adapts the message without losing L2W consistency.",
    ],
  },
  {
    title: "Receive Referral",
    icon: "ph:git-fork-bold",
    fallbackIcon: "icon-referral",
    phase: "Service Delivery",
    color: "#4aa3c5",
    summary:
      "A referral arrives, often with incomplete context, so the worker must interpret, log, clarify, and prepare for first contact.",
    handoff:
      "Referral information moves from healthcare or community partners into the SALC workflow; the Hub supports consistent processing.",
    tools:
      "Referral processing guide, intake fields, logging template, FAQ, guidance for unclear referral details.",
    roles: {
      linkWorker: "Receives the referral, logs details, assigns identifiers, and notes missing context.",
      salc: "Maintains referral channels and supports intake administration.",
      oacao: "Mostly supports this stage through approved Hub content rather than direct contact.",
      hub: "Provides step-by-step referral processing guidance and troubleshooting.",
      manager: "Keeps referral guidance aligned with current reporting and intake requirements.",
      champion: "Can offer peer advice when a referral process varies by centre.",
    },
    story: [
      "A referral arrives with basic information but limited context.",
      "The worker checks the Hub for what must be logged now.",
      "Ambiguity is handled consistently before the first participant call.",
    ],
  },
  {
    title: "Intake & Invite",
    icon: "ph:phone-call-bold",
    fallbackIcon: "icon-invite",
    phase: "Service Delivery",
    color: "#73518e",
    summary:
      "The worker makes first contact, explains social prescribing, builds trust, understands interests, and invites the older adult to visit.",
    handoff:
      "The service shifts from admin processing into a relational moment where the worker’s confidence and scripts matter.",
    tools:
      "First-contact scripts, intake process, consent forms, anxiety-support tips, AI call practice, discussion examples.",
    roles: {
      linkWorker: "Calls the older adult, explains the program, asks about interests, and invites a first visit.",
      salc: "Provides program information, schedules, and local supports that make the invitation concrete.",
      oacao: "Indirectly supports consistency through approved guidance.",
      hub: "Hosts intake scripts, forms, examples, and conversation strategies.",
      manager: "Turns common first-contact questions into searchable guidance.",
      champion: "Shares practical language for hesitant or anxious participants.",
    },
    story: [
      "The worker prepares for a call with someone who may feel unsure.",
      "A script helps explain L2W without sounding bureaucratic.",
      "Peer advice supports a warmer invitation into the centre.",
    ],
  },
  {
    title: "1st Visit",
    icon: "ph:house-line-bold",
    fallbackIcon: "icon-visit",
    phase: "Service Delivery",
    color: "#1f8b84",
    summary:
      "The first visit is emotional and relational: welcome, tour, schedule review, forms, introductions, and early confidence-building.",
    handoff:
      "SALC’s physical and social environment becomes the service interface while the Hub supports preparation and consistency.",
    tools:
      "First-visit guide, peer support tips, schedule explanation, consent forms, intake notes, anxious-participant resources.",
    roles: {
      linkWorker: "Welcomes the older adult, gives a tour, reviews programs, completes forms, and introduces people.",
      salc: "Creates the welcoming environment and provides programs, staff, rooms, and peer connection.",
      oacao: "Indirectly supports through service standards and approved materials.",
      hub: "Provides before/during visit guidance and first-visit examples.",
      manager: "Maintains first-visit resources as patterns emerge from centres.",
      champion: "Shares strategies for first visits with anxious or uncertain participants.",
    },
    story: [
      "The worker checks the Hub before a first visit with an anxious older adult.",
      "The participant receives a personal tour instead of just paperwork.",
      "A local practice example helps the visit feel more human and less procedural.",
    ],
  },
  {
    title: "Ongoing Participation",
    icon: "ph:users-three-bold",
    fallbackIcon: "icon-participation",
    phase: "Service Delivery",
    color: "#7b8f45",
    summary:
      "The older adult participates over time while staff monitor attendance, notice disengagement, and respond before someone falls through the cracks.",
    handoff:
      "Local observation, attendance tracking, and peer knowledge become service intelligence when captured and shared.",
    tools:
      "Attendance tracking guidance, ActiveNet/My Senior Centre notes, disengagement strategies, shared examples, community forum.",
    roles: {
      linkWorker: "Tracks participation, notices changes, documents patterns, and follows up on disengagement.",
      salc: "Runs programs and helps notice when someone stops attending.",
      oacao: "Supports through Hub guidance and broader program learning.",
      hub: "Collects guidance on participation tracking and re-engagement strategies.",
      manager: "Updates content when recurring participation patterns or tracking issues appear.",
      champion: "Shares what has worked at centres with different volumes and tools.",
    },
    story: [
      "Attendance records show a participant has stopped coming.",
      "The worker checks re-engagement examples before calling.",
      "Local observation becomes shared knowledge instead of staying informal.",
    ],
  },
  {
    title: "Follow Up",
    icon: "ph:chat-circle-dots-bold",
    fallbackIcon: "icon-follow",
    phase: "Service Delivery",
    color: "#b66f71",
    summary:
      "Follow-ups at informal and formal intervals connect participant experience, consent review, survey completion, and ongoing support.",
    handoff:
      "The worker connects participant needs back into records, templates, and future service decisions.",
    tools:
      "3-month check-in guidance, 6/12-month follow-up forms, consent review, discontinue guidance, Client Stories template.",
    roles: {
      linkWorker: "Conducts check-ins, updates notes, supports barriers, reviews consent, and records survey progress.",
      salc: "Provides context, admin support, and program options for continued engagement.",
      oacao: "Supports follow-up expectations through approved materials.",
      hub: "Provides scripts, forms, templates, and examples for follow-up situations.",
      manager: "Maintains follow-up resources and updates templates when fields change.",
      champion: "Offers practical peer examples for participants who disengage or transition to membership.",
    },
    story: [
      "The worker prepares for a 6-month follow-up.",
      "The Hub clarifies which sections of the form matter now.",
      "A story template helps connect evidence with human impact.",
    ],
  },
  {
    title: "Report & Funding",
    icon: "ph:chart-bar-bold",
    fallbackIcon: "icon-report",
    phase: "Service Delivery",
    color: "#73518e",
    summary:
      "Reporting turns everyday service activity into evidence for OACAO, funders, public communication, sustainability, and advocacy.",
    handoff:
      "Frontline data becomes funder evidence; OACAO provides deadlines and requirements while the Hub clarifies what to submit.",
    tools:
      "Common Tracking Tool, financial reporting, SurveyMonkey links, reporting overview, per-field guidance, examples, FAQs.",
    roles: {
      linkWorker: "Compiles data, checks templates, identifies trends, and completes required reporting tools.",
      salc: "Provides financial, admin, and program information needed for reporting.",
      oacao: "Communicates deadlines, reporting changes, submission tools, and evaluation requirements.",
      hub: "Centralises templates, field explainers, short videos, FAQs, and related discussion threads.",
      manager: "Updates the Hub quickly when reporting fields or guidance change.",
      champion: "Shares practical tracking habits that make reporting less painful later.",
    },
    story: [
      "Yamilly notices new 12-month reporting fields.",
      "The Reporting page explains the new fields with a current template and short video.",
      "A peer comment shows what another SALC started tracking earlier in the year.",
    ],
  },
  {
    title: "Transition Out",
    icon: "ph:archive-tray-bold",
    fallbackIcon: "icon-exit",
    phase: "Sustainability",
    color: "#a35d48",
    summary:
      "When a worker leaves or responsibilities shift, local knowledge, saved resources, and useful notes are preserved for continuity.",
    handoff:
      "Knowledge that used to live in one person’s head becomes searchable, archived, and available to the next worker.",
    tools:
      "Continuity checklist, saved resources, archived knowledge, handoff notes, transition guidance, updated local examples.",
    roles: {
      linkWorker: "Marks useful resources, documents local practices, and prepares handoff notes.",
      salc: "Supports role transition and ensures the next worker receives local context.",
      oacao: "Supports continuity expectations and onboarding for new staff where needed.",
      hub: "Stores archived knowledge, saved resources, and transition support.",
      manager: "Organises, tags, and maintains archived material so the Hub stays usable.",
      champion: "Helps new staff inherit practical knowledge from experienced centres.",
    },
    story: [
      "A worker prepares to transition out of the role.",
      "Important local workarounds and saved resources are captured before they disappear.",
      "The next worker starts from a maintained knowledge trail, not a blank slate.",
    ],
  },
];

const roleMeta = {
  linkWorker: { label: "Link Worker", icon: "ph:person-simple-walk-bold", fallbackIcon: "icon-worker", color: "#2c7b7b" },
  salc: { label: "SALC", icon: "ph:buildings-bold", fallbackIcon: "icon-salc", color: "#76568a" },
  oacao: { label: "OACAO", icon: "ph:seal-check-bold", fallbackIcon: "icon-oacao", color: "#c9783c" },
  hub: { label: "Knowledge Hub", icon: "ph:books-bold", fallbackIcon: "icon-hub", color: "#f0b84f" },
  manager: { label: "Knowledge Manager", icon: "ph:folders-bold", fallbackIcon: "icon-manager", color: "#ad6a6d" },
  champion: { label: "Champion Support", icon: "ph:handshake-bold", fallbackIcon: "icon-champion", color: "#4aa3c5" },
};

const activityDetails = {
  "linkWorker:0:Start role": {
    bullets: [
      "Hired or assigned to the social prescribing role.",
      "Reviews role and onboarding materials.",
      "Receives access to the Knowledge Hub.",
      "Logs in and orients to the platform using the welcome tutorial.",
    ],
    purpose: "This is the first operational handoff. The worker should leave knowing what the role is, where approved guidance lives, and how to start without hunting through scattered files.",
  },
  "linkWorker:1:Build confidence": {
    bullets: [
      "Attends OACAO onboarding training sessions.",
      "Completes self-paced training on the Knowledge Hub.",
      "Practices using AI scenarios and quizzes.",
      "Engages with the community and bookmarks key resources.",
    ],
    purpose: "Training converts documents into usable practice before the worker handles live referrals or first-visit moments.",
  },
  "linkWorker:2:Build referral base": {
    bullets: [
      "Identifies local healthcare and community referral partners.",
      "Uses outreach templates and materials to prepare and share information.",
      "Conducts outreach activities.",
      "Follows up with potential referral partners.",
    ],
    purpose: "This makes referral generation intentional instead of dependent on ad hoc local relationships.",
  },
  "linkWorker:3:Log referral": {
    bullets: [
      "Receives first referral from a healthcare provider.",
      "Reads guidance and logs the referral.",
      "Assigns a client code and records details using the spreadsheet template.",
      "Confirms the referral with the referring provider.",
    ],
    purpose: "The goal is to turn an incoming referral into a clean, traceable service record before first contact.",
  },
  "linkWorker:4:Make first contact": {
    bullets: [
      "Contacts the referred older adult within 3 days.",
      "Uses Hub guidance to introduce the social prescribing program.",
      "Asks about interests, readiness, and barriers.",
      "Calls and invites the participant to the centre.",
    ],
    purpose: "This is the first relational service moment. The worker needs language that is clear, warm, and consistent.",
  },
  "linkWorker:5:Welcome participant": {
    bullets: [
      "Welcomes the participant and uses guidance to provide orientation and introductions.",
      "Completes registration template with the participant.",
      "Updates the tracking spreadsheet.",
      "Connects the participant to programs, people, and the physical space.",
    ],
    purpose: "The first visit should feel like a welcome into community, not only an intake process.",
  },
  "linkWorker:6:Monitor engagement": {
    bullets: [
      "Monitors participant attendance and engagement.",
      "Records and updates the tracking spreadsheet.",
      "Reviews participation data.",
      "Notices disengagement early enough to respond.",
    ],
    purpose: "Participation tracking helps staff see when someone is drifting away before the connection is lost.",
  },
  "linkWorker:7:Check in": {
    bullets: [
      "Checks in with participants at 3 months to assess engagement using the template.",
      "Addresses barriers to participation.",
      "Schedules follow-ups and surveys at 6 and 12 months.",
      "Updates the tracking spreadsheet.",
    ],
    purpose: "Follow-up keeps participant support, consent, outcomes, and service evidence connected.",
  },
  "linkWorker:8:Complete reports": {
    bullets: [
      "Compiles data for reporting and evaluation using the template.",
      "Reviews program data including referrals, participation, outcomes, and trends.",
      "Completes required reporting tools such as the Common Tracking Tool.",
    ],
    purpose: "Reporting translates frontline activity into usable evidence for program learning, funders, and sustainability.",
  },
  "linkWorker:9:Prepare handoff": {
    bullets: [
      "Marks useful resources for the next worker.",
      "Documents local practices and recurring workarounds.",
      "Saves handoff notes in a place the next person can find.",
      "Confirms which Hub resources are most relevant to local delivery.",
    ],
    purpose: "Continuity work keeps local knowledge from disappearing when staff roles change.",
  },
  "linkWorker:2:Maintain network": {
    bullets: [
      "Maintains and strengthens referral relationships.",
      "Conducts outreach to expand the referral network.",
      "Follows up with inactive or potential partners.",
      "Uses templates to track outreach activity and referral outcomes.",
    ],
  },
  "linkWorker:3:Refine intake": {
    bullets: [
      "Receives referral from a healthcare provider.",
      "Logs referral and records details using the spreadsheet template.",
      "Confirms referral with the referring provider.",
      "Uses previous experience to clarify missing information quickly.",
    ],
  },
  "linkWorker:4:Adapt invite": {
    bullets: [
      "Contacts the referred older adult within 3 days.",
      "Introduces the social prescribing program.",
      "Draws on shared practices to refine the intake and invite approach.",
      "Calls and invites the participant to the centre.",
    ],
  },
  "linkWorker:5:Support first visit": {
    bullets: [
      "Welcomes the participant and facilitates introductions.",
      "Completes registration template with the participant.",
      "Updates the tracking spreadsheet.",
      "Uses local comfort strategies for the first visit.",
    ],
  },
  "linkWorker:6:Identify patterns": {
    bullets: [
      "Monitors participant attendance and engagement.",
      "Records and updates participant tracking.",
      "Identifies changes in participation patterns.",
      "Contributes insights to the community forum.",
    ],
  },
  "linkWorker:7:Ongoing check-ins": {
    bullets: [
      "Conducts ongoing check-ins based on participant needs and engagement.",
      "Documents check-in outcomes.",
      "Addresses barriers to participation.",
      "Schedules formal follow-ups and surveys.",
    ],
  },
  "linkWorker:8:Reporting trends": {
    bullets: [
      "Compiles reporting and evaluation data.",
      "Reviews referrals, participation, outcomes, and trends.",
      "Identifies patterns that may require program or Hub updates.",
    ],
  },
  "linkWorker:9:Transfer knowledge": {
    bullets: [
      "Documents local practices and handoff notes.",
      "Flags useful resources and templates.",
      "Supports continuity for the next worker.",
    ],
  },
  "salc:0:Local orientation": {
    bullets: [
      "Hires or assigns the link worker role.",
      "Provides local orientation.",
      "Explains team, centre, and local context.",
    ],
  },
  "salc:1:Training time": {
    bullets: [
      "Allocates time and support for training.",
      "Provides local guidance and shadowing opportunities.",
      "Supports learning through day-to-day operations.",
    ],
  },
  "salc:2:Local materials": {
    bullets: [
      "Provides the link worker with local centre information and outreach materials.",
      "Shares programs, flyers, schedules, and service details.",
      "Supports preparation of healthcare provider and community partner outreach packages.",
      "Reinforces local relationships and community presence.",
    ],
  },
  "salc:3:Referral channel": {
    bullets: [
      "Receives referrals from healthcare providers through established channels.",
      "Supports intake and initial processing of referrals.",
      "Helps route referral information into the local workflow.",
    ],
  },
  "salc:4:Program context": {
    bullets: [
      "Provides program information and materials such as schedules and flyers.",
      "Supports a welcoming environment for new participants.",
      "Coordinates access to supports such as transportation subsidies.",
    ],
  },
  "salc:5:Welcome support": {
    bullets: [
      "Provides a welcoming environment and supports participant orientation.",
      "Offers facility tours and program information.",
      "Assists with registration and activity enrolment.",
    ],
  },
  "salc:6:Program delivery": {
    bullets: [
      "Delivers ongoing programs and activities.",
      "Supports continued participation and engagement.",
      "Provides an environment for social connection.",
    ],
  },
  "salc:7:Follow-up capacity": {
    bullets: [
      "Provides space and support for follow-up conversations.",
      "Allocates time for follow-up and admin tasks.",
      "Supports ongoing engagement.",
    ],
  },
  "salc:8:Financial admin": {
    bullets: [
      "Provides financial and administrative information for reporting.",
      "Supports completion of financial and program reports.",
    ],
  },
  "salc:9:Role transition": {
    bullets: [
      "Provides local context for role transition.",
      "Helps the next worker inherit centre-specific relationships and routines.",
    ],
  },
  "oacao:0:Program enrolment": {
    bullets: [
      "Initiates onboarding and program enrolment.",
      "Provides Knowledge Hub login credentials.",
      "Shares onboarding schedule and Getting Started playbook.",
    ],
  },
  "oacao:1:Learning cadence": {
    bullets: [
      "Delivers 3-session onboarding training.",
      "Runs workshops and learning sessions.",
      "Facilitates ongoing learning through check-ins and community events.",
    ],
  },
  "oacao:2:Program messaging": {
    bullets: [
      "Provides approved program positioning.",
      "Supports consistent outreach language.",
      "Keeps centres aligned on L2W messaging.",
    ],
  },
  "oacao:8:Reporting support": {
    bullets: [
      "Communicates reporting requirements and deadlines.",
      "Provides submission tools and guidance.",
      "Facilitates check-ins to review progress and support needs.",
    ],
  },
  "oacao:9:Continuity signal": {
    bullets: [
      "Supports onboarding expectations for new staff.",
      "Signals changes that affect the next worker.",
      "Keeps continuity connected to program requirements.",
    ],
  },
  "hub:0:Onboarding guide": {
    bullets: [
      "Provides a structured onboarding experience for new users.",
      "Uses Getting Started guidance and key resources.",
      "Highlights training and next steps.",
      "Notifies users of upcoming training sessions.",
    ],
  },
  "hub:1:Learning library": {
    bullets: [
      "Provides structured training modules and learning resources.",
      "Offers access to workshop recordings and reference materials.",
      "Supports learning through search and FAQs.",
    ],
  },
  "hub:2:Outreach kit": {
    bullets: [
      "Provides outreach templates and communication materials.",
      "Offers guidance on outreach strategies and approaches.",
      "Shares examples of effective practices from other centres.",
    ],
  },
  "hub:3:Referral workflow": {
    bullets: [
      "Provides step-by-step guidance for referral processing.",
      "Offers templates and documentation tools.",
      "Supports troubleshooting through FAQs, community discussion, and search.",
    ],
  },
  "hub:4:Invite scripts": {
    bullets: [
      "Provides intake and outreach guidance.",
      "Offers scripts, forms, and documentation templates.",
      "Supports participant engagement and conversation strategies.",
      "Enables preparation and practice for outreach interactions.",
    ],
  },
  "hub:5:First visit support": {
    bullets: [
      "Provides guidance for supporting participants during the first visit.",
      "Offers workflow guidance, forms, and registration support materials.",
      "Shares examples of effective first visit practices.",
    ],
  },
  "hub:6:Participation support": {
    bullets: [
      "Provides guidance on monitoring engagement and supporting participation.",
      "Offers strategies for addressing barriers and disengagement.",
      "Enables knowledge sharing through community discussion and examples.",
    ],
  },
  "hub:7:Follow-up templates": {
    bullets: [
      "Provides guidance on conducting follow-ups at 6 and 12 months.",
      "Contains scripts, training, and reporting templates.",
      "Supports consistent data collection and documentation.",
    ],
  },
  "hub:8:Reporting help": {
    bullets: [
      "Supports guidance and quick access to answers.",
      "Contains templates for data submission.",
      "Supports interpretation of reporting requirements.",
    ],
  },
  "hub:9:Continuity archive": {
    bullets: [
      "Stores saved resources and local notes.",
      "Keeps transition guidance searchable.",
      "Preserves useful examples for the next worker.",
    ],
  },
  "champion:0:Peer onboarding help": {
    bullets: [
      "New centres ask practical setup questions.",
      "Experienced centres share what worked during early onboarding.",
      "Peer support fills gaps that official documents do not capture.",
    ],
  },
  "champion:4:Conversation coaching": {
    bullets: [
      "Shares practical language for hesitant or anxious participants.",
      "Helps workers prepare for difficult first-contact moments.",
      "Turns peer experience into reusable guidance.",
    ],
  },
  "champion:6:Shared practice examples": {
    bullets: [
      "Shares what other SALCs tried and learned.",
      "Compares participation and re-engagement practices.",
      "Supports centres with different tools and volumes.",
    ],
  },
  "champion:9:Transition support": {
    bullets: [
      "Helps next workers inherit practice.",
      "Shares continuity examples from experienced centres.",
      "Supports transition when roles change.",
    ],
  },
  "manager:0:Onboarding content": {
    bullets: [
      "Prepares and maintains onboarding content.",
      "Maintains the Getting Started playbook.",
      "Keeps starter resources findable and current.",
    ],
  },
  "manager:1:Training records": {
    bullets: [
      "Records workshop sessions.",
      "Provides recordings to the Knowledge Manager workflow.",
      "Uploads and organises reference materials.",
    ],
  },
  "manager:2:Outreach materials": {
    bullets: [
      "Creates and updates standard outreach materials.",
      "Keeps templates aligned with approved messaging.",
      "Archives older versions when guidance changes.",
    ],
  },
  "manager:3:Referral guidance": {
    bullets: [
      "Shares updated materials, requirements, and guidance with the Knowledge Manager.",
      "Communicates changes to reporting, training, or program processes.",
      "Aligns referral guidance with current requirements.",
    ],
  },
  "manager:4:Invite patterns": {
    bullets: [
      "Turns recurring questions into guidance.",
      "Updates scripts and invite examples.",
      "Keeps first-contact support easy to find.",
    ],
  },
  "manager:5:Visit insights": {
    bullets: [
      "Maintains examples from first-visit practice.",
      "Tags useful strategies from centres.",
      "Keeps anxious-participant support current.",
    ],
  },
  "manager:6:Template updates": {
    bullets: [
      "Communicates updates to program requirements or tracking processes.",
      "Updates content and templates based on changes.",
      "Flags participation tracking issues that need clearer guidance.",
    ],
  },
  "manager:7:Follow-up updates": {
    bullets: [
      "Maintains follow-up forms and scripts.",
      "Updates guidance when fields or expectations change.",
      "Keeps survey and documentation support current.",
    ],
  },
  "manager:8:Hub updates": {
    bullets: [
      "Updates the Hub immediately when OACAO changes reporting fields mid-cycle.",
      "Sends deadline reminders and SurveyMonkey links.",
      "Collects and synthesises data for funders and advocacy.",
    ],
  },
  "manager:9:Archive hygiene": {
    bullets: [
      "Tags and organises handoff notes.",
      "Maintains archived knowledge so it stays usable.",
      "Removes stale guidance or marks it clearly.",
    ],
  },
  "hub:8:Maintains Knowledge Hub resources, templates, guides, searchable tags, official updates, and peer examples across the full service.": {
    bullets: [
      "Maintains and updates Knowledge Hub resources, templates, and guides.",
      "Organises and tags content for easy navigation and search.",
      "Ensures content is clear, actionable, up to date, and easy to find.",
      "Incorporates feedback and identifies gaps based on frontline challenges.",
    ],
  },
  "hub:1:Builds AI practice scenarios from real link worker challenges: unclear referrals, anxious first visits, hesitant calls, re-engagement, and reporting uncertainty.": {
    bullets: [
      "Builds and updates AI practice scenarios from real challenges reported by link workers.",
      "Uses workshop insights and community discussion patterns.",
      "Focuses scenarios on unclear referrals, anxious first visits, hesitant calls, re-engagement, and reporting uncertainty.",
    ],
  },
};

const journeyCards = [
  { index: 0, label: "Prep", action: "Start role", copy: "Hub access, role basics", color: "#2c7b7b" },
  { index: 1, label: "Training", action: "Build confidence", copy: "Modules and practice", color: "#7a8b4e" },
  { index: 2, label: "Outreach", action: "Build referral base", copy: "Partner outreach and local ties", color: "#c9783c" },
  { index: 3, label: "Referral", action: "Log referral", copy: "Confirm and record", color: "#4aa3c5" },
  { index: 4, label: "Invite", action: "Make first contact", copy: "Explain L2W, learn needs", color: "#76568a" },
  { index: 5, label: "First Visit", action: "Welcome participant", copy: "Tour, forms, intro", color: "#2c7b7b" },
  { index: 6, label: "Participation", action: "Monitor engagement", copy: "Attendance and re-engagement", color: "#7a8b4e" },
  { index: 7, label: "Follow Up", action: "Check in", copy: "3, 6, 12 month rhythm", color: "#ad6a6d" },
  { index: 8, label: "Report", action: "Complete reports", copy: "Templates and evidence", color: "#76568a" },
  { index: 9, label: "Exit", action: "Prepare handoff", copy: "Resources and local notes", color: "#a35d48" },
];

const laneRows = [
  {
    row: 3,
    label: "SALC",
    role: "salc",
    className: "card-salc",
    cards: [
      ["Local orientation", "Centre context"],
      ["Training time", "Shadowing support"],
      ["Local materials", "Programs, schedules"],
      ["Referral channel", "Receive and route"],
      ["Program context", "Concrete options"],
      ["Welcome support", "Tour and enrolment"],
      ["Program delivery", "Activities, connection"],
      ["Follow-up capacity", "Space and admin"],
      ["Financial admin", "Report inputs"],
      ["Role transition", "Local handoff"],
    ],
  },
  {
    row: 4,
    label: "OACAO",
    role: "oacao",
    className: "card-oacao",
    cards: [
      { col: 2, index: 0, title: "Program enrolment", copy: "Credentials, starter path" },
      { col: 3, index: 1, title: "Learning cadence", copy: "Workshops, updates" },
      { col: 4, index: 2, title: "Program messaging", copy: "Approved guidance" },
      { col: 9, span: 2, index: 8, title: "Reporting support", copy: "Deadlines and tools" },
      { col: 11, index: 9, title: "Continuity signal", copy: "Next-staff onboarding" },
    ],
  },
  {
    row: 5,
    label: "Knowledge Hub",
    role: "hub",
    className: "card-hub",
    cards: [
      ["Onboarding guide", "Start-here resources"],
      ["Learning library", "Modules, videos, FAQs"],
      ["Outreach kit", "Templates, examples"],
      ["Referral workflow", "Steps and documents"],
      ["Invite scripts", "Forms, scripts, call guidance"],
      ["First visit support", "Workflow, comfort cues"],
      ["Participation support", "Tracking, re-engage"],
      ["Follow-up templates", "Scripts, surveys, stories"],
      ["Reporting help", "Field explainers"],
      ["Continuity archive", "Resources, local notes"],
    ],
  },
  {
    row: 6,
    label: "Champion Support",
    role: "champion",
    className: "card-champion",
    cards: [
      { col: 2, span: 2, index: 0, title: "Peer onboarding help", copy: "New centres ask practical setup questions" },
      { col: 6, span: 2, index: 4, title: "Conversation coaching", copy: "Handling hesitant or anxious participants" },
      { col: 8, span: 2, index: 6, title: "Shared practice examples", copy: "What other SALCs tried and learned" },
      { col: 10, span: 2, index: 9, title: "Transition support", copy: "Helping next workers inherit practice" },
    ],
  },
  {
    row: 9,
    label: "Knowledge Manager",
    role: "manager",
    className: "card-manager",
    cards: [
      ["Onboarding content", "Playbook"],
      ["Training records", "Recordings"],
      ["Outreach materials", "Templates"],
      ["Referral guidance", "Fields and FAQs"],
      ["Invite patterns", "Questions to guidance"],
      ["Visit insights", "Examples"],
      ["Template updates", "Pattern changes"],
      ["Follow-up updates", "Forms and scripts"],
      ["Hub updates", "Reporting changes"],
      ["Archive hygiene", "Tags, handoff"],
    ],
  },
];

const bandCards = [
  {
    row: 10,
    index: 8,
    role: "hub",
    title: "Maintains Knowledge Hub resources, templates, guides, searchable tags, official updates, and peer examples across the full service.",
  },
  {
    row: 11,
    index: 1,
    role: "hub",
    title: "Builds AI practice scenarios from real link worker challenges: unclear referrals, anxious first visits, hesitant calls, re-engagement, and reporting uncertainty.",
  },
];

let activeStage = 0;
let selectedCard = null;
let lastFocusedElement = null;
const activeRoles = new Set(Object.keys(roleMeta));

const board = document.querySelector("#blueprint-board");
const roleFilters = document.querySelector("#role-filters");
const detailOverlay = document.querySelector("#detail-overlay");
const activityRole = document.querySelector("#activity-role");
const activityTitle = document.querySelector("#activity-title");
const activitySummary = document.querySelector("#activity-summary");
const activityBullets = document.querySelector("#activity-bullets");
const activityCardCopy = document.querySelector("#activity-card-copy");
const activitySupport = document.querySelector("#activity-support");
const activityPurpose = document.querySelector("#activity-purpose");
const closeButton = document.querySelector("#close-button");

function iconNode(icon, fallbackIcon) {
  const wrapper = document.createDocumentFragment();
  const iconify = document.createElement("iconify-icon");
  iconify.setAttribute("icon", icon);
  iconify.setAttribute("aria-hidden", "true");
  const fallback = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  fallback.setAttribute("class", "icon-glyph");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  use.setAttribute("href", `#${fallbackIcon}`);
  fallback.append(use);
  wrapper.append(iconify, fallback);
  return wrapper;
}

function datasetFor(button, { index, role, title, copy }) {
  button.dataset.index = String(index);
  button.dataset.role = role;
  button.dataset.title = title;
  button.dataset.copy = copy || title;
}

function makeCard({ className, index, role, title, copy, col, span = 1, row }) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `map-card ${className}`;
  button.style.gridColumn = `${col} / span ${span}`;
  button.style.gridRow = String(row);
  datasetFor(button, { index, role, title, copy });
  button.innerHTML = `<b>${title}</b><span>${copy}</span>`;
  button.addEventListener("click", () => openActivity(button));
  return button;
}

function renderRoutePoint(container, className, x, y) {
  const point = document.createElement("span");
  point.className = className;
  point.style.left = `${x}%`;
  point.style.top = `${y}%`;
  container.append(point);
}

function renderJourney() {
  const section = document.createElement("section");
  section.className = "journey-zone";
  section.setAttribute("aria-label", "Journey paths");

  const title = document.createElement("div");
  title.className = "journey-title";
  title.textContent = "Journey Paths";
  section.append(title);

  const shared = document.createElement("div");
  shared.className = "shared-label";
  shared.textContent = "Shared Service Journey";
  section.append(shared);

  [
    { className: "persona-card is-new", label: "New Link Worker", copy: "Starts from the beginning with onboarding and setup.", icon: "ph:user-circle-bold", fallbackIcon: "icon-worker" },
    { className: "persona-card is-current", label: "Current Link Worker", copy: "Joins the service journey at outreach.", icon: "ph:user-circle-gear-bold", fallbackIcon: "icon-worker" },
  ].forEach((persona) => {
    const card = document.createElement("div");
    card.className = persona.className;
    card.innerHTML = `<span class="persona-icon"></span><div class="persona-copy"><strong>${persona.label}</strong><p>${persona.copy}</p></div>`;
    card.querySelector(".persona-icon").append(iconNode(persona.icon, persona.fallbackIcon));
    section.append(card);
  });

  journeyCards.forEach((card, i) => {
    const stageNumber = document.createElement("span");
    stageNumber.className = "stage-number";
    stageNumber.textContent = `Stage ${i + 1}`;
    stageNumber.style.gridColumn = String(i + 2);
    section.append(stageNumber);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "journey-stage";
    button.style.gridColumn = String(i + 2);
    button.style.setProperty("--stage-color", card.color);
    datasetFor(button, { index: card.index, role: "linkWorker", title: card.action, copy: card.copy });
    button.innerHTML = `
      <span class="stage-icon"></span>
      <span class="stage-label">${card.label}</span>
      <strong class="stage-action">${card.action}</strong>
      <span class="stage-copy">${card.copy}</span>
    `;
    button.querySelector(".stage-icon").append(iconNode(stages[card.index].icon, stages[card.index].fallbackIcon));
    button.addEventListener("click", () => openActivity(button));
    section.append(button);
  });

  const route = document.createElement("div");
  route.className = "journey-route";
  route.setAttribute("aria-hidden", "true");
  route.innerHTML = `
    <svg class="journey-svg" viewBox="0 0 1000 100" preserveAspectRatio="none">
      <path class="route-drop" d="M50 5V16 M150 5V16 M250 5V45 M350 5V45 M450 5V45 M550 5V45 M650 5V45 M750 5V45 M850 5V45 M950 5V45" />
      <path class="route-drop" d="M250 45V100 M350 45V100 M450 45V100 M550 45V100 M650 45V100 M750 45V100 M850 45V100 M950 45V100" />
      <path class="route-line route-new" d="M-10 16H50H150C205 16 190 45 250 45" />
      <path class="route-line route-current" d="M-10 82H174C220 82 188 45 250 45" />
      <path class="route-line route-shared" d="M250 45H985" />
    </svg>
  `;
  renderRoutePoint(route, "route-dot new", -1, 16);
  renderRoutePoint(route, "route-dot current", -1, 82);
  renderRoutePoint(route, "route-node new-node", 5, 16);
  renderRoutePoint(route, "route-node new-node", 15, 16);
  renderRoutePoint(route, "route-merge", 25, 45);
  [35, 45, 55, 65, 75, 85, 95].forEach((x) => renderRoutePoint(route, "route-node", x, 45));
  section.append(route);

  const mergeNote = document.createElement("div");
  mergeNote.className = "merge-note";
  mergeNote.innerHTML = "<strong>Merge point</strong><span>Both paths join here and follow the same service journey.</span>";
  section.append(mergeNote);

  return section;
}

function normaliseCards(row) {
  return row.cards.map((card, i) => {
    if (Array.isArray(card)) {
      return {
        col: i + 2,
        index: i,
        title: card[0],
        copy: card[1],
      };
    }
    return card;
  });
}

function renderLanes() {
  const section = document.createElement("section");
  section.className = "lanes-zone";
  section.setAttribute("aria-label", "Blueprint support rows");

  const interaction = document.createElement("div");
  interaction.className = "service-line";
  interaction.style.gridColumn = "1 / -1";
  interaction.style.gridRow = "1";
  interaction.innerHTML = "<span>Line of interaction</span>";
  section.append(interaction);

  const front = document.createElement("div");
  front.className = "section-label";
  front.style.gridColumn = "1";
  front.style.gridRow = "2";
  front.textContent = "Front Stage";
  section.append(front);

  laneRows.filter((row) => row.row < 7).forEach((row) => {
    const label = document.createElement("div");
    label.className = "lane-name";
    label.style.gridColumn = "1";
    label.style.gridRow = String(row.row);
    label.textContent = row.label;
    section.append(label);

    normaliseCards(row).forEach((card) => {
      section.append(makeCard({ ...card, row: row.row, role: row.role, className: row.className }));
    });
  });

  const visibility = document.createElement("div");
  visibility.className = "service-line";
  visibility.style.gridColumn = "1 / -1";
  visibility.style.gridRow = "7";
  visibility.innerHTML = "<span>Line of visibility</span>";
  section.append(visibility);

  const back = document.createElement("div");
  back.className = "section-label back";
  back.style.gridColumn = "1";
  back.style.gridRow = "8";
  back.textContent = "Back Stage";
  section.append(back);

  laneRows.filter((row) => row.row > 7).forEach((row) => {
    const label = document.createElement("div");
    label.className = "lane-name";
    label.style.gridColumn = "1";
    label.style.gridRow = String(row.row);
    label.textContent = row.label;
    section.append(label);

    normaliseCards(row).forEach((card) => {
      section.append(makeCard({ ...card, row: row.row, role: row.role, className: row.className }));
    });
  });

  bandCards.forEach((card) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "band-card";
    button.style.gridColumn = "2 / -1";
    button.style.gridRow = String(card.row);
    datasetFor(button, { index: card.index, role: card.role, title: card.title, copy: card.title });
    button.innerHTML = `<b>${card.title}</b>`;
    button.addEventListener("click", () => openActivity(button));
    section.append(button);
  });

  return section;
}

function renderRoleFilters() {
  roleFilters.replaceChildren();
  Object.entries(roleMeta).forEach(([role, meta]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "role-pill is-active";
    button.dataset.role = role;
    button.setAttribute("aria-pressed", "true");
    button.style.setProperty("--role-color", meta.color);
    button.innerHTML = `<span class="role-icon"></span>${meta.label}`;
    button.querySelector(".role-icon").append(iconNode(meta.icon, meta.fallbackIcon));
    button.addEventListener("click", () => {
      if (activeRoles.has(role)) {
        activeRoles.delete(role);
      } else {
        activeRoles.add(role);
      }
      button.classList.toggle("is-active", activeRoles.has(role));
      button.setAttribute("aria-pressed", String(activeRoles.has(role)));
      updateActiveStates();
    });
    roleFilters.append(button);
  });
}

function renderBlueprint() {
  board.replaceChildren(renderJourney(), renderLanes());
  renderRoleFilters();
}

function getCardTitle(card) {
  return card.dataset.title || card.textContent.trim();
}

function getCardCopy(card) {
  return card.dataset.copy || card.textContent.trim();
}

function getActivityKey(card) {
  return `${card.dataset.role}:${Number(card.dataset.index)}:${getCardTitle(card)}`;
}

function setStage(index) {
  activeStage = (index + stages.length) % stages.length;
  document.documentElement.style.setProperty("--active-color", stages[activeStage].color);
  updateActiveStates();
}

function renderBullets(items) {
  activityBullets.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      return li;
    }),
  );
}

function openActivity(card) {
  lastFocusedElement = document.activeElement;
  selectedCard = card;
  const index = Number(card.dataset.index);
  const role = card.dataset.role;
  const stage = stages[index];
  const title = getCardTitle(card);
  const mapCopy = getCardCopy(card);
  const detail = activityDetails[getActivityKey(card)] || {
    bullets: [stage.roles[role] || mapCopy],
  };

  setStage(index);
  activityRole.textContent = roleMeta[role]?.label || "Service Step";
  activityTitle.textContent = title;
  activitySummary.textContent = mapCopy;
  activityCardCopy.textContent = mapCopy;
  activitySupport.textContent = detail.support || stage.tools;
  activityPurpose.textContent = detail.purpose || stage.handoff;
  renderBullets(detail.bullets);

  detailOverlay.hidden = false;
  closeButton.focus();
  updateActiveStates();
}

function closeDetails() {
  detailOverlay.hidden = true;
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function updateActiveStates() {
  document.querySelectorAll(".journey-stage, .map-card, .band-card").forEach((card) => {
    const index = Number(card.dataset.index);
    const role = card.dataset.role;
    card.classList.toggle("is-active", index === activeStage);
    card.classList.toggle("is-selected", card === selectedCard);
    card.classList.toggle("is-muted", role && !activeRoles.has(role));
  });
}

renderBlueprint();
closeButton.addEventListener("click", closeDetails);

detailOverlay.addEventListener("click", (event) => {
  if (event.target === detailOverlay) {
    closeDetails();
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !detailOverlay.hidden) {
    closeDetails();
  }
});

setStage(0);

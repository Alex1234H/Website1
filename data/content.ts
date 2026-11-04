import { 
  StakeholderPersona, 
  ComparisonDimension, 
  TransformationPillar, 
  RoadmapPhase, 
  AssessmentQuestion, 
  RegulatoryMyth 
} from '../types';

export const STAKEHOLDERS: StakeholderPersona[] = [
  {
    id: 'qa',
    role: 'Head of Quality Assurance & Compliance',
    badge: 'Risk & Audit Accountability',
    avatarIcon: 'ShieldAlert',
    coreFear: 'Receiving an FDA 483, warning letter, or EMA critical finding due to missing paperwork or unproven testing methods.',
    keyFrustration: 'Chasing document approvals across 12 departments; spending 80% of time verifying formatting margins instead of assessing real patient risk.',
    changeBenefit: 'Bulletproof audit readiness with automated, tamper-proof electronic audit trails and real-time risk heatmaps.',
    breakthroughStrategy: 'Engage QA from Day 1 in co-authoring the CSA policy. Show direct citations from FDA CSA draft guidance and ISPE GAMP® 5 2nd Edition endorsing data-first records.',
    quote: '"I don\'t need 400 pages of screenshots. I need undeniable proof that the software will never corrupt batch records or harm patient safety."'
  },
  {
    id: 'it',
    role: 'VP / Director of Enterprise IT & Engineering',
    badge: 'Velocity & Tooling Sponsor',
    avatarIcon: 'Cpu',
    coreFear: 'Software releases blocked for months by rigid CSV gates, causing critical security patches and cloud updates to lapse.',
    keyFrustration: 'Developers and testers forced to manually duplicate Jira test tickets into Word templates to satisfy archaic CSV SOPs.',
    changeBenefit: 'Seamless CI/CD pipelines where automated tests automatically generate compliant Part 11/Annex 11 audit records on commit.',
    breakthroughStrategy: 'Integrate existing ALM (Jira, GitHub, Azure DevOps) with validation plugins (Xray, Kneat, Polarion) instead of imposing separate legacy document repositories.',
    quote: '"We want to deliver value every two weeks, not spend six months signing off on Word documents for an off-the-shelf patch."'
  },
  {
    id: 'owner',
    role: 'Business System Owner (Clinical & Ops)',
    badge: 'ROI & User Value Driver',
    avatarIcon: 'Briefcase',
    coreFear: 'Project budget overruns and delayed go-lives because validation consumes 40-50% of the entire implementation budget.',
    keyFrustration: 'System sits idle for quarters awaiting formal validation sign-offs while users suffer with legacy workarounds.',
    changeBenefit: '60% faster time-to-market for business features, zero downtime for routine updates, and lower vendor maintenance costs.',
    breakthroughStrategy: 'Establish clear GAMP Category 3 & 4 leverage rules: stop re-testing standard vendor functionality that has already been certified.',
    quote: '"Our clinical trials cannot wait nine months for a software validation binder to circulate around the globe."'
  },
  {
    id: 'validation',
    role: 'Lead Validation Engineer & Test Architect',
    badge: 'Execution & Practical Reality',
    avatarIcon: 'CheckCircle2',
    coreFear: 'Burnout from copy-pasting hundreds of screenshots into static tables late into the night before an audit.',
    keyFrustration: 'Zero time to perform exploratory or boundary testing because 90% of effort is consumed by scripted, trivial UI clicks.',
    changeBenefit: 'Empowerment to conduct meaningful unscripted and exploratory testing, while automated suites handle repetitive regression checks.',
    breakthroughStrategy: 'Upskill validation staff into GxP Test Architects trained in modern test automation frameworks and risk-based test design.',
    quote: '"I want to be a Quality Engineer finding real bugs, not an administrative typist pasting screenshots into tables."'
  }
];

export const COMPARISON_DIMENSIONS: ComparisonDimension[] = [
  {
    category: 'Testing Focus & Evidence Capture',
    paperDriven: {
      title: 'Screenshot Binders & Scripted Triviality',
      description: 'Testers execute 200-step rigid test protocols, taking a screenshot at every click. Focus is on proving each button was clicked rather than testing software failure modes.',
      effort: '80% doc generation / 20% critical testing',
      risk: 'Critical'
    },
    dataDriven: {
      title: 'Automated Telemetry & Unscripted Testing',
      description: 'Repetitive tests run via automated CI/CD pipelines. Human testers perform high-value unscripted, exploratory, and edge-case testing focused directly on patient and data integrity risks.',
      effort: '20% telemetry review / 80% critical risk testing',
      benefit: 'Deeper test coverage, 75% faster execution'
    }
  },
  {
    category: 'Traceability Matrix (RTM)',
    paperDriven: {
      title: 'Static, Disconnected Excel Sheets',
      description: 'Massive spreadsheets manually mapped from URS to FRS to OQ/PQ. Becomes obsolete the moment a change is made; requires painful manual reconciliation prior to every audit.',
      effort: 'Weeks of manual cross-referencing',
      risk: 'High'
    },
    dataDriven: {
      title: 'Living Dynamic Data Graph in ALM',
      description: 'Requirements, risks, code commits, automated test runs, and defects are linked as live digital entities in Jira, Azure DevOps, or Kneat. Instant 1-click audit-ready traceability.',
      effort: 'Zero manual reconciliation (always live)',
      benefit: 'Real-time visibility & zero discrepancy errors'
    }
  },
  {
    category: 'Vendor & Cloud / SaaS Leverage',
    paperDriven: {
      title: 'Re-Testing Off-The-Shelf Code',
      description: 'Treating established commercial SaaS tools as custom software. Writing redundant test protocols to re-verify built-in software features that the vendor already tested thoroughly.',
      effort: 'Duplicative, wasteful validation costs',
      risk: 'High'
    },
    dataDriven: {
      title: 'Critical Vendor Assessment Credit',
      description: 'Auditing and leveraging the vendor’s ISO 9001/27001 certifications, release notes, and SOC reports. Testing only custom configurations, workflows, and business integrations.',
      effort: 'Targeted configuration verification only',
      benefit: 'Reduces test protocols by up to 60%'
    }
  },
  {
    category: 'Change Control & Releases',
    paperDriven: {
      title: 'Frozen Releases & Waterfall Delays',
      description: 'Every minor change requires re-authoring documents, pre-approvals, dry runs, formal execution, and post-approvals. Discourages frequent improvements and security patches.',
      effort: '3–6 months per minor release cycle',
      risk: 'High'
    },
    dataDriven: {
      title: 'Continuous Compliance & Agile Sprints',
      description: 'Automated regression test suites run on every build. Digital change controls assess impact automatically, allowing sprint-level releases under qualified control.',
      effort: 'Hours to days per release cycle',
      benefit: 'Continuous deployment with full GxP control'
    }
  },
  {
    category: 'Audit Trails & Electronic Signatures',
    paperDriven: {
      title: 'Wet Signatures & Disjointed PDFs',
      description: 'Protocols printed to paper or routed through disconnected PDF signature tools. High risk of missing dates, orphan signatures, and pagination inconsistencies.',
      effort: 'Endless signature chases and binder storage',
      risk: 'Critical'
    },
    dataDriven: {
      title: 'Built-in 21 CFR Part 11 / Annex 11 Workflows',
      description: 'Cryptographically secured electronic signatures directly inside the ALM/validation platform, backed by automated tamper-evident audit logs and time stamps.',
      effort: 'Instant 1-click compliant sign-offs',
      benefit: '100% audit trail completeness'
    }
  }
];

export const TRANSFORMATION_PILLARS: TransformationPillar[] = [
  {
    id: 'culture',
    number: '01',
    title: 'Mindset & Critical Thinking',
    subtitle: 'From Checklist Compliance to Risk-Based Science',
    iconName: 'Brain',
    shiftFrom: 'Checking boxes and creating paper records out of audit paranoia.',
    shiftTo: 'Focusing validation rigor exclusively on patient safety, product quality, and data integrity (GxP).',
    keyPractices: [
      'Implement GAMP Category 3 (Configurable) & Category 4/5 differentiation',
      'Adopt FDA Computer Software Assurance (CSA) unscripted testing models',
      'Train QA to challenge "why are we testing this?" instead of "did we format this?"'
    ],
    gampReference: 'GAMP® 5 2nd Edition - Chapter 3: Critical Thinking'
  },
  {
    id: 'governance',
    number: '02',
    title: 'Modern Validation SOPs',
    subtitle: 'Lean, CSA-Aligned Corporate Policies',
    iconName: 'FileCheck',
    shiftFrom: 'Legacy 80-page CSV SOPs mandating rigid waterfall V-models and mandatory screenshots.',
    shiftTo: 'Agile-compatible Validation Master Plans (VMP) permitting digital data artifacts and electronic reviews.',
    keyPractices: [
      'Create a modern "Computer Software Assurance" core policy',
      'Define clear risk matrices: Direct GxP Impact vs Indirect GxP Impact',
      'Standardize vendor audit leverage protocols to eliminate redundant testing'
    ],
    gampReference: 'ISPE GAMP Guide: Records & Data Integrity'
  },
  {
    id: 'agile',
    number: '03',
    title: 'Agile & Continuous GxP Integration',
    subtitle: 'Validation at the Speed of Software Development',
    iconName: 'Zap',
    shiftFrom: 'Validation as a painful, isolated post-development milestone.',
    shiftTo: 'Validation embedded directly inside user story acceptance criteria and automated CI/CD pipelines.',
    keyPractices: [
      'Embed GxP risk assessment directly into Jira/ADO backlog grooming',
      'Automated regression gates that fail the build if a GxP rule is broken',
      'Living Traceability Matrix generated in real-time from code & test executions'
    ],
    gampReference: 'GAMP® 5 2nd Edition - Appendix D8: Agile Software Development'
  },
  {
    id: 'toolchain',
    number: '04',
    title: 'Digital Toolchain & ALM Ecosystem',
    subtitle: 'Eliminating Paper Binders with Enterprise Platforms',
    iconName: 'Server',
    shiftFrom: 'Disconnected Word docs, Excel matrices, and shared network drives.',
    shiftTo: 'Integrated digital validation environments (Jira + Xray, Azure DevOps, Kneat, Polarion).',
    keyPractices: [
      '21 CFR Part 11 / EU Annex 11 compliant electronic signature integrations',
      'Automated test execution logs stored in validated digital data repositories',
      'Interactive dashboards for real-time validation status and inspection readiness'
    ],
    gampReference: 'GAMP® 5 2nd Edition - Appendix S2: Electronic Signatures & Records'
  }
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 1,
    adkarStage: 'Awareness & Assessment',
    title: 'The Burning Platform & Gap Analysis',
    duration: 'Weeks 1 – 6',
    objective: 'Establish organizational awareness of current validation costs, audit vulnerabilities, and the regulatory mandate for CSA.',
    keyDeliverables: [
      'CSV Cost-of-Quality (CoQ) calculation & time-motion study',
      'Regulatory benchmark report (GAMP® 5 2nd Ed. & FDA CSA alignment)',
      'Executive stakeholder briefing & cross-functional change charter'
    ],
    pitfallsToAvoid: [
      'Attempting to change all SOPs simultaneously before winning over QA leadership',
      'Framing CSA as "doing less testing" instead of "doing smarter, high-impact testing"'
    ],
    milestone: 'Executive & QA Charter Signed with Defined Transformation Goals'
  },
  {
    phase: 2,
    adkarStage: 'Desire & Blueprint',
    title: 'The Lighthouse Pilot & Policy Sandbox',
    duration: 'Weeks 7 – 16',
    objective: 'Design modern lean SOPs and prove the data-driven validation model on a carefully selected low/medium-risk GxP pilot system.',
    keyDeliverables: [
      'Draft "Modern CSA & Data-Driven Validation" SOP & templates',
      'Successful execution of the Lighthouse Pilot system using digital data artifacts',
      'Mock regulatory audit defense of the pilot package to prove compliance'
    ],
    pitfallsToAvoid: [
      'Selecting a mission-critical Class III medical device or high-risk MES for the first pilot',
      'Reverting to screenshot-heavy paper habits when under time pressure'
    ],
    milestone: 'Lighthouse Pilot Approved by QA with 60%+ Effort Reduction Demonstrated'
  },
  {
    phase: 3,
    adkarStage: 'Knowledge & Ability',
    title: 'Toolchain Integration & QA Upskilling',
    duration: 'Weeks 17 – 28',
    objective: 'Deploy enterprise paperless validation tools and retrain validation engineers into modern GxP Quality Architects.',
    keyDeliverables: [
      'ALM validation tooling configured (e.g. Jira/Xray or Kneat) with Part 11 compliance',
      'Cross-training curriculum: Automated testing & critical thinking for QA',
      'Rollout of living traceability dashboards across all active projects'
    ],
    pitfallsToAvoid: [
      'Treating the new software tool as the solution without modernizing the underlying SOPs',
      'Leaving legacy testers behind without practical automated testing upskilling'
    ],
    milestone: '80% of Validation Teams Certified in Modern Data-Driven Practices'
  },
  {
    phase: 4,
    adkarStage: 'Reinforcement & Scale',
    title: 'Continuous Compliance & Living Telemetry',
    duration: 'Weeks 29+',
    objective: 'Retire legacy paper binders enterprise-wide, achieving ongoing audit-readiness and continuous release velocity.',
    keyDeliverables: [
      'Complete retirement of manual paper/Word validation templates',
      'Automated continuous compliance monitoring and audit-trail review workflows',
      'Annual regulatory inspection playbooks demonstrating digital validation rigor'
    ],
    pitfallsToAvoid: [
      'Allowing shadow paper documents to creep back during urgent change requests',
      'Neglecting ongoing supplier audit reviews for cloud/SaaS vendor releases'
    ],
    milestone: '100% Digital Data-Driven Validation Across All GxP Systems'
  }
];

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 1,
    category: 'Evidence Capture',
    question: 'How does your organization capture and retain validation test execution evidence?',
    hint: 'Think about what a validation engineer submits after running an OQ/PQ protocol.',
    options: [
      {
        label: 'Paper / Screenshots in Word or PDFs',
        points: 1,
        explanation: 'Testers manually paste screenshots of every step into Word tables and route PDFs for wet/electronic signatures.'
      },
      {
        label: 'Hybrid: Electronic forms with manual image attachments',
        points: 2,
        explanation: 'We use an e-validation tool or document repository, but still mandate manual screenshots for nearly every test step.'
      },
      {
        label: 'Data Telemetry: Automated logs & unscripted test notes',
        points: 3,
        explanation: 'Automated test execution logs, database records, and targeted unscripted test notes stored directly in our ALM.'
      }
    ]
  },
  {
    id: 2,
    category: 'Traceability Matrix',
    question: 'How do you maintain your Requirements Traceability Matrix (RTM)?',
    hint: 'Where do you link User Requirements to Functional Specs and Test Cases?',
    options: [
      {
        label: 'Static Excel spreadsheets',
        points: 1,
        explanation: 'Maintained manually in Excel; takes days or weeks to reconcile and verify before every audit or release.'
      },
      {
        label: 'Document-based tables in an electronic DMS',
        points: 2,
        explanation: 'Tables created in Word or imported into Veeva/Documentum, still requiring manual updates per revision.'
      },
      {
        label: 'Dynamic, living relationship graph in ALM',
        points: 3,
        explanation: 'Live links between requirements, user stories, automated test runs, and defects in Jira/Azure DevOps/Kneat.'
      }
    ]
  },
  {
    id: 3,
    category: 'Vendor & Cloud Leverage',
    question: 'How do you validate commercial off-the-shelf (COTS) and SaaS applications (e.g. Veeva, Salesforce, ServiceNow)?',
    hint: 'Consider how you handle out-of-the-box vendor functionality.',
    options: [
      {
        label: 'Re-test out-of-the-box features from scratch',
        points: 1,
        explanation: 'We write full test scripts for standard vendor buttons and features as if we built the software ourselves.'
      },
      {
        label: 'Partial vendor review with heavy custom testing',
        points: 2,
        explanation: 'We review the vendor audit report, but our QA still demands extensive scripted re-testing of standard features.'
      },
      {
        label: 'Risk-based leverage of vendor documentation & audits',
        points: 3,
        explanation: 'We formally qualify the vendor, leverage their release artifacts, and focus our validation solely on custom configuration and data interfaces.'
      }
    ]
  },
  {
    id: 4,
    category: 'Effort & Resource Allocation',
    question: 'Where is the majority of your validation budget and engineering hours spent?',
    hint: 'Reflect on where team members spend their daily working hours.',
    options: [
      {
        label: '70–80% spent formatting documents and chasing signatures',
        points: 1,
        explanation: 'Document preparation, review cycles, screenshot cropping, and signature reminders dominate the calendar.'
      },
      {
        label: '50% documentation / 50% actual testing',
        points: 2,
        explanation: 'A balanced split, but administrative overhead remains a significant drag on agile delivery.'
      },
      {
        label: '80% focused on critical risk testing and software quality',
        points: 3,
        explanation: 'Documentation is an automated byproduct; engineers spend time designing high-value tests and exploring edge cases.'
      }
    ]
  },
  {
    id: 5,
    category: 'Change Management & Release Frequency',
    question: 'How long does it take to release a minor software patch or configuration update to production?',
    hint: 'From code completion / vendor patch availability to GxP deployment.',
    options: [
      {
        label: 'Months: Requires full formal re-validation cycle',
        points: 1,
        explanation: 'A formal change control protocol, regression dry-run, execution, and executive sign-off takes 8–16 weeks.'
      },
      {
        label: 'Weeks: Expedited change review with manual sign-offs',
        points: 2,
        explanation: 'A streamlined paper process that still takes 3–6 weeks of coordination.'
      },
      {
        label: 'Hours to Days: Automated CI/CD regression & electronic approval',
        points: 3,
        explanation: 'Impact analysis is automated, test suites run continuously, and approved releases deploy safely in days.'
      }
    ]
  }
];

export const REGULATORY_MYTHS: RegulatoryMyth[] = [
  {
    myth: '"The FDA requires screenshots for every test step in GxP validation."',
    reality: 'False. Neither 21 CFR Part 11 nor FDA 21 CFR 820 requires screenshots. In fact, FDA officials publicly state that excessive screenshots obscure critical thinking and waste vital inspector time.',
    authoritySource: 'FDA CDRH / CDER Computer Software Assurance (CSA) Draft Guidance',
    quotation: '"The agency encourages unscripted testing, automated testing, and leveraging vendor documentation to focus effort on software that directly impacts patient safety."'
  },
  {
    myth: '"All GxP software must be validated with equal rigor."',
    reality: 'False. GAMP® 5 is explicitly based on a risk-based lifecycle approach. Non-direct GxP systems, supporting tools, and standard Category 3/4 software should be qualified using critical thinking and supplier audits rather than bespoke protocols.',
    authoritySource: 'ISPE GAMP® 5 Second Edition (2022)',
    quotation: '"Quality risk management should be applied to focus on those aspects that have the potential to impact patient safety, product quality, and data integrity."'
  },
  {
    myth: '"Agile development and continuous integration cannot comply with GxP regulations."',
    reality: 'False. GAMP® 5 2nd Edition dedicated an entire appendix (D8) to Agile Development. Automated testing pipelines and living traceability matrices provide superior control and audit readiness compared to waterfall document freezes.',
    authoritySource: 'ISPE GAMP® 5 2nd Edition - Appendix D8',
    quotation: '"Agile approaches, when properly governed, offer enhanced transparency, faster identification of quality issues, and higher system quality."'
  },
  {
    myth: '"Digital validation data is harder to defend during an inspection than paper binders."',
    reality: 'False. During audits, paper binders frequently contain missing signatures, inconsistent dates, or unreadable screenshots. In contrast, modern ALM systems provide instant, searchable, cryptographic audit trails in seconds.',
    authoritySource: 'MHRA GxP Data Integrity Guidance & FDA CSA',
    quotation: '"Demonstrating an automated, tamper-proof audit trail with live traceability instills far greater inspector confidence than reams of disconnected paper."'
  }
];

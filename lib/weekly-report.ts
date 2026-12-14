export type LatestResearchItem = {
  title: string;
  authors: string;
  releaseDate: string;
  publicationStatus: string;
  field: string;
  sourceLabel: string;
  sourceHref: string;
  researchQuestion: string;
  method: string;
  contribution: string;
  caveat: string;
  tags: string[];
};

export type WeeklyReportIssue = {
  issue: string;
  publishedAt: string;
  period: string;
  headline: string;
  editorialNote: string;
  coverageNote: string;
  latestResearch: LatestResearchItem[];
  methodsInIssue: {
    label: string;
    description: string;
  }[];
  watchlist: string[];
};

export const WEEKLY_REPORT: WeeklyReportIssue = {
  issue: "Issue 018",
  publishedAt: "14 December 2026",
  period: "Review window: 10–14 December 2026",
  headline: "New research on persistent discrimination, securities leverage, household credit, cross-border incorporation, and sustainability governance",
  editorialNote: "This edition separates what experiments and administrative records show from what legal comparisons and economic models can explain. The papers cover decisions by buyers, lenders, investors, firms, and the institutions that evaluate or regulate them.",
  coverageNote: "The review covers 10–14 December, the five calendar days after the 9 December catch-up edition. It includes one CEPR Discussion Paper, one Federal Reserve Bank of San Francisco Working Paper, one IFC Working Paper hosted by the BIS, two ECGI Working Papers, and one Strategic Management Journal research article. No source contributes more than two of the six items. The candidate search also checked NBER, Bank of England, ECB, IZA, CESifo, and other journal listings. Each selected item has an exact date on a journal or institutional page. For ECGI papers, the dates listed are series publication dates, with manuscript revisions recorded separately. No earlier release dates were added to fill out the interval.",
  latestResearch: [
    {
      title: "History-Dependent Discrimination: When Statistical Discrimination Outlives Its Statistical Basis",
      authors: "Sebastian Goerg, Abu Siddique, Michael Vlassopoulos, and Yves Zenou",
      releaseDate: "14 December 2026",
      publicationStatus: "CEPR Discussion Paper 22282",
      field: "Discrimination · Behavioral economics",
      sourceLabel: "CEPR",
      sourceHref: "https://cepr.org/publications/dp22282",
      researchQuestion: "Does differential treatment persist after a seller's identity stops providing useful information about quality?",
      method: "In a two-phase experiment, participants repeatedly choose between two sellers after seeing a quality signal. At first, seller identity predicts quality conditional on the signal for one group of participants. The experiment then makes the sellers objectively identical for everyone.",
      contribution: "Participants continue to favor the previously better seller even after their reported quality beliefs have substantially adjusted. The remaining gap suggests that past choices can sustain unequal treatment after the informational basis for it is gone.",
      caveat: "The experiment isolates a mechanism in a purchasing task. It neither establishes how long the effect lasts in actual markets nor measures unlawful discrimination or the effect of a legal remedy.",
      tags: [
        "Statistical discrimination",
        "Experiments",
        "Belief updating"
      ]
    },
    {
      title: "Heterogeneous Beliefs and Optimal Leverage Policy",
      authors: "Ding Dong, Kexin Li, Zheng Liu, and Pengfei Wang",
      releaseDate: "11 December 2026",
      publicationStatus: "Federal Reserve Bank of San Francisco Working Paper 2026-24 · DOI 10.24148/wp2026-24",
      field: "Securities regulation · Margin requirements",
      sourceLabel: "Federal Reserve Bank of San Francisco",
      sourceHref: "https://www.frbsf.org/research-and-insights/publications/working-papers/2026/12/heterogeneous-beliefs-and-optimal-leverage-policy/",
      researchQuestion: "How should margin policy weigh the distributional costs of investor leverage against its effects on firms' borrowing and employment?",
      method: "The authors calibrate a production-economy model in which households disagree about future productivity, trade equities subject to margin constraints, and cannot fully share risk. Firms pledge equity to finance working capital.",
      contribution: "In the model, relaxing margin constraints widens consumption differences but can lift equity values through precautionary saving. Higher collateral values ease firms' financing constraints and raise employment. The modeled welfare trade-off depends on both channels.",
      caveat: "The policy comparison is a calibrated counterfactual, not a causal estimate of an actual rule change. Its implications depend on how beliefs, risk sharing, and collateral constraints are modeled.",
      tags: [
        "Margin requirements",
        "Leverage",
        "Collateral",
        "Investor beliefs"
      ]
    },
    {
      title: "The distributional credit channel of monetary policy: microevidence from consumer loans in Peru",
      authors: "Sebastian Paz",
      releaseDate: "11 December 2026",
      publicationStatus: "Irving Fisher Committee Working Paper 25",
      field: "Consumer credit · Monetary transmission",
      sourceLabel: "IFC / BIS",
      sourceHref: "https://www.bis.org/publications/ifc-working-paper-25-distributional-credit-channel-monetary-policy-microevidence-consumer-loans-peru",
      researchQuestion: "Do monetary policy shocks change consumer borrowing differently across income groups and loan types?",
      method: "The study matches individual records from Peru's credit registry with income data from the national household survey. It compares credit growth across income groups, distinguishes revolving from non-revolving loans, and checks the income pattern across deciles.",
      contribution: "Tightening is associated with slower credit growth among higher-income borrowers, but no statistically significant contraction, or a modest expansion, among lower-income borrowers. The income differences are concentrated in revolving credit and are not evident in non-revolving loans.",
      caveat: "The results concern observed balances in a dollarized credit market. They do not by themselves separate changes in borrowing demand from changes in lenders' credit supply or identify the effect of a particular consumer-credit rule.",
      tags: [
        "Consumer credit",
        "Revolving credit",
        "Monetary policy",
        "Peru"
      ]
    },
    {
      title: "Flipping Companies Across Borders: An Asian Perspective",
      authors: "Umakanth Varottil",
      releaseDate: "10 December 2026 (manuscript revised 8 December 2026)",
      publicationStatus: "ECGI Law Working Paper 985/2026 · DOI 10.67929/ecgi-law-985-2026 · Forthcoming in the Asian Journal of Comparative Law",
      field: "Comparative corporate law · Corporate mobility",
      sourceLabel: "ECGI",
      sourceHref: "https://www.ecgi.global/publications/working-papers/flipping-companies-across-borders-an-asian-perspective",
      researchQuestion: "Why do Indian companies move their holding structures to Singapore and, in some cases, later move them back?",
      method: "A comparative legal and institutional study traces outward and return moves between India and Singapore. It examines the regulatory setting and financing incentives at different stages of a firm's life rather than estimating a causal effect from a firm panel.",
      contribution: "The author argues that access to funding explains much of the two-way movement. The two jurisdictions' independently adopted rules helped enable the moves without clear evidence that either was actively competing to attract incorporations.",
      caveat: "The findings concern a particular bilateral setting. They do not establish how often financing motives dominate tax or governance considerations elsewhere, or what would happen under a different set of cross-border rules.",
      tags: [
        "Corporate mobility",
        "Regulatory competition",
        "India",
        "Singapore"
      ]
    },
    {
      title: "Finance and the Politics of Corporate Externalities",
      authors: "Nadya Malenko",
      releaseDate: "10 December 2026 (manuscript revised 8 December 2026)",
      publicationStatus: "ECGI Finance Working Paper 1176/2026 · DOI 10.67929/ecgi-fin-1176-2026 · Forthcoming in The Financial Review",
      field: "Corporate governance · Political economy of regulation",
      sourceLabel: "ECGI",
      sourceHref: "https://www.ecgi.global/publications/working-papers/finance-and-the-politics-of-corporate-externalities",
      researchQuestion: "Can investor stewardship and capital allocation reduce harms from corporate activity when those investor actions can also change the political demand for regulation?",
      method: "The paper synthesizes research in finance, corporate governance, and political economy and develops a research agenda. It contrasts representation in shareholder and political decision-making and considers the global reach of capital versus the local reach of regulation. It does not present a new dataset.",
      contribution: "The paper explains why investor action can meet political resistance or prompt a regulatory response: shareholders and voters may represent different interests, and global financial choices can conflict with local priorities. Evaluating stewardship therefore requires considering how regulation may respond.",
      caveat: "This is a conceptual synthesis. It does not estimate how often political responses occur or show that they consistently offset or reinforce investor action.",
      tags: [
        "Shareholder stewardship",
        "Externalities",
        "Policy feedback",
        "Corporate governance"
      ]
    },
    {
      title: "Excess visualization and expert raters' decisions: Evidence from the Dow Jones Sustainability World Index",
      authors: "Rodolphe Durand, Alexandre Madelaine, Luc Paugam, and Hervé Stolowy",
      releaseDate: "10 December 2026",
      publicationStatus: "Strategic Management Journal · Early View research article · DOI 10.1002/smj.70138",
      field: "Corporate disclosure · Sustainability ratings",
      sourceLabel: "Strategic Management Journal",
      sourceHref: "https://doi.org/10.1002/smj.70138",
      researchQuestion: "How is a firm's use of sustainability images relative to its peers associated with its inclusion in a major sustainability index?",
      method: "The authors use image classification on 430,697 images drawn from reports issued by 2,570 firms during 2018–2020. Their regressions compare 684 firm-year observations with similar sustainability performance near the index inclusion threshold; rater interviews inform the proposed mechanisms.",
      contribution: "Heavier use of imagery about nature, biodiversity, and human diversity relative to peers is associated with lower inclusion odds. The association is weaker when firms support their reporting with verifiable commitments or external assurance.",
      caveat: "The comparisons are observational. They do not establish that changing the images changes an inclusion decision or that heavier use of imagery proves greenwashing.",
      tags: [
        "Sustainability disclosure",
        "External assurance",
        "Index inclusion",
        "Image analysis"
      ]
    }
  ],
  methodsInIssue: [
    {
      label: "Experiments and linked credit records",
      description: "The discrimination experiment changes what seller identity can reveal. The Peru study uses linked records to compare monetary transmission across income groups and credit products."
    },
    {
      label: "Calibrated counterfactuals and institutional comparisons",
      description: "The margin paper models a policy trade-off. The corporate mobility paper traces legal and financing conditions in two jurisdictions without estimating how often the same incentives apply elsewhere."
    },
    {
      label: "Disclosure measurement and political feedback",
      description: "The ratings study measures visual reporting and compares firms near the inclusion threshold. The stewardship paper asks what changes when investor actions can also affect the rules firms face."
    }
  ],
  watchlist: [
    "Whether changing the information available to decision-makers is enough to reverse persistent differential treatment.",
    "How credit-product design and firm collateral affect the distribution of monetary and leverage-policy changes.",
    "Whether cross-border incorporation and return moves remain driven by access to capital as local exit markets develop.",
    "Whether external assurance changes rater behavior independently of other differences in disclosure credibility."
  ]
};

export const WEEKLY_REPORT_SCHEDULE = {
  label: "Every Monday · 08:00",
  timezone: "China Standard Time (UTC+8)",
  nextUpdate: "21 December 2026 · 08:00"
};

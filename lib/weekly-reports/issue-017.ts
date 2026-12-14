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
  issue: "Issue 017",
  publishedAt: "9 December 2026",
  period: "Catch-up review window: 1–9 December 2026",
  headline:
    "New research on credit regulation, cartel information sharing, political acquisitions, bankruptcy reform, and Korean corporate governance",
  editorialNote:
    "This issue looks at how legal and market rules change firms' incentives: which loans banks make, what rivals learn about one another, whether firms grow to obtain political support, and how control is organized within firms and insolvency systems.",
  coverageNote:
    "The edition scheduled for 7 December was not published that day. This catch-up issue is dated 9 December and covers 1–9 December, so it includes the full interval after Issue 016 rather than dropping the first two days. Six papers come from four independent sources: NBER and ECGI contribute two each; CEPR and The Journal of Finance contribute one each. The NBER records give December 2026 without an exact day. The listed month is reported as such, not replaced by a discovery date. For ECGI records, the date of series publication is distinguished from the manuscript's recorded revision date. The search also checked IZA, CESifo, BIS, other journal and publisher pages, and author and university repositories.",
  latestResearch: [
    {
      title: "Interest Rate Caps, Corporate Lending, and Bank Market Power: Evidence from Bangladesh",
      authors: "Yusuke Kuroishi, Cameron LaPoint, and Yuhei Miyauchi",
      releaseDate: "December 2026 (NBER does not specify the day)",
      publicationStatus: "NBER Working Paper 36108 · DOI 10.3386/w36108",
      field: "Bank regulation · Corporate credit",
      sourceLabel: "NBER",
      sourceHref: "https://www.nber.org/index.php/papers/w36108",
      researchQuestion:
        "Can a lending-rate cap expand corporate credit when banks have market power?",
      method:
        "The authors use credit registry data and Bangladesh's 2009 lending-rate cap. Their difference-in-differences designs exploit differences in branch lending rates before regulation to compare branches with different exposure to the cap.",
      contribution:
        "The paper estimates that a one-percentage-point rate reduction induced by the cap increased outstanding corporate lending by 36%, through both more loans and larger average balances. It finds no statistically significant increase in measured portfolio risk and no pricing spillovers to other product segments.",
      caveat:
        "The estimate concerns corporate loans, the exposure created by this particular cap, and the structure of the Bangladeshi banking market. It does not show that tighter caps always expand credit or that risks outside the measured portfolio outcomes were unchanged.",
      tags: ["Interest rate caps", "Bank market power", "Corporate lending", "Bangladesh"]
    },
    {
      title: "Do Information Sharing Platforms Facilitate Coordination? Evidence from the Collapse of a Cartel",
      authors: "Robert Clark and Jean-François Houde",
      releaseDate: "December 2026 (NBER does not specify the day)",
      publicationStatus: "NBER Working Paper 36092 · DOI 10.3386/w36092",
      field: "Antitrust enforcement · Information exchange",
      sourceLabel: "NBER",
      sourceHref: "https://www.nber.org/papers/w36092",
      researchQuestion:
        "Can a third party's sales-volume reports help rivals coordinate prices even if the provider does not actively organize the cartel?",
      method:
        "The authors model the role of volume reports alongside direct communication. Using station participation and sales data from Québec gasoline markets, they examine how demand for the reports changed after the Competition Bureau's 2006 investigation disrupted the cartels.",
      contribution:
        "Participation fell by 13 percentage points but did not disappear, consistent with the reports having both coordination and efficiency value. Sales shifted toward neighborhoods where stations stopped sharing, a pattern the authors interpret as consistent with more aggressive pricing.",
      caveat:
        "The evidence concerns a specific cartel episode and reporting service. It does not show that every form of third-party data sharing facilitates collusion or that continued participation isolates the efficiency benefits.",
      tags: ["Cartels", "Information sharing", "Gasoline markets", "Québec"]
    },
    {
      title: "A Theory of Political Acquisitions",
      authors: "Matteo Broso and Tommaso Valletti",
      releaseDate: "6 December 2026",
      publicationStatus: "CEPR Discussion Paper 22253",
      field: "Merger incentives · Political economy",
      sourceLabel: "CEPR",
      sourceHref: "https://cepr.org/publications/dp22253",
      researchQuestion:
        "Can a firm acquire competitors because growing larger changes the political support it expects to receive?",
      method:
        "A dynamic model links acquisitions and lobbying to an incumbent politician's electoral incentives. Larger firms are less likely to face distress in the model, but cause greater political fallout if they do. The paper derives equilibrium behavior rather than estimating it from transaction data.",
      contribution:
        "A firm may acquire a rival to secure political support. The model predicts that neither the support a firm receives as it grows nor the frequency of politically motivated acquisitions as reelection incentives strengthen need move in a single direction.",
      caveat:
        "The result identifies a possible acquisition motive under the model's assumptions. It does not establish that acquisition size or political access is sufficient evidence of that motive in merger review.",
      tags: ["Mergers", "Lobbying", "Political support", "Industrial organization"]
    },
    {
      title: "The Global Diffusion of Chapter 11: Myths and Realities",
      authors: "Aurelio Gurrea-Martínez",
      releaseDate: "3 December 2026 (manuscript revised 2 December 2026)",
      publicationStatus: "ECGI Law Working Paper 983/2026 · DOI 10.67929/ecgi-law-983-2026 · Forthcoming in The American Journal of Comparative Law",
      field: "Corporate insolvency · Comparative law",
      sourceLabel: "ECGI",
      sourceHref: "https://www.ecgi.global/publications/working-papers/the-global-diffusion-of-chapter-11-myths-and-realities",
      researchQuestion:
        "When jurisdictions adopt features associated with US Chapter 11, how far do their insolvency systems actually converge?",
      method:
        "The paper compares insolvency rules and procedures across Asia, Europe, Africa, the Americas, and the Middle East. It distinguishes close copies from adapted rules and examines how each borrowed mechanism fits the local insolvency framework.",
      contribution:
        "The author finds convergence at the level of selected restructuring tools rather than wholesale transplantation. Even where systems borrow several features, the procedures and wider institutional structures in which those tools operate can remain quite different.",
      caveat:
        "The comparison documents legal design and diffusion. It does not estimate whether a borrowed feature improves recoveries, saves more firms, or works in the same way where courts and credit markets differ.",
      tags: ["Chapter 11", "Restructuring", "Legal transplants", "Comparative law"]
    },
    {
      title: "Green Capital Requirements: Prudential Regulation, Credit Allocation, and Climate Policy",
      authors: "Martin Oehmke and Marcus M. Opp",
      releaseDate: "3 December 2026",
      publicationStatus: "The Journal of Finance · First published online · DOI 10.1111/jofi.70104",
      field: "Prudential regulation · Climate finance",
      sourceLabel: "The Journal of Finance",
      sourceHref: "https://doi.org/10.1111/jofi.70104",
      researchQuestion:
        "What happens to credit allocation when supervisors raise bank capital requirements for loans to high-emitting firms?",
      method:
        "A theoretical model of bank lending and capital requirements distinguishes prudential objectives from the goal of reducing carbon externalities. It also considers how bank regulation interacts with a government's ability to commit to future carbon taxation. The results do not come from an estimated bank dataset.",
      contribution:
        "Tighter capital requirements on high-emitting loans can absorb scarce bank capital and reduce clean lending, even when the prudential adjustment is justified by transition risk. In the model, capital rules can also make future environmental policy more credible by changing banks' exposure before that policy is adopted.",
      caveat:
        "The direction and size of any reallocation depend on bank equity, borrower risk, financing alternatives, and the environmental policy regime. This is not an empirical estimate of how a specific capital rule would affect lending or emissions.",
      tags: ["Bank capital", "Credit allocation", "Transition risk", "Climate policy"]
    },
    {
      title: "The Enduring Relevance of the Controlling Minority Shareholder in Korean Corporate Governance",
      authors: "Kon Sik Kim",
      releaseDate: "1 December 2026 (manuscript revised 26 November 2026)",
      publicationStatus: "ECGI Law Working Paper 982/2026 · DOI 10.67929/ecgi-law-982-2026",
      field: "Corporate governance · Controlling shareholders",
      sourceLabel: "ECGI",
      sourceHref: "https://www.ecgi.global/publications/working-papers/the-enduring-relevance-of-the-controlling-minority-shareholder-in",
      researchQuestion:
        "Why has control of Korean business groups by shareholders with comparatively limited cash-flow rights persisted despite conflicts with outside investors?",
      method:
        "The paper uses Korean legal materials, institutional history, and examples of business-group governance to examine the role of the controlling shareholder, or chongsu. It is an institutional analysis rather than a causal estimate from firm-level data.",
      contribution:
        "The author argues that the same concentration of control that permits related-party transactions and other forms of tunneling may also help coordinate group firms and sustain long-term decisions. That trade-off motivates reforms aimed at curbing conflicts without assuming all coordination benefits are dispensable.",
      caveat:
        "The article does not quantify whether benefits outweigh costs for particular groups or establish that concentrated control explains the Korea discount. Its institutional account should not be extrapolated to other ownership systems without comparable evidence.",
      tags: ["Controlling shareholders", "Business groups", "Related-party transactions", "Korea"]
    }
  ],
  methodsInIssue: [
    {
      label: "Regulatory and enforcement episodes",
      description:
        "The Bangladesh paper compares branch exposure to a lending-rate cap. The Québec paper studies the drop in demand for sales reports when coordinated conduct was disrupted."
    },
    {
      label: "Formal models of political and financial incentives",
      description:
        "The merger and bank-capital papers derive indirect effects from models of political support and scarce bank equity. Neither estimates the frequency or size of those effects in actual markets."
    },
    {
      label: "Comparative and institutional legal analysis",
      description:
        "The insolvency paper tracks specific legal mechanisms rather than adoption labels; the Korea paper interprets concentrated control through local laws, institutions, and group structure."
    }
  ],
  watchlist: [
    "Whether lending-rate caps reallocate credit between established borrowers and applicants without existing bank relationships.",
    "How the age and detail of shared sales data affect their competitive value and their usefulness for coordination.",
    "Whether the effects of restructuring tools vary with local court capacity and the rights of creditors.",
    "How bank capital rules interact with nonbank financing and how governance reforms change the balance between coordination and investor protection."
  ]
};

export const WEEKLY_REPORT_SCHEDULE = {
  label: "Every Monday · 08:00",
  timezone: "China Standard Time (UTC+8)",
  nextUpdate: "14 December 2026 · 08:00"
};

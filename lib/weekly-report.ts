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
  issue: "Issue 016",
  publishedAt: "30 November 2026",
  period: "Review window: 24–30 November 2026",
  headline:
    "New research on minimum wages, personalized pricing, merger enforcement, digital antitrust, and the economic effects of Brexit",
  editorialNote:
    "This issue pairs two new journal articles with three discussion or working papers. The entries distinguish evidence from observed decisions and outcomes from implications that depend on a model.",
  coverageNote:
    "This issue covers 24–30 November 2026, the seven days after Issue 015. It includes two CEPR Discussion Papers, one ECB Working Paper, one Journal of Antitrust Enforcement research article, and one Journal of Economic Surveys survey article. The largest source accounts for two of the five entries. Publication dates and paper versions were checked against publisher or institutional records. The candidate search also examined NBER, ECGI, IZA, CESifo, and researcher and working-paper listings. Records that did not establish a release or revision within the window were not dated by their indexing or retrieval date. No extended lookback was needed.",
  latestResearch: [
    {
      title: "Oligopsony and Minimum Wage in Frictional Labor Markets",
      authors: "Pierre Cahuc, Sara Signorelli, Antonin Bergeaud, and Clément Malgouyres",
      releaseDate: "30 November 2026",
      publicationStatus: "CEPR Discussion Paper 22233",
      field: "Labor market power · Wage regulation",
      sourceLabel: "CEPR",
      sourceHref: "https://cepr.org/publications/dp22233",
      researchQuestion:
        "How do employer market power and search frictions interact, and what does that interaction imply for minimum-wage policy?",
      method:
        "The authors estimate a search model on 64,270 French labor markets defined by occupation and commuting zone. In the model, a finite number of heterogeneous firms choose how many vacancies to post, and workers choose where to search.",
      contribution:
        "In the estimated model, eliminating employer market power raises wages and lowers profits but has comparatively small effects on efficiency. Increasing workers' share of the gains from a match produces larger efficiency gains; a uniform wage floor is a blunt instrument for doing so, and its effects vary little with concentration.",
      caveat:
        "These are counterfactuals from a model estimated for France, not direct estimates from a minimum-wage reform. The results do not make employer concentration irrelevant to enforcement or establish that the same wage floor would work in other labor markets.",
      tags: ["Oligopsony", "Minimum wage", "Search frictions", "France"]
    },
    {
      title: "Preference Disclosure, Product Design and Pricing",
      authors: "Nenad Kos and Goonj Mohan",
      releaseDate: "27 November 2026",
      publicationStatus: "CEPR Discussion Paper 22227",
      field: "Consumer protection · Personalized pricing",
      sourceLabel: "CEPR",
      sourceHref: "https://cepr.org/publications/dp22227",
      researchQuestion:
        "When consumers can voluntarily describe their tastes, how do better product matches trade off against more finely targeted prices?",
      method:
        "This theoretical paper uses a disclosure game, not a dataset. Consumers send unverifiable messages to a seller that can tailor both the product and its price. The paper characterizes equilibria under a log-concave distribution of tastes and considers extensions with quality differences and verifiable disclosure.",
      contribution:
        "In the equilibrium that yields the highest expected consumer surplus before tastes are known, everyone buys, but consumers with niche tastes reveal more and obtain better-tailored products at prices no lower than those paid by consumers who disclose less.",
      caveat:
        "The consumer-surplus result compares equilibria under the paper's assumptions. It is not evidence that personalized pricing improves consumer welfare in actual markets or that privacy and data-use costs are negligible.",
      tags: ["Consumer disclosure", "Personalized pricing", "Product design"]
    },
    {
      title: "Synthetic controls meet Lucas! Unifying causal effects and structural decompositions",
      authors: "Luis Herrera, Jakub Mistak, and Emiliano Toni",
      releaseDate: "27 November 2026",
      publicationStatus: "ECB Working Paper 3313",
      field: "Policy evaluation · Trade and institutions",
      sourceLabel: "European Central Bank",
      sourceHref: "https://www.ecb.europa.eu/pub/pdf/scpwps/ecb.wp3313~bef94fc3fa.en.pdf",
      researchQuestion:
        "Can a synthetic-control estimate of a major institutional change be used to separate the channels behind it and assess alternative policy responses?",
      method:
        "The authors construct synthetic benchmarks for UK macroeconomic series around the 2016 Brexit referendum, then fit those gaps within a dynamic stochastic general equilibrium model. The model represents the referendum as an event affecting multiple structural channels.",
      contribution:
        "In the Brexit application, higher trade costs and weaker productivity account for the largest model-implied drags on long-run output; fiscal and monetary responses offset part of the loss. The method separates the estimated historical gap from a structural counterfactual.",
      caveat:
        "The channel contributions and long-run results are model-dependent, not separately identified by the synthetic-control comparison. Their interpretation depends on the donor pool, structural assumptions, and how the referendum and subsequent changes enter the model.",
      tags: ["Synthetic control", "Structural modeling", "Brexit", "Policy evaluation"]
    },
    {
      title: "Illusory convergence: disconnect in global merger control",
      authors: "Kai-Fang (Rebecca) Lin",
      releaseDate: "26 November 2026",
      publicationStatus: "Journal of Antitrust Enforcement · Advance research article · DOI 10.1093/jaenfo/jnag014",
      field: "Merger control · Comparative enforcement",
      sourceLabel: "Oxford Academic",
      sourceHref: "https://academic.oup.com/antitrust/advance-article-abstract/doi/10.1093/jaenfo/jnag014/9136034",
      researchQuestion:
        "Does similarity in merger decisions mean that enforcers pursue the same statutory objectives, or can it conceal gaps between law and practice?",
      method:
        "The article compares the objectives expressed in legislation with those reflected in 59 merger decisions across ten jurisdictions from 2009 to 2023. It uses four measures to characterize gaps between statutory mandates and enforcement reasoning.",
      contribution:
        "The study reports similar reasoning across jurisdictions despite differing statutory goals. In the decisions examined, smaller economies show larger gaps between mandates and reasoning, especially where statutes prescribe social objectives not reflected in the decisions.",
      caveat:
        "The comparison concerns the reasoning visible in the selected decisions. It does not by itself establish that convergence caused the gaps or measure the effects of enforcement on workers, consumers, or other groups.",
      tags: ["Merger control", "Comparative law", "Antitrust enforcement"]
    },
    {
      title: "Antitrust Law and Market Power in the Digital Economy: A Survey of Theory, Evidence, and Policy Design",
      authors: "Zhenjian Wu",
      releaseDate: "25 November 2026",
      publicationStatus: "Journal of Economic Surveys · Survey article, first published online · DOI 10.1111/joes.70197",
      field: "Digital competition · Antitrust remedies",
      sourceLabel: "Wiley",
      sourceHref: "https://doi.org/10.1111/joes.70197",
      researchQuestion:
        "What evidence distinguishes mechanisms of digital market power, and how should enforcers connect that evidence to the choice of remedy?",
      method:
        "A structured narrative review draws on 100 traceable records, including a core set of 22 empirical studies. The survey relates mechanisms such as network effects, defaults, and control of data to observable outcomes and potential remedies.",
      contribution:
        "The author finds stronger evidence around discrete policy or product changes than for claims that require an unobserved innovation counterfactual or assume a data advantage. The article proposes assessing remedies by whether their targets are specific, compliance can be monitored, and mistakes can be reversed at acceptable cost.",
      caveat:
        "The review does not pool causal estimates or establish a uniform ranking of remedies across platforms. Its conclusions depend on the studies selected and the evidence they provide for each mechanism.",
      tags: ["Digital platforms", "Market power", "Antitrust remedies", "Evidence review"]
    }
  ],
  methodsInIssue: [
    {
      label: "Market models and policy counterfactuals",
      description:
        "The wage and pricing papers isolate different mechanisms: one estimates a search model on French labor markets, while the other establishes equilibrium properties without fitting a dataset."
    },
    {
      label: "Synthetic comparisons and structural decomposition",
      description:
        "The Brexit paper uses observed macroeconomic comparisons to discipline a model. Its estimates of individual channels require assumptions beyond those used to construct the synthetic benchmark."
    },
    {
      label: "Comparative coding and structured evidence review",
      description:
        "The merger article compares statutory objectives with decision reasoning. The digital antitrust survey evaluates whether the available studies support particular explanations of market power and proposed remedies."
    }
  ],
  watchlist: [
    "Whether wage-floor effects differ across markets once bargaining power and search frictions are measured separately.",
    "Which forms of consumer disclosure improve matching without imposing disproportionate price or privacy costs.",
    "Whether merger decisions explain departures from statutory objectives and whether digital remedies are evaluated against observable compliance and competition measures.",
    "How sensitive the Brexit decomposition is to alternative donor pools and structural restrictions."
  ]
};

export const WEEKLY_REPORT_SCHEDULE = {
  label: "Every Monday · 08:00",
  timezone: "China Standard Time (UTC+8)",
  nextUpdate: "7 December 2026 · 08:00"
};

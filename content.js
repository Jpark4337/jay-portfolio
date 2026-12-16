/*
 * ─────────────────────────────────────────────────────────────
 *  content.js — EVERYTHING on the site lives here.
 *  Edit text, add a job, swap a photo: change this file, save,
 *  refresh. You never need to touch index.html or app.js.
 *
 *  Tips
 *  • Text fields accept a little inline HTML (<em>, <a>, <strong>).
 *  • To hide a section, delete its block or set `hidden: true`.
 *  • Photos go in /images/gallery/. Put the file name in `src`.
 *    Leave `src: ""` to show a placeholder tile instead.
 * ─────────────────────────────────────────────────────────────
 */

window.SITE = {
  // ── Basics ─────────────────────────────────────────────────
  name: "Jay Park",
  role: "Biochemistry student & researcher",
  blurb: "Honours Biochemistry at UBC, graduating 2027.",
  location: "Vancouver, BC",
  email: "jihoonpark4337@gmail.com",

  // Big line at the top of the page. Wrap the highlighted part in <em>.
  headline: "I study what happens when proteins go wrong, and <em>how to turn that into medicine</em>.",

  // Small "Now" list in the sidebar. Keep it to 2–4 lines.
  now: [
    "Directed study, Dr. Li Lab",
    "Literature research, UBC Oceans & Fisheries",
    "Building K2 Bouldering",
  ],

  links: [
    { label: "GitHub", href: "https://github.com/Jpark4337" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jihoonjaypark/" },
    { label: "Email", href: "mailto:jihoonpark4337@gmail.com" },
  ],

  // Buttons under the nav. Drop a resume.pdf in the project root and
  // set `href: "/resume.pdf"`. Leave href empty to hide the button.
  buttons: [
    { label: "Resume", href: "" },
  ],

  // ── About ──────────────────────────────────────────────────
  about: [
    "I'm a fourth-year Honours Biochemistry student at UBC, working where biochemistry, pharmaceutical science and data meet.",
    "So far that's meant chasing misfolded prions in elk at the University of Calgary, studying p53 stabilizers in lymphoma, formulating drug-delivery gels and lipid nanoparticles, and helping build <a href=\"#projects\">K2</a>, a climbing app with real users.",
  ],

  // Shown under About as small grouped chips.
  toolkit: [
    { group: "Wet lab", items: ["RT-QuIC", "PMCA", "Western blot", "SDS-PAGE", "Hydrogel & LNP formulation", "Soil & GHG sampling"] },
    { group: "Analytical", items: ["NMR", "UPLC", "Mass spectrometry", "NanoDrop"] },
    { group: "Data", items: ["Python", "R", "SQLite", "Jupyter"] },
  ],

  // ── Off the clock (photo gallery) ─────────────────────────
  offTheClock: {
    intro: "When I'm not in the lab I'm usually on a bouldering wall, or out somewhere with a camera.",
    // size: "wide" | "tall" | "" (normal). Mix them for a collage feel.
    photos: [
      { src: "bouldering.jpg", caption: "Bouldering", size: "tall" },
      { src: "swift-current-fieldwork.jpg", caption: "Swift Current fieldwork", size: "tall" },
      { src: "hiking.jpg", caption: "Hiking", size: "tall" },
      { src: "murc-poster.jpg", caption: "MURC 2026 poster", size: "wide" },
      { src: "at-the-bench.jpg", caption: "At the bench", size: "" },
      { src: "calgary-coop.jpg", caption: "Calgary, co-op term", size: "" },
    ],
    note: "", // optional caption under the photos
  },

  // ── Experience ─────────────────────────────────────────────
  // The three switches above the list. `id` must match each job's `field`.
  // `default: true` picks which one is selected when the page opens.
  experienceFields: [
    { id: "science", label: "Science", note: "Labs, fieldwork & research", default: true },
    { id: "marketing", label: "Marketing", note: "Growth, product & outreach" },
    { id: "community", label: "Community", note: "Teaching & leadership" },
  ],

  // Every job, newest first. `field` decides which switch shows it.
  // `logo`: a file in images/logos/ (square works best). Without one, initials are shown.
  // `logoFill: true` lets a logo with its own background fill the whole square.
  // Science jobs can have a `question`: the green italic line on top.
  experience: [
    {
      field: "science",
      when: "Sep 2026 – Present",
      question: "How can we deliver drugs more effectively?",
      title: "Directed Study, Dr. Li Lab",
      org: "UBC Faculty of Pharmaceutical Sciences",
      logo: "ubc.png",
      logoFill: true,
      text: "Back in the pharmaceutical sciences labs for my final year, continuing formulation and delivery work.",
      tags: ["Formulation"],
    },
    {
      field: "science",
      when: "Sep 2026 – Present",
      question: "What does the literature say about ecosystem models?",
      title: "Literature Database Research Assistant",
      org: "UBC Institute for the Oceans and Fisheries",
      logo: "ubc.png",
      logoFill: true,
      text: "Running systematic searches for publications that apply or review the Ecopath with Ecosim (EwE) ecosystem-modelling framework.",
      tags: ["Systematic review", "Google Scholar"],
    },
    {
      field: "science",
      when: "Feb 2026 – Jun 2026",
      question: "Which ingredients are actually in that product?",
      title: "Cosmetic Science Research & Data Science Intern",
      org: "Think Dirty",
      logo: "thinkdirty.png",
      logoFill: true,
      detail: "Part-time · Remote",
      text: "Analyzed cosmetic product and ingredient data to improve taxonomy alignment and categorization, making products easier to search and discover.",
      tags: ["Python", "SQLite", "Data analysis"],
    },
    {
      field: "science",
      when: "Jan 2026 – Sep 2026",
      question: "Can we detect prion disease well enough to test a vaccine?",
      title: "Undergraduate Researcher, Gilch Prion Lab",
      org: "University of Calgary",
      logo: "ucalgary.png",
      detail: "Co-op",
      text: "Detected and characterized chronic wasting disease (CWD) prions in elk samples to help evaluate vaccine efficacy.",
      tags: ["RT-QuIC", "PMCA", "Western blot", "SDS-PAGE"],
    },
    {
      field: "science",
      when: "Oct 2025 – Apr 2026",
      question: "Can restoring p53 slow an aggressive lymphoma?",
      title: "URO / REX Mentee Researcher",
      org: "UBC Undergraduate Research Opportunities",
      logo: "uro.png",
      logoFill: true,
      text: "Studied how pharmacological p53 stabilizers (MDM2 inhibition) reduce proliferation in MCD-subtype diffuse large B-cell lymphoma. Presented a poster at MURC 2026.",
      tags: ["Literature review", "Poster · MURC 2026"],
    },
    {
      field: "science",
      when: "Sep 2025 – Dec 2025",
      question: "How do fertilizer and climate shape yield and emissions?",
      title: "Research Assistant",
      org: "Agriculture and Agri-Food Canada",
      logo: "aafc.png",
      detail: "Co-op · Swift Current, SK",
      text: "Collected soil and greenhouse-gas samples to evaluate fertilizer efficiency, and ran a systematic literature review on how soil and climate affect fertilizer efficiency.",
      tags: ["Soil sampling", "GHG sampling"],
    },
    {
      field: "science",
      when: "Jul 2025 – Sep 2025",
      question: "How do we get a drug where it needs to go?",
      title: "Undergraduate Research Assistant, Li Lab",
      org: "UBC Faculty of Pharmaceutical Sciences",
      logo: "ubc.png",
      logoFill: true,
      text: "Formulated thermo-sensitive gels and microbeads for cell-therapy and oral delivery, plus lipid nanoparticles for cancer therapy. Characterized them using NanoDrop, NMR, UPLC and mass spectrometry.",
      tags: ["LNPs", "NMR", "UPLC", "Mass spec"],
    },
    {
      field: "marketing",
      when: "Jul 2026 – Present",
      title: "Growth Team",
      org: "Intern Insider",
      logo: "interninsider.png",
      detail: "Part-time · Hybrid",
      text: "Reaching out to creators and running Intern Insider's user-generated-content marketing project.",
      tags: ["Creator outreach", "UGC marketing"],
    },
    {
      field: "marketing",
      when: "May 2026 – Present",
      title: "Management & Marketing",
      org: "K2 Bouldering",
      logo: "k2.png",
      logoFill: true,
      detail: "Vancouver",
      text: "Project management, marketing and communications for K2, from beta sign-ups through the August 2026 launch. Grew it from a few friends to 100+ climbers and set up a collaboration with UBC's BirdCoop gym.",
      tags: ["Project management", "Launch comms", "Gym partnerships"],
    },
    {
      field: "community",
      when: "Dec 2022 – Apr 2023",
      title: "Teaching Assistant",
      org: "UBC Okanagan",
      logo: "ubc.png",
      logoFill: true,
      detail: "Part-time · Kelowna",
      text: "Supported students in tutorials, answering questions and keeping sessions engaging.",
      tags: ["Teaching"],
    },
    {
      field: "community",
      when: "Sep 2021 – Sep 2022",
      title: "International Student Orientation Leader",
      org: "Community Development Council Durham",
      logo: "cdcd.png",
      detail: "Oshawa, ON",
      text: "Helped international students adjust socially and culturally to life in Canada through the NOW Program.",
      tags: ["Leadership", "Community"],
    },
  ],

  // ── Projects ───────────────────────────────────────────────
  // Each project gets its own page at /projects/<slug>.
  //   links:      buttons at the top (website, GitHub…)
  //   shots:      screenshots in images/projects/<slug>/, e.g. { src: "feed.png", caption: "…" }
  //   why/about:  paragraphs. highlights: bullet points. Leave any of them empty to hide that part.
  projects: [
    {
      slug: "k2",
      name: "K2 Bouldering",
      role: "Management & Marketing",
      text: "A climbing log for boulderers: track sessions, sends and projects, see your progress, and plan sessions with friends. I lead management and marketing, and grew K2 from a few friends to 100+ climbers. Launched August 2026.",
      tags: ["Management", "Marketing", "Partnerships"],
      featured: true,
      links: [
        { label: "k2bouldering.com", href: "https://k2bouldering.com" },
        { label: "Instagram", href: "https://www.instagram.com/k2bouldering/" },
        { label: "View on GitHub", href: "https://github.com/maplesyrup-0606/K2" },
      ],
      shots: [
        { src: "feed.jpg", caption: "The feed: each card is one climber's day at the gym." },
        { src: "profile.jpg", caption: "A profile: one tile per session." },
        { src: "progress.jpg", caption: "Progress: totals and sends by grade." },
      ],
      why: [],
      about: [],
      highlights: [
        "Grew K2 from a small group of friends to 100+ climbers.",
        "Set up a collaboration with UBC's BirdCoop climbing gym.",
        "Actively building partnerships with other climbing gyms.",
        "Lead project management, marketing and launch communications. Launched August 2026.",
      ],
    },
    {
      slug: "cosmetic-ingredient-ranker",
      name: "Cosmetic Ingredient Ranker",
      role: "Solo project",
      text: "A tool that scores how safe a cosmetic product is from its ingredient list, so anyone can check a product before they buy it. Ran it on 1,472 skincare products.",
      tags: ["Python", "SQLite", "Data"],
      links: [
        { label: "View on GitHub", href: "https://github.com/Jpark4337/Think_Dirty_Cosmetic_Ingredeint_Ranker" },
      ],
      shots: [
        { src: "ranked-output.jpg", caption: "Output: every product with its ingredients and a safety rank (0 = safest).", wide: true },
      ],
      why: [
        "Ingredient lists on skincare are long and hard to read, and most people have no way to tell whether a product contains something worth avoiding. I built this tool before joining Think Dirty, an app that rates beauty products, to show their CEO that I could build the core of an ingredient-based rating tool on my own. I later joined Think Dirty as a part-time cosmetic science and data science intern.",
      ],
      about: [
        "The tool reads products and their ingredient lists from a SQLite database built from a public Kaggle skincare dataset: moisturizers, cleansers, face masks, treatments, eye creams and sunscreens.",
        "Each tracked ingredient has a hazard score informed by published toxicity information, from 0 for water up to 7 for a known carcinogen like toluene. Irritants, possible neurotoxins and hormone disruptors such as parabens fall in between. A product takes the score of its riskiest ingredient, capped at 8, so a single concerning ingredient is never averaged away. The ranks are written back to the database and exported as a CSV anyone can browse.",
      ],
      highlights: [
        "Scored 1,472 skincare products across 6 categories from their ingredient lists.",
        "Built the pipeline in Python and SQLite: read products, split ingredient lists, score, write ranks back.",
        "Used worst-ingredient scoring, so one concerning ingredient can't hide behind many harmless ones.",
        "Designed so the ingredient table can grow: add an ingredient and its score, and every product is re-ranked.",
      ],
    },
    {
      slug: "angina-classifier",
      name: "Exercise-Induced Angina Classifier",
      role: "DSCI 100 group project",
      text: "A k-nearest-neighbours model that predicts exercise-induced angina from age and maximum heart rate, with 77% accuracy on held-out patients.",
      tags: ["R", "tidymodels", "Classification"],
      links: [
        { label: "View on GitHub", href: "https://github.com/Jpark4337/dsci-100-group-project" },
      ],
      shots: [
        { src: "correlation.png", caption: "Correlation matrix used to pick the two predictors." },
        { src: "scatter.png", caption: "Age vs maximum heart rate, coloured by diagnosis." },
        { src: "k-accuracy.png", caption: "10-fold cross-validation: accuracy for each k. Best at k = 25.", wide: true },
      ],
      whyLabel: "The question",
      why: [
        "Exercise-induced angina is chest pain that only shows up when the heart is working hard. We asked: can you predict whether someone will experience it from just two easy measurements, their age and their maximum heart rate?",
      ],
      about: [
        "A three-person group project for UBC's DSCI 100, using 297 patient records from the UCI Cleveland Heart Disease dataset. We used a correlation matrix and pair plots to choose age and maximum heart rate as predictors, standardized both so neither dominated the distance calculation, and split the data 75/25 into training and test sets.",
        "We tuned the number of neighbours with 10-fold cross-validation, settled on k = 25, and evaluated the final model on the untouched test set. The two classes overlap a lot, so 77% is about what the data allows. The next step would be adding stronger predictors.",
      ],
      highlights: [
        "Built a k-nearest-neighbours classifier in R with tidymodels.",
        "Picked predictors with a correlation matrix: age and maximum heart rate.",
        "Tuned k with 10-fold cross-validation (best k = 25).",
        "77.3% accuracy on the held-out test set. Flagged false negatives (18 of 76 predictions) as the costliest error in a medical setting.",
      ],
    },
  ],

  // ── Education ──────────────────────────────────────────────
  education: [
    { when: "2023 – 27", title: "B.Sc. Honours Biochemistry", org: "University of British Columbia, Vancouver" },
    { when: "2022 – 23", title: "Honours Biochemistry (first year)", org: "University of British Columbia, Okanagan" },
  ],

  // ── Contact (bottom of page) ──────────────────────────────
  contact: {
    heading: "Say hello.",
    text: "Open to research positions, collaborations, or just a chat about science and climbing.",
  },

  footer: "Set in Playfair Display, Lora and IBM Plex Mono.",
};

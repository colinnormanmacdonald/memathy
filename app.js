const appName = "Numera";
const gradeLabels = ["K", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

const strandVisualProfiles = {
  number: {
    label: "Number",
    glyph: "123",
    mascot: "Nova",
    line: "Nova helps you build number sense with quick models.",
    primary: "#2bf2ff",
    secondary: "#bbff35",
    accent: "#103a56"
  },
  algebra: {
    label: "Algebra",
    glyph: "x+y",
    mascot: "Cipher",
    line: "Cipher breaks equations into clear, calm steps.",
    primary: "#ff57bb",
    secondary: "#ffcf67",
    accent: "#4a1a52"
  },
  patterns: {
    label: "Patterns and Relations",
    glyph: "AB",
    mascot: "Pulse",
    line: "Pulse spots rules fast and turns them into formulas.",
    primary: "#9b7dff",
    secondary: "#2bf2ff",
    accent: "#2a2255"
  },
  geometry: {
    label: "Geometry and Shape",
    glyph: "[]",
    mascot: "Vertex",
    line: "Vertex shows shape ideas with visual clues.",
    primary: "#66fbb0",
    secondary: "#2bf2ff",
    accent: "#133d42"
  },
  measurement: {
    label: "Measurement",
    glyph: "cm",
    mascot: "Scale",
    line: "Scale helps compare, measure, and estimate with confidence.",
    primary: "#ffd264",
    secondary: "#ff9f2e",
    accent: "#5a3510"
  },
  stats: {
    label: "Statistics and Probability",
    glyph: "bar",
    mascot: "Orbit",
    line: "Orbit makes data and probability easy to read.",
    primary: "#63a9ff",
    secondary: "#bbff35",
    accent: "#18355d"
  },
  general: {
    label: "Math",
    glyph: "sum",
    mascot: "Spark",
    line: "Spark supports every strand with friendly coaching.",
    primary: "#2bf2ff",
    secondary: "#ff57bb",
    accent: "#18355d"
  }
};

const gradeCelebrationProfiles = {
  0: {
    mascot: "Sprout Pup",
    vibe: "Play Path",
    headline: "You did it! Bright thinking!",
    primary: "#62efff",
    secondary: "#ffe27c",
    accent: "#8fff8a",
    shade: "#164a5c",
    outfit: "#7f8dff",
    motif: "stars",
    affirmations: ["You did it! Bright thinking!", "Amazing work! You solved it!", "Great job! Your math brain is shining!"],
    retryPrompts: ["Nice try! We can solve it together.", "You are learning fast. Let us fix it one step at a time."]
  },
  1: {
    mascot: "Comet Koala",
    vibe: "Quest Crew",
    headline: "Yes! You nailed that one!",
    primary: "#6fe9ff",
    secondary: "#ffd36b",
    accent: "#ff8aca",
    shade: "#20485f",
    outfit: "#59b0ff",
    motif: "dots",
    affirmations: ["Yes! You nailed that one!", "Awesome solve! Keep that momentum!", "Great answer! You are getting stronger!"],
    retryPrompts: ["Good effort! Let us try that together.", "You are close. Let us take the next step together."]
  },
  2: {
    mascot: "Pixel Panda",
    vibe: "Builder Mode",
    headline: "Great strategy! You got it!",
    primary: "#7ef2ff",
    secondary: "#ffcf73",
    accent: "#8bd3ff",
    shade: "#26405a",
    outfit: "#69d8a5",
    motif: "blocks",
    affirmations: ["Great strategy! You got it!", "Strong work! That answer is correct!", "Nice solve! Keep building your skills!"],
    retryPrompts: ["Great try. Let us rebuild this step by step.", "You are almost there. Let us check one step together."]
  },
  3: {
    mascot: "Quest Fox",
    vibe: "Adventure Lab",
    headline: "Excellent move! Correct!",
    primary: "#7ed0ff",
    secondary: "#ffd868",
    accent: "#9effd5",
    shade: "#1f4468",
    outfit: "#5fa8ff",
    motif: "chevrons",
    affirmations: ["Excellent move! Correct!", "Big win! Your thinking was clear.", "Great solve! Keep that focus!"],
    retryPrompts: ["Solid effort. Let us tackle it with the coach.", "You are close. We will break it into simple steps."]
  },
  4: {
    mascot: "Turbo Tiger",
    tigerStyle: "classic",
    vibe: "Creator Club",
    headline: "Strong solve! You crushed it!",
    primary: "#74d6ff",
    secondary: "#ffd064",
    accent: "#ffa0d4",
    shade: "#243f62",
    outfit: "#6e89ff",
    motif: "bands",
    affirmations: ["Strong solve! You crushed it!", "Great thinking! Correct answer.", "Nice work! Your strategy paid off."],
    retryPrompts: ["Good attempt. Let us tune your steps and retry.", "You are growing. Let us walk through this together."]
  },
  5: {
    mascot: "Kickflip Kai",
    vibe: "Skate Squad",
    headline: "Clean solve. That was smooth.",
    primary: "#8fc9ff",
    secondary: "#ffcc6e",
    accent: "#9ef6ff",
    shade: "#273862",
    outfit: "#64c8ff",
    motif: "grid",
    affirmations: ["Great work. You solved that well.", "Nice job. Your thinking is getting stronger.", "Excellent effort. Keep going."],
    retryPrompts: ["Good try. Let us tighten your method.", "Close one. We can fix this in two moves."]
  },
  6: {
    mascot: "Aiko Flux",
    vibe: "Neon Skate Crew",
    headline: "Great solve. On point.",
    primary: "#91b9ff",
    secondary: "#ffd073",
    accent: "#a8ffcb",
    shade: "#2d3458",
    outfit: "#6ad6c0",
    motif: "rings",
    affirmations: ["Great work. You got it right.", "Excellent accuracy. Keep growing.", "Strong thinking. Nice solve."],
    retryPrompts: ["Good effort. Let us sharpen this with one clear model.", "You are close. One fix and you are there."]
  },
  7: {
    mascot: "Rin Vortex",
    vibe: "Street Vector",
    headline: "Solid work. Correct.",
    primary: "#8eaefb",
    secondary: "#ffd27f",
    accent: "#c2a8ff",
    shade: "#302d58",
    outfit: "#7c90ff",
    motif: "slashes",
    affirmations: ["Great work. Correct answer.", "Sharp thinking. You are improving.", "Excellent job. Your process was clear."],
    retryPrompts: ["Nice try. Let us refine one step and retry.", "You are not far off. Let us correct the path together."]
  },
  8: {
    mascot: "Kairo Drift",
    vibe: "Blade Run",
    headline: "Sharp solve. Nailed it.",
    primary: "#8fa8ff",
    secondary: "#ffc774",
    accent: "#9ef2ff",
    shade: "#33305b",
    outfit: "#5fb7ff",
    motif: "bars",
    affirmations: ["Great solve. You got it.", "Great precision. Correct answer.", "Excellent work. Keep building your confidence."],
    retryPrompts: ["Good attempt. Let us isolate the key step.", "You are close. We will correct this quickly together."]
  },
  9: {
    mascot: "Sora Apex",
    vibe: "Summit Ride",
    headline: "Excellent reasoning. Correct.",
    primary: "#9ea6ff",
    secondary: "#ffd28a",
    accent: "#8ef1ff",
    shade: "#312d52",
    outfit: "#648df5",
    motif: "triangles",
    affirmations: ["Excellent reasoning. Correct answer.", "Strong precision. Great solve.", "Excellent work. Keep going, you are improving every step."],
    retryPrompts: ["Solid attempt. Let us tighten the logic and retry.", "You are close. We will fix the key step and move on."]
  }
};

const voiceAvatarProfiles = {
  mentor: {
    label: "Mentor Luna",
    bg1: "#1f2d7a",
    bg2: "#2a1961",
    frame: "#80d8ff",
    aura: "#1e2f7b",
    skin: "#ffdec6",
    hair: "#3a2a72",
    eye: "#2b2f52",
    nose: "#f4c2b2",
    mouth: "#8f2a42",
    shirt: "#00b9e5",
    glow: "#8bf0ff"
  },
  explorer: {
    label: "Explorer Nia",
    bg1: "#123c72",
    bg2: "#1f2660",
    frame: "#7ff5c8",
    aura: "#103f74",
    skin: "#f8cfb8",
    hair: "#274065",
    eye: "#203056",
    nose: "#ebb99f",
    mouth: "#883957",
    shirt: "#2dd2a6",
    glow: "#9effdd"
  },
  spark: {
    label: "Spark Nova",
    bg1: "#44216f",
    bg2: "#2a155b",
    frame: "#ffd36c",
    aura: "#4a2e7f",
    skin: "#ffd9bd",
    hair: "#ff7c8f",
    eye: "#3a2756",
    nose: "#f2bfa3",
    mouth: "#8a3153",
    shirt: "#ffb347",
    glow: "#ffe5ad"
  },
  guide: {
    label: "Guide Sol",
    bg1: "#1d3d53",
    bg2: "#18334a",
    frame: "#86e9ff",
    aura: "#214965",
    skin: "#f3c9aa",
    hair: "#2d2b4b",
    eye: "#263255",
    nose: "#e9b695",
    mouth: "#7f3049",
    shirt: "#51c4ff",
    glow: "#aee9ff"
  }
};

const curriculum = {
  0: [
    { id: "K-N1", strand: "Number", desc: "Represent, compare, and compose quantities from 0 to 10." },
    { id: "K-N2", strand: "Number", desc: "Subitize small sets and connect quantities to numerals." },
    { id: "K-PR1", strand: "Patterns and Relationships", desc: "Identify and extend repeating patterns with objects and sounds." },
    { id: "K-M1", strand: "Measurement", desc: "Compare attributes such as length, mass, and capacity using everyday language." },
    { id: "K-G1", strand: "Geometry", desc: "Describe familiar 2D shapes, 3D objects, and positional words." },
    { id: "K-SP1", strand: "Statistics and Probability", desc: "Sort and count simple classroom data sets." }
  ],
  1: [
    { id: "1-N1", strand: "Number", desc: "Understand quantity and place value to 100." },
    { id: "1-N2", strand: "Number", desc: "Add and subtract within 20 using strategies and models." },
    { id: "1-PR1", strand: "Patterns and Relationships", desc: "Use simple equations with unknowns to represent relationships." },
    { id: "1-M1", strand: "Measurement", desc: "Estimate and measure length and time with informal and standard units." },
    { id: "1-G1", strand: "Geometry", desc: "Compose and decompose shapes, and describe location and movement." },
    { id: "1-SP1", strand: "Statistics and Probability", desc: "Collect, organize, and interpret simple data displays." }
  ],
  2: [
    { id: "2-N1", strand: "Number", desc: "Represent and compare numbers to 100 using place value." },
    { id: "2-N2", strand: "Number", desc: "Fluently add and subtract within 100." },
    { id: "2-PR1", strand: "Patterns and Relationships", desc: "Describe patterns and solve for unknown numbers in equations." },
    { id: "2-M1", strand: "Measurement", desc: "Measure and compare length, mass, and capacity." },
    { id: "2-G1", strand: "Geometry", desc: "Sort and describe polygons, prisms, and transformations." },
    { id: "2-SP1", strand: "Statistics and Probability", desc: "Read and create picture and bar graphs for one-variable data." }
  ],
  3: [
    { id: "3-N1", strand: "Number", desc: "Use place value and operations with numbers to 1 000." },
    { id: "3-N2", strand: "Number", desc: "Develop multiplication and division understanding with equal groups." },
    { id: "3-PR1", strand: "Patterns and Relationships", desc: "Represent and solve one-step equations with unknown values." },
    { id: "3-M1", strand: "Measurement", desc: "Solve perimeter, elapsed time, and measurement problems." },
    { id: "3-G1", strand: "Geometry", desc: "Identify, compare, and classify polygons and angles." },
    { id: "3-SP1", strand: "Statistics and Probability", desc: "Interpret and compare data represented in tables and graphs." }
  ],
  4: [
    { id: "4-N1", strand: "Number", desc: "Use multiplication and division strategies with larger numbers." },
    { id: "4-N2", strand: "Number", desc: "Add and subtract whole numbers and decimals within 10 000." },
    { id: "4-PR1", strand: "Patterns and Relationships", desc: "Represent patterns with rules, tables, and equations." },
    { id: "4-M1", strand: "Measurement", desc: "Determine area and perimeter in real contexts." },
    { id: "4-G1", strand: "Geometry", desc: "Classify triangles and quadrilaterals and measure angles." },
    { id: "4-SP1", strand: "Statistics and Probability", desc: "Analyze and interpret data displays." }
  ],
  5: [
    { id: "5-N1", strand: "Number", desc: "Add and subtract whole numbers and decimals in authentic contexts." },
    { id: "5-N2", strand: "Number", desc: "Multiply multi-digit whole numbers and add/subtract fractions with common denominators." },
    { id: "5-PR1", strand: "Patterns and Relationships", desc: "Use expressions and coordinate grids to model patterns." },
    { id: "5-M1", strand: "Measurement", desc: "Determine area and perimeter in real-world contexts." },
    { id: "5-G1", strand: "Geometry", desc: "Apply geometric transformations and properties of 2D figures." },
    { id: "5-SP1", strand: "Statistics and Probability", desc: "Collect, represent, and interpret data displays." }
  ],
  6: [
    { id: "6-N1", strand: "Number", desc: "Operate with whole numbers, decimals, and fractions in context." },
    { id: "6-A1", strand: "Algebra", desc: "Evaluate and simplify expressions using order of operations and properties." },
    { id: "6-A2", strand: "Algebra", desc: "Solve one-step equations and reason with variables." },
    { id: "6-M1", strand: "Measurement", desc: "Solve problems involving area and volume." },
    { id: "6-G1", strand: "Geometry", desc: "Reason with angles, triangles, quadrilaterals, and nets." },
    { id: "6-SP1", strand: "Statistics and Probability", desc: "Analyze data displays and compare experimental and theoretical probability." }
  ],
  7: [
    { id: "7-N1", strand: "Number", desc: "Operate with integers and fractions." },
    { id: "7-A1", strand: "Algebra", desc: "Simplify algebraic expressions and evaluate formulas." },
    { id: "7-A2", strand: "Algebra", desc: "Solve linear equations and interpret solutions." },
    { id: "7-M1", strand: "Measurement", desc: "Solve area and volume problems, including circles, prisms, and cylinders." },
    { id: "7-G1", strand: "Geometry", desc: "Apply geometric relationships for area, perimeter, angles, and right-triangle reasoning." },
    { id: "7-SP1", strand: "Statistics and Probability", desc: "Represent data and compare theoretical and experimental probability." }
  ],
  8: [
    { id: "8-N1", strand: "Number", desc: "Use proportional reasoning with rational numbers and percents." },
    { id: "8-A1", strand: "Algebra", desc: "Model and graph linear relations in multiple representations." },
    { id: "8-A2", strand: "Algebra", desc: "Solve equations and inequalities with one variable." },
    { id: "8-M1", strand: "Measurement", desc: "Determine area, surface area, and volume of prisms and cylinders." },
    { id: "8-G1", strand: "Geometry", desc: "Apply the Pythagorean relationship and angle properties." },
    { id: "8-SP1", strand: "Statistics and Probability", desc: "Analyze scatter plots, two-way tables, and probability models." }
  ],
  9: [
    { id: "9-N1", strand: "Number", desc: "Operate with powers, radicals, and rational numbers." },
    { id: "9-N2", strand: "Number", desc: "Represent and compare numbers in scientific notation." },
    { id: "9-PR1", strand: "Patterns and Relations", desc: "Model linear relations and analyze slope and intercepts." },
    { id: "9-PR2", strand: "Patterns and Relations", desc: "Solve linear equations and inequalities and justify steps." },
    { id: "9-SS1", strand: "Shape and Space", desc: "Apply geometry and measurement to composite figures." },
    { id: "9-SP1", strand: "Statistics and Probability", desc: "Analyze data, sampling, and multi-step probability events." }
  ]
};

const outcomeSourceNote =
  "Visual models in this app are original, Alberta-aligned diagrams based on official curriculum snapshots and PAT-style visual formats (tables, graphs, number lines, coordinate grids, and shape models).";

const curriculumSources = [
  { label: "Alberta Mathematics Curriculum (official)", url: "https://www.alberta.ca/curriculum-mathematics" },
  { label: "Alberta Curriculum by Subject (official)", url: "https://www.alberta.ca/curriculum-by-subject" },
  { label: "Provincial Achievement Tests portal (official)", url: "https://www.alberta.ca/provincial-achievement-tests" },
  {
    label: "Grade 6 Mathematics Subject Bulletin 2025-2026 (official)",
    url: "https://www.alberta.ca/system/files/custom_downloaded_images/edc-math-6-subject-bulletin.pdf"
  },
  {
    label: "Grade 9 Mathematics Subject Bulletin 2025-2026 (official)",
    url: "https://www.alberta.ca/system/files/custom_downloaded_images/edc-math-9-subject-bulletin.pdf"
  },
  {
    label: "Grade 9 Mathematics Released Materials 2019 (official)",
    url: "https://www.alberta.ca/system/files/custom_downloaded_images/ed-06-math9-part-a-%2520released-goa-signoff.pdf"
  },
  {
    label: "Grade 9 Mathematics Released Items 2015 (official)",
    url: "https://www.alberta.ca/system/files/custom_downloaded_images/edc-pat-math9-released-items-2015.pdf"
  },
  {
    label: "Grade 9 Mathematics Released Items 2013 (official)",
    url: "https://www.alberta.ca/system/files/custom_downloaded_images/edc-pat-math9-released-items-2013.pdf"
  },
  { label: "new LearnAlberta (official)", url: "https://new.learnalberta.ca" }
];

const patSources = {
  6: [
    {
      label: "Grade 6 Math Released Materials (2019-2020)",
      url: "https://publications.education.alberta.ca/assessment/actapg/released-materials/2019-2020/grade-6-mathematics/"
    },
    {
      label: "Grade 6 Math Released Materials (2015-2016)",
      url: "https://publications.education.alberta.ca/assessment/actapg/released-materials/2015-2016/grade-6-mathematics/"
    },
    {
      label: "Grade 6 Math Released Materials (2013-2014)",
      url: "https://publications.education.alberta.ca/assessment/actapg/released-materials/2013-2014/grade-6-mathematics/"
    },
    { label: "Grade 6 Subject Bulletin (2025-2026)", url: "https://www.alberta.ca/system/files/edc-grade-6-subject-bulletin.pdf" }
  ],
  9: [
    {
      label: "Grade 9 Math Released Materials (2019-2020)",
      url: "https://publications.education.alberta.ca/assessment/actapg/released-materials/2019-2020/grade-9-mathematics/"
    },
    {
      label: "Grade 9 Math Released Materials (2015-2016)",
      url: "https://publications.education.alberta.ca/assessment/actapg/released-materials/2015-2016/grade-9-mathematics/"
    },
    {
      label: "Grade 9 Math Released Materials (2013-2014)",
      url: "https://publications.education.alberta.ca/assessment/actapg/released-materials/2013-2014/grade-9-mathematics/"
    },
    { label: "Grade 9 Subject Bulletin (2025-2026)", url: "https://www.alberta.ca/system/files/edc-grade-9-subject-bulletin.pdf" }
  ],
  12: {
    common: [
      { label: "Diploma Exams program overview (official)", url: "https://www.alberta.ca/diploma-exams-overview" },
      { label: "Diploma Exams schedules and administration (official)", url: "https://www.alberta.ca/diploma-exams" }
    ],
    "30-1": [
      { label: "Mathematics 30-1 Information Bulletin (official)", url: "https://www.alberta.ca/system/files/edc-math-30-1-information-bulletin.pdf" },
      { label: "Mathematics 30-1 exemplars and released materials (official)", url: "https://publications.education.alberta.ca/assessment/diploma-exam-mathematics-30-1/" }
    ],
    "30-2": [
      { label: "Mathematics 30-2 Information Bulletin (official)", url: "https://www.alberta.ca/system/files/edc-math-30-2-information-bulletin.pdf" },
      { label: "Mathematics 30-2 exemplars and released materials (official)", url: "https://publications.education.alberta.ca/assessment/diploma-exam-mathematics-30-2/" }
    ]
  },
  shared: [
    { label: "Provincial Achievement Tests portal", url: "https://www.alberta.ca/provincial-achievement-tests" },
    { label: "Diploma Exams portal", url: "https://www.alberta.ca/diploma-exams-overview" },
    { label: "Quest A+ practice tests", url: "https://questaplus.alberta.ca/" },
    { label: "ABED digital practice tests", url: "https://abed.vretta.com/" }
  ]
};

const learnerProfileStoragePrefix = "numera_learner_profile_v1";
const learnerProfileVersion = 2;
const learnerProfileCloudSyncDelayMs = 1600;
const questionHistoryStoragePrefix = "numera_question_history_v1";
const questionHistoryLimit = 900;
const questionRepeatCooldown = 50;
const coinRewardPerCorrect = 6;
const avatarShopSlots = ["hat", "eyewear", "outfit", "aura"];
const defaultAvatarEquip = { hat: "none", eyewear: "none", outfit: "none", aura: "none" };
const avatarShopCatalog = [
  { id: "hat_neon", slot: "hat", name: "Neon Cap", cost: 24, color: "#5df5ff", trim: "#163f5f" },
  { id: "hat_crown", slot: "hat", name: "Star Crown", cost: 40, color: "#ffd76d", trim: "#ff8d3a" },
  { id: "hat_comet", slot: "hat", name: "Comet Cap", cost: 28, color: "#9cd9ff", trim: "#214e76" },
  { id: "hat_flux", slot: "hat", name: "Flux Beanie", cost: 30, color: "#8df8d9", trim: "#1f5b4e" },
  { id: "hat_aurora", slot: "hat", name: "Aurora Beanie", cost: 36, color: "#b79dff", trim: "#4b2c84" },
  { id: "hat_skater", slot: "hat", name: "Skater Snapback", cost: 34, color: "#ffb86e", trim: "#6b2f16" },
  { id: "hat_pixel", slot: "hat", name: "Pixel Cap", cost: 38, color: "#7ee0ff", trim: "#254f82" },
  { id: "hat_blaze", slot: "hat", name: "Blaze Cap", cost: 44, color: "#ff9f74", trim: "#7b2d22" },
  { id: "hat_cloud", slot: "hat", name: "Cloud Brim", cost: 32, color: "#d6e8ff", trim: "#42608c" },
  { id: "hat_midnight", slot: "hat", name: "Midnight Lid", cost: 46, color: "#6a7dff", trim: "#1f2f7a" },
  { id: "hat_sunburst", slot: "hat", name: "Sunburst Cap", cost: 52, color: "#ffd66a", trim: "#8a5d12" },
  { id: "hat_circuit", slot: "hat", name: "Circuit Crown", cost: 58, color: "#73ffc7", trim: "#186753" },
  { id: "hat_arcade", slot: "hat", name: "Arcade Topper", cost: 64, color: "#ff9adf", trim: "#6a2d64" },
  { id: "eyewear_star", slot: "eyewear", name: "Star Shades", cost: 32, color: "#ff85c8", trim: "#ffe799" },
  { id: "eyewear_vis", slot: "eyewear", name: "Glow Visor", cost: 46, color: "#8ef3ff", trim: "#205271" },
  { id: "eyewear_laser", slot: "eyewear", name: "Laser Lens", cost: 34, color: "#ff8ba5", trim: "#6a2441" },
  { id: "eyewear_ice", slot: "eyewear", name: "Ice Frames", cost: 30, color: "#b9ebff", trim: "#2d5b7a" },
  { id: "eyewear_midnight", slot: "eyewear", name: "Midnight Specs", cost: 42, color: "#7e89ff", trim: "#222e72" },
  { id: "eyewear_rainbow", slot: "eyewear", name: "Rainbow Lens", cost: 52, color: "#ffbb7e", trim: "#7b3a1e" },
  { id: "eyewear_vector", slot: "eyewear", name: "Vector View", cost: 48, color: "#86ffd8", trim: "#225b4a" },
  { id: "eyewear_comet", slot: "eyewear", name: "Comet Goggles", cost: 56, color: "#9fd4ff", trim: "#284d73" },
  { id: "eyewear_vintage", slot: "eyewear", name: "Vintage Frames", cost: 38, color: "#ffd2a1", trim: "#754128" },
  { id: "eyewear_prism", slot: "eyewear", name: "Prism Specs", cost: 62, color: "#d6adff", trim: "#55327f" },
  { id: "eyewear_orbit", slot: "eyewear", name: "Orbit Lens", cost: 68, color: "#9cf6ff", trim: "#275d84" },
  { id: "eyewear_solar", slot: "eyewear", name: "Solar Shades", cost: 72, color: "#ffe17c", trim: "#88611c" },
  { id: "eyewear_glitch", slot: "eyewear", name: "Glitch Goggles", cost: 76, color: "#ff9acf", trim: "#6c2f66" },
  { id: "outfit_galaxy", slot: "outfit", name: "Galaxy Hoodie", cost: 36, color: "#8097ff", trim: "#2bf2ff" },
  { id: "outfit_pro", slot: "outfit", name: "Pro Jacket", cost: 52, color: "#65ffca", trim: "#18444e" },
  { id: "outfit_nova", slot: "outfit", name: "Nova Jacket", cost: 44, color: "#8aa8ff", trim: "#304d9a" },
  { id: "outfit_trail", slot: "outfit", name: "Trail Runner", cost: 40, color: "#7ef2ce", trim: "#1f5b4a" },
  { id: "outfit_storm", slot: "outfit", name: "Storm Hoodie", cost: 48, color: "#9fb6ff", trim: "#2a3f8a" },
  { id: "outfit_pixel", slot: "outfit", name: "Pixel Suit", cost: 56, color: "#9ee7ff", trim: "#255070" },
  { id: "outfit_metro", slot: "outfit", name: "Metro Jacket", cost: 62, color: "#ffd2a8", trim: "#744527" },
  { id: "outfit_blizzard", slot: "outfit", name: "Blizzard Coat", cost: 66, color: "#dceeff", trim: "#4a678f" },
  { id: "outfit_firefly", slot: "outfit", name: "Firefly Fit", cost: 70, color: "#ffc08a", trim: "#7a3e1b" },
  { id: "outfit_zen", slot: "outfit", name: "Zen Layer", cost: 58, color: "#b5ffda", trim: "#2a6c57" },
  { id: "outfit_cobalt", slot: "outfit", name: "Cobalt Gear", cost: 74, color: "#7f97ff", trim: "#273a88" },
  { id: "outfit_emerald", slot: "outfit", name: "Emerald Kit", cost: 78, color: "#79ffc0", trim: "#1d6a4d" },
  { id: "aura_spark", slot: "aura", name: "Spark Aura", cost: 42, color: "#ffd675", trim: "#ff57bb" },
  { id: "aura_orbit", slot: "aura", name: "Orbit Aura", cost: 58, color: "#8fd8ff", trim: "#8f7dff" },
  { id: "aura_nebula", slot: "aura", name: "Nebula Aura", cost: 50, color: "#b6a1ff", trim: "#5b3f8f" },
  { id: "aura_prism", slot: "aura", name: "Prism Aura", cost: 62, color: "#ffd4ff", trim: "#7b3f8d" },
  { id: "aura_comet", slot: "aura", name: "Comet Aura", cost: 54, color: "#a8ddff", trim: "#3e648f" },
  { id: "aura_zen", slot: "aura", name: "Zen Aura", cost: 48, color: "#a7ffd7", trim: "#2c6b59" },
  { id: "aura_solar", slot: "aura", name: "Solar Aura", cost: 72, color: "#ffe582", trim: "#91671d" },
  { id: "aura_glacier", slot: "aura", name: "Glacier Aura", cost: 64, color: "#c9f1ff", trim: "#4a7698" },
  { id: "aura_thunder", slot: "aura", name: "Thunder Aura", cost: 80, color: "#9ab2ff", trim: "#2e4289" },
  { id: "aura_lava", slot: "aura", name: "Lava Aura", cost: 84, color: "#ffae82", trim: "#8c3b20" },
  { id: "aura_mint", slot: "aura", name: "Mint Aura", cost: 60, color: "#9affcf", trim: "#2f6f59" },
  { id: "aura_twilight", slot: "aura", name: "Twilight Aura", cost: 88, color: "#d6b2ff", trim: "#5f3b8f" }
];
const avatarShopItemById = Object.fromEntries(avatarShopCatalog.map((item) => [item.id, item]));

const learningScienceSources = [
  { label: "Hattie & Timperley (2007) The Power of Feedback", url: "https://doi.org/10.3102/003465430298487" },
  { label: "Sweller (1988) Cognitive Load During Problem Solving", url: "https://doi.org/10.1207/s15516709cog1202_4" },
  { label: "Rosenshine (2012) Principles of Instruction", url: "https://www.aft.org/sites/default/files/periodicals/Rosenshine.pdf" },
  {
    label: "National Research Council (2001) Adding It Up: Helping Children Learn Mathematics",
    url: "https://nap.nationalacademies.org/catalog/9822/adding-it-up-helping-children-learn-mathematics"
  }
];

const personalVoiceClipKeys = ["welcome_male", "welcome_female", "welcome", "correct", "retry", "hint", "coach", "test", "generic"];

const scaffolds = {
  off_by_one: {
    early: "You are very close. Count each item once with your finger and check again.",
    middle: "Nice effort. Recount one item at a time to avoid a small counting slip.",
    older: "You are close. Recount with one-to-one tracking to avoid an off-by-one error."
  },
  operation_confusion: {
    early: "Check the action word. 'Altogether' usually means add, and 'left' often means subtract.",
    middle: "Check operation words in the question. Match the operation to the context before solving.",
    older: "Re-read the operation cue and verify whether the structure is additive, subtractive, multiplicative, or divisive."
  },
  place_value_mixup: {
    early: "Tens are groups of ten. Ones are single blocks.",
    middle: "Separate tens and ones before writing the number.",
    older: "Use place-value structure first, then compute."
  },
  multiply_vs_add: {
    early: "Multiplication means equal groups. Draw the groups first.",
    middle: "Model equal groups or an array to distinguish multiplication from addition.",
    older: "Represent equal groups explicitly before computing to avoid operation drift."
  },
  fraction_part_error: {
    early: "Bottom number is total equal parts. Top number is selected parts.",
    middle: "Denominator is total equal parts; numerator is selected parts.",
    older: "Use denominator for the whole partition and numerator for the selected subset."
  },
  probability_range: {
    early: "Probability must be between 0 and 1.",
    middle: "A probability value must stay in the interval from 0 to 1.",
    older: "Check the probability scale: values must be in [0, 1]."
  },
  order_of_ops: {
    early: "Do multiply or divide before adding or subtracting.",
    middle: "Use BEDMAS in order, then check each step.",
    older: "Apply BEDMAS consistently and annotate each operation layer."
  },
  inverse_operation: {
    early: "Use the opposite operation to check your answer.",
    middle: "Use inverse operations to verify your solution.",
    older: "Validate through inverse operations or substitution."
  },
  generic: {
    early: "Let us draw a model and solve one step at a time.",
    middle: "Build a picture model and connect it to symbols.",
    older: "Represent visually, solve symbolically, then justify."
  }
};

const achievementScale = [
  {
    id: "limited",
    label: "Limited",
    descriptor: "Below the minimum expected outcome level right now. Intensive support is needed.",
    difficulty: 1
  },
  {
    id: "beginning",
    label: "Beginning",
    descriptor: "Starting to build the skill with support and concrete models.",
    difficulty: 2
  },
  {
    id: "emerging",
    label: "Emerging",
    descriptor: "Showing partial understanding and getting closer with guidance.",
    difficulty: 3
  },
  {
    id: "progressing",
    label: "Progressing",
    descriptor: "Working at grade-level expectations in most tasks.",
    difficulty: 4
  },
  {
    id: "advancing",
    label: "Advancing",
    descriptor: "Strong and consistent performance beyond the expected outcome level.",
    difficulty: 5
  },
  {
    id: "mastering",
    label: "Mastering",
    descriptor: "Highly reliable transfer and precision across challenging tasks.",
    difficulty: 6
  }
];

const strandConceptsByGrade = {
  0: {
    Number: ["count", "addition"],
    "Patterns and Relationships": ["pattern"],
    Geometry: ["shape_name"],
    Measurement: ["compare_measure"],
    "Statistics and Probability": ["data_tally"]
  },
  1: {
    Number: ["addition", "subtraction"],
    "Patterns and Relationships": ["pattern", "equation_one_step"],
    Geometry: ["shape_name", "transform_2d"],
    Measurement: ["compare_measure", "elapsed_time"],
    "Statistics and Probability": ["data_tally"]
  },
  2: {
    Number: ["place_value", "addition", "subtraction"],
    "Patterns and Relationships": ["equation_one_step", "pattern"],
    Geometry: ["shape_name", "angles", "transform_2d"],
    Measurement: ["compare_measure", "elapsed_time"],
    "Statistics and Probability": ["data_tally"]
  },
  3: {
    Number: ["multiplication", "division", "subtraction"],
    "Patterns and Relationships": ["equation_one_step", "pattern"],
    Geometry: ["angles", "perimeter"],
    Measurement: ["perimeter", "compare_measure", "elapsed_time"],
    "Statistics and Probability": ["data_tally"]
  },
  4: {
    Number: ["multiplication", "division", "addition", "subtraction", "decimal_add"],
    "Patterns and Relationships": ["expression_substitute", "equation_one_step"],
    Geometry: ["angles", "area"],
    Measurement: ["area", "perimeter"],
    "Statistics and Probability": ["data_tally"]
  },
  5: {
    Number: ["addition", "subtraction", "decimal_add", "multiplication", "fractions"],
    "Patterns and Relationships": ["expression_substitute", "pattern", "linear_relation_table"],
    Geometry: ["angles", "shape_name", "transform_2d"],
    Measurement: ["area", "perimeter"],
    "Statistics and Probability": ["data_tally"]
  },
  6: {
    Number: ["addition", "subtraction", "multiplication", "division", "fractions", "decimal_add"],
    Algebra: ["order_ops", "equation_one_step", "expression_substitute"],
    Geometry: ["angles", "shape_name", "surface_area"],
    Measurement: ["volume", "area"],
    "Statistics and Probability": ["data_tally", "data_mean", "probability_simple"]
  },
  7: {
    Number: ["integers", "fractions"],
    Algebra: ["expression_substitute", "linear_equation"],
    Geometry: ["area", "angles", "pythagorean", "surface_area"],
    Measurement: ["volume", "area"],
    "Statistics and Probability": ["data_mean", "probability_simple", "two_way_table"]
  },
  8: {
    Number: ["percent", "ratio_rate", "integers"],
    Algebra: ["linear_relation_table", "expression_substitute", "linear_equation"],
    Geometry: ["pythagorean", "angles"],
    Measurement: ["volume", "area", "surface_area"],
    "Statistics and Probability": ["data_mean", "probability_simple", "two_way_table"]
  },
  9: {
    Number: ["exponent", "scientific_notation", "integers"],
    "Patterns and Relations": ["linear_relation_table", "linear_equation"],
    "Shape and Space": ["pythagorean", "area", "volume", "surface_area"],
    "Statistics and Probability": ["data_mean", "two_way_table", "probability_compound"]
  }
};

const outcomeConceptsByOutcomeId = {
  "K-N1": ["count"],
  "K-N2": ["count"],
  "K-PR1": ["pattern"],
  "K-M1": ["compare_measure"],
  "K-G1": ["shape_name"],
  "K-SP1": ["data_tally"],
  "1-N1": ["place_value"],
  "1-N2": ["addition", "subtraction"],
  "1-PR1": ["pattern", "equation_one_step"],
  "1-M1": ["compare_measure", "elapsed_time"],
  "1-G1": ["shape_name", "transform_2d"],
  "1-SP1": ["data_tally"],
  "2-N1": ["place_value"],
  "2-N2": ["addition", "subtraction"],
  "2-PR1": ["pattern", "equation_one_step"],
  "2-M1": ["compare_measure", "elapsed_time"],
  "2-G1": ["shape_name", "transform_2d"],
  "2-SP1": ["data_tally"],
  "3-N1": ["place_value", "addition", "subtraction"],
  "3-N2": ["multiplication", "division"],
  "3-PR1": ["equation_one_step", "pattern"],
  "3-M1": ["perimeter", "compare_measure", "elapsed_time"],
  "3-G1": ["shape_name", "angles"],
  "3-SP1": ["data_tally"],
  "4-N1": ["multiplication", "division"],
  "4-N2": ["addition", "subtraction", "decimal_add"],
  "4-PR1": ["pattern", "equation_one_step", "expression_substitute", "linear_relation_table"],
  "4-M1": ["area", "perimeter"],
  "4-G1": ["angles", "shape_name"],
  "4-SP1": ["data_tally"],
  "5-N1": ["addition", "subtraction", "decimal_add"],
  "5-N2": ["multiplication", "fractions"],
  "5-PR1": ["pattern", "expression_substitute", "linear_relation_table"],
  "5-M1": ["area", "perimeter"],
  "5-G1": ["transform_2d", "angles", "shape_name"],
  "5-SP1": ["data_tally"],
  "6-N1": ["addition", "subtraction", "multiplication", "division", "fractions", "decimal_add"],
  "6-A1": ["order_ops", "expression_substitute"],
  "6-A2": ["equation_one_step"],
  "6-M1": ["area", "volume"],
  "6-G1": ["angles", "shape_name", "surface_area"],
  "6-SP1": ["data_tally", "data_mean", "probability_simple"],
  "7-N1": ["integers", "fractions"],
  "7-A1": ["expression_substitute", "order_ops"],
  "7-A2": ["linear_equation", "equation_one_step"],
  "7-M1": ["volume", "area"],
  "7-G1": ["area", "perimeter", "angles", "pythagorean", "surface_area"],
  "7-SP1": ["data_mean", "probability_simple", "two_way_table"],
  "8-N1": ["ratio_rate", "percent", "integers"],
  "8-A1": ["linear_relation_table", "expression_substitute"],
  "8-A2": ["linear_equation"],
  "8-M1": ["area", "volume", "surface_area"],
  "8-G1": ["pythagorean", "angles"],
  "8-SP1": ["data_mean", "probability_simple", "two_way_table"],
  "9-N1": ["exponent", "integers"],
  "9-N2": ["scientific_notation"],
  "9-PR1": ["linear_relation_table", "linear_equation"],
  "9-PR2": ["linear_equation"],
  "9-SS1": ["pythagorean", "area", "volume", "surface_area"],
  "9-SP1": ["data_mean", "two_way_table", "probability_compound"]
};

function conceptsForOutcome(outcome, grade = state.grade) {
  if (outcome && outcome.id && Array.isArray(outcomeConceptsByOutcomeId[outcome.id]) && outcomeConceptsByOutcomeId[outcome.id].length) {
    return uniqueValues(outcomeConceptsByOutcomeId[outcome.id]);
  }
  const strandMap = strandConceptsByGrade[grade] || {};
  return uniqueValues(strandMap[(outcome && outcome.strand) || ""] || ["generic"]);
}

const fallbackBillingPlans = [
  {
    id: "starter_monthly",
    name: "Starter Monthly",
    priceLabel: "$8.99 / month",
    description: "Single learner access with personalized practice and progress dashboard."
  },
  {
    id: "family_monthly",
    name: "Family Monthly",
    priceLabel: "$24.99 / month",
    description: "Up to 5 learners, shared progress reporting, and home support tools."
  },
  {
    id: "school_monthly",
    name: "School Monthly",
    priceLabel: "$199 / month",
    description: "Classroom and school rollout with teacher/admin controls."
  }
];

const state = {
  studentName: "Student",
  grade: 0,
  started: false,
  currentQuestion: null,
  attempts: [],
  outcomeStats: {},
  targetDifficulty: 3,
  remediationOutcome: null,
  remediationConcept: null,
  askedQuestionKeys: new Set(),
  persistentQuestionKeys: new Set(),
  persistentQuestionHistory: [],
  recentQuestionKeys: [],
  questionSerial: 0,
  remediationSteps: [],
  remediationStepIndex: 0,
  selectedStrand: "all",
  selectedOutcome: "all",
  penMode: "pen",
  isDrawing: false,
  canvasStrokes: 0,
  activeChoiceOptions: [],
  sidebarOpen: false,
  voiceMode: "auto",
  avatarStyle: "mentor",
  selectedVoiceURI: "auto",
  personalVoiceClips: {},
  clipAudio: null,
  pendingVoiceRequest: null,
  voiceLastText: "",
  voiceLastAt: 0,
  avatarSpeaking: false,
  isOnline: typeof navigator !== "undefined" ? navigator.onLine : true,
  patGrade: 6,
  patCourse: "30-1",
  patSet: [],
  patShowAnswers: false,
  unitTestGrade: 0,
  unitTestStrand: "all",
  unitTestOutcome: "all",
  unitTestSet: [],
  unitTestShowAnswers: false,
  multiplicationFlashcardsSet: [],
  divisionFlashcardsSet: [],
  additionFlashcardsSet: [],
  subtractionFlashcardsSet: [],
  finalExamGrades: [0],
  finalExamSelectedOutcomes: [],
  finalExamSet: [],
  finalExamShowAnswers: false,
  learnerProfile: null,
  learnerProfileKey: "",
  accountUser: null,
  accountSubscription: null,
  accountEntitlement: "demo",
  billingPlans: [...fallbackBillingPlans],
  billingBackendReachable: false,
  billingLoading: false,
  requireActiveSubscription: false,
  trialDays: 7,
  trialCardRequired: true,
  learningView: "onboarding",
  inputLocked: false,
  pendingAdvanceTimer: null,
  autoAdvanceMs: 2100,
  readQuestionAloudK2: true,
  choicePreviewLastText: "",
  choicePreviewLastAt: 0,
  questionReadLastSessionId: "",
  questionReadLastAt: 0,
  assessmentRunner: {
    open: false,
    kind: "",
    title: "",
    questions: [],
    index: 0,
    responses: [],
    evaluations: [],
    revealed: [],
    completed: false,
    score: 0,
    answered: 0
  }
};

const ui = {
  appShell: document.querySelector(".app-shell"),
  topbar: document.querySelector(".topbar"),
  learningPanel: document.getElementById("learningPanel"),
  heroStage: document.getElementById("heroStage"),
  questionCard: document.getElementById("questionCard"),
  feedbackWrap: document.getElementById("feedbackWrap"),
  workbenchPanel: document.getElementById("workbenchPanel"),
  sidebarPanel: document.getElementById("sidebarPanel"),
  toggleSidebarBtn: document.getElementById("toggleSidebarBtn"),
  toggleSidebarBtnLabel: document.querySelector("#toggleSidebarBtn .utility-btn-label"),
  connectionStatus: document.getElementById("connectionStatus"),
  connectionBanner: document.getElementById("connectionBanner"),
  gradeSelect: document.getElementById("gradeSelect"),
  studentName: document.getElementById("studentName"),
  startBtn: document.getElementById("startBtn"),
  trialGateBanner: document.getElementById("trialGateBanner"),
  trialGateHeading: document.getElementById("trialGateHeading"),
  trialGateText: document.getElementById("trialGateText"),
  trialGateBtn: document.getElementById("trialGateBtn"),
  questionTitle: document.getElementById("questionTitle"),
  questionMeta: document.getElementById("questionMeta"),
  heroHeading: document.getElementById("heroHeading"),
  heroSubline: document.getElementById("heroSubline"),
  strandMascot: document.getElementById("strandMascot"),
  mascotLine: document.getElementById("mascotLine"),
  activeOutcomePill: document.getElementById("activeOutcomePill"),
  activeStrandPill: document.getElementById("activeStrandPill"),
  pictorialImage: document.getElementById("pictorialImage"),
  pictorialText: document.getElementById("pictorialText"),
  symbolicExample: document.getElementById("symbolicExample"),
  answerArea: document.getElementById("answerArea"),
  answerLabel: document.getElementById("answerLabel"),
  answerInput: document.getElementById("answerInput"),
  answerGuidance: document.getElementById("answerGuidance"),
  choiceArea: document.getElementById("choiceArea"),
  choicePrompt: document.getElementById("choicePrompt"),
  choiceGrid: document.getElementById("choiceGrid"),
  submitBtn: document.getElementById("submitBtn"),
  hintBtn: document.getElementById("hintBtn"),
  nextBtn: document.getElementById("nextBtn"),
  speakFeedbackBtn: document.getElementById("speakFeedbackBtn"),
  feedbackVisual: document.getElementById("feedbackVisual"),
  voiceAvatarImage: document.getElementById("voiceAvatarImage"),
  feedbackBadgeText: document.getElementById("feedbackBadgeText"),
  feedbackBox: document.getElementById("feedbackBox"),
  teacherLine: document.getElementById("teacherLine"),
  solutionImage: document.getElementById("solutionImage"),
  solutionPictorialText: document.getElementById("solutionPictorialText"),
  solutionSteps: document.getElementById("solutionSteps"),
  solutionCoachCard: document.getElementById("solutionCoachCard"),
  remediationPanel: document.getElementById("remediationPanel"),
  remediationIntro: document.getElementById("remediationIntro"),
  remediationStep: document.getElementById("remediationStep"),
  prevStepBtn: document.getElementById("prevStepBtn"),
  nextStepBtn: document.getElementById("nextStepBtn"),
  tryAgainBtn: document.getElementById("tryAgainBtn"),
  strandFilter: document.getElementById("strandFilter"),
  outcomeSelect: document.getElementById("outcomeSelect"),
  strandOutcomeList: document.getElementById("strandOutcomeList"),
  outcomesList: document.getElementById("outcomesList"),
  overallMastery: document.getElementById("overallMastery"),
  parentSummary: document.getElementById("parentSummary"),
  parentRetryBlock: document.getElementById("parentRetryBlock"),
  parentRetryList: document.getElementById("parentRetryList"),
  avatarImage: document.getElementById("avatarImage"),
  avatarTitle: document.getElementById("avatarTitle"),
  coinBalance: document.getElementById("coinBalance"),
  avatarLoadout: document.getElementById("avatarLoadout"),
  openAvatarShopBtn: document.getElementById("openAvatarShopBtn"),
  attemptList: document.getElementById("attemptList"),
  penBtn: document.getElementById("penBtn"),
  eraserBtn: document.getElementById("eraserBtn"),
  clearCanvasBtn: document.getElementById("clearCanvasBtn"),
  numpad: document.querySelector(".numpad"),
  canvas: document.getElementById("workCanvas"),
  patGradeSelect: document.getElementById("patGradeSelect"),
  diplomaCourseSelect: document.getElementById("diplomaCourseSelect"),
  diplomaCourseLabel: document.getElementById("diplomaCourseLabel"),
  generatePatBtn: document.getElementById("generatePatBtn"),
  togglePatAnswersBtn: document.getElementById("togglePatAnswersBtn"),
  takePatTestBtn: document.getElementById("takePatTestBtn"),
  exportPatWordBtn: document.getElementById("exportPatWordBtn"),
  exportPatGoogleBtn: document.getElementById("exportPatGoogleBtn"),
  patMeta: document.getElementById("patMeta"),
  patPracticeList: document.getElementById("patPracticeList"),
  unitTestGradeSelect: document.getElementById("unitTestGradeSelect"),
  unitTestStrandSelect: document.getElementById("unitTestStrandSelect"),
  unitTestOutcomeSelect: document.getElementById("unitTestOutcomeSelect"),
  generateUnitTestBtn: document.getElementById("generateUnitTestBtn"),
  toggleUnitTestAnswersBtn: document.getElementById("toggleUnitTestAnswersBtn"),
  takeUnitTestBtn: document.getElementById("takeUnitTestBtn"),
  exportUnitTestWordBtn: document.getElementById("exportUnitTestWordBtn"),
  exportUnitTestGoogleBtn: document.getElementById("exportUnitTestGoogleBtn"),
  unitTestMeta: document.getElementById("unitTestMeta"),
  unitTestList: document.getElementById("unitTestList"),
  generateMultiplicationFlashcardsBtn: document.getElementById("generateMultiplicationFlashcardsBtn"),
  takeMultiplicationFlashcardsBtn: document.getElementById("takeMultiplicationFlashcardsBtn"),
  exportMultiplicationWordBtn: document.getElementById("exportMultiplicationWordBtn"),
  exportMultiplicationGoogleBtn: document.getElementById("exportMultiplicationGoogleBtn"),
  multiplicationMeta: document.getElementById("multiplicationMeta"),
  multiplicationFlashcardsPreview: document.getElementById("multiplicationFlashcardsPreview"),
  generateDivisionFlashcardsBtn: document.getElementById("generateDivisionFlashcardsBtn"),
  takeDivisionFlashcardsBtn: document.getElementById("takeDivisionFlashcardsBtn"),
  exportDivisionWordBtn: document.getElementById("exportDivisionWordBtn"),
  exportDivisionGoogleBtn: document.getElementById("exportDivisionGoogleBtn"),
  divisionMeta: document.getElementById("divisionMeta"),
  divisionFlashcardsPreview: document.getElementById("divisionFlashcardsPreview"),
  generateAdditionFlashcardsBtn: document.getElementById("generateAdditionFlashcardsBtn"),
  takeAdditionFlashcardsBtn: document.getElementById("takeAdditionFlashcardsBtn"),
  exportAdditionWordBtn: document.getElementById("exportAdditionWordBtn"),
  exportAdditionGoogleBtn: document.getElementById("exportAdditionGoogleBtn"),
  additionMeta: document.getElementById("additionMeta"),
  additionFlashcardsPreview: document.getElementById("additionFlashcardsPreview"),
  generateSubtractionFlashcardsBtn: document.getElementById("generateSubtractionFlashcardsBtn"),
  takeSubtractionFlashcardsBtn: document.getElementById("takeSubtractionFlashcardsBtn"),
  exportSubtractionWordBtn: document.getElementById("exportSubtractionWordBtn"),
  exportSubtractionGoogleBtn: document.getElementById("exportSubtractionGoogleBtn"),
  subtractionMeta: document.getElementById("subtractionMeta"),
  subtractionFlashcardsPreview: document.getElementById("subtractionFlashcardsPreview"),
  finalExamGradeToggles: document.getElementById("finalExamGradeToggles"),
  selectAllFinalOutcomesBtn: document.getElementById("selectAllFinalOutcomesBtn"),
  clearFinalOutcomesBtn: document.getElementById("clearFinalOutcomesBtn"),
  finalExamOutcomeChecklist: document.getElementById("finalExamOutcomeChecklist"),
  generateFinalExamBtn: document.getElementById("generateFinalExamBtn"),
  toggleFinalExamAnswersBtn: document.getElementById("toggleFinalExamAnswersBtn"),
  takeFinalExamTestBtn: document.getElementById("takeFinalExamTestBtn"),
  exportFinalExamWordBtn: document.getElementById("exportFinalExamWordBtn"),
  exportFinalExamGoogleBtn: document.getElementById("exportFinalExamGoogleBtn"),
  finalExamMeta: document.getElementById("finalExamMeta"),
  finalExamList: document.getElementById("finalExamList"),
  assessmentRunner: document.getElementById("assessmentRunner"),
  assessmentExitBtn: document.getElementById("assessmentExitBtn"),
  assessmentTitle: document.getElementById("assessmentTitle"),
  assessmentProgress: document.getElementById("assessmentProgress"),
  assessmentQuestionMeta: document.getElementById("assessmentQuestionMeta"),
  assessmentQuestionStem: document.getElementById("assessmentQuestionStem"),
  assessmentQuestionVisual: document.getElementById("assessmentQuestionVisual"),
  assessmentChoiceList: document.getElementById("assessmentChoiceList"),
  assessmentResponseWrap: document.getElementById("assessmentResponseWrap"),
  assessmentResponseInput: document.getElementById("assessmentResponseInput"),
  assessmentResponseHint: document.getElementById("assessmentResponseHint"),
  assessmentFeedback: document.getElementById("assessmentFeedback"),
  assessmentPrevBtn: document.getElementById("assessmentPrevBtn"),
  assessmentCheckBtn: document.getElementById("assessmentCheckBtn"),
  assessmentNextBtn: document.getElementById("assessmentNextBtn"),
  assessmentSubmitBtn: document.getElementById("assessmentSubmitBtn"),
  avatarShopRunner: document.getElementById("avatarShopRunner"),
  avatarShopExitBtn: document.getElementById("avatarShopExitBtn"),
  avatarShopCoinTotal: document.getElementById("avatarShopCoinTotal"),
  avatarShopGrid: document.getElementById("avatarShopGrid"),
  avatarShopStatus: document.getElementById("avatarShopStatus"),
  patSourcesList: document.getElementById("patSourcesList"),
  curriculumSourcesList: document.getElementById("curriculumSourcesList"),
  learningScienceSourcesList: document.getElementById("learningScienceSourcesList"),
  voiceModeSelect: document.getElementById("voiceModeSelect"),
  personalVoiceOption: document.getElementById("personalVoiceOption"),
  voiceAvatarSelect: document.getElementById("voiceAvatarSelect"),
  voiceAvatarPreview: document.getElementById("voiceAvatarPreview"),
  voiceAvatarLabel: document.getElementById("voiceAvatarLabel"),
  readQuestionAloudToggle: document.getElementById("readQuestionAloudToggle"),
  testVoiceBtn: document.getElementById("testVoiceBtn"),
  personalVoiceInput: document.getElementById("personalVoiceInput"),
  personalVoiceStatus: document.getElementById("personalVoiceStatus"),
  flowTransition: document.getElementById("flowTransition"),
  flowMascotImage: document.getElementById("flowMascotImage"),
  flowTransitionText: document.getElementById("flowTransitionText"),
  welcomeNameOverlay: document.getElementById("welcomeNameOverlay"),
  welcomeNameText: document.getElementById("welcomeNameText"),
  billingStatusText: document.getElementById("billingStatusText"),
  billingMessage: document.getElementById("billingMessage"),
  billingCard: document.getElementById("billingCard"),
  registerForm: document.getElementById("registerForm"),
  registerEmail: document.getElementById("registerEmail"),
  registerPassword: document.getElementById("registerPassword"),
  registerTermsConsent: document.getElementById("registerTermsConsent"),
  registerGuardianConsent: document.getElementById("registerGuardianConsent"),
  registerBtn: document.getElementById("registerBtn"),
  loginForm: document.getElementById("loginForm"),
  loginEmail: document.getElementById("loginEmail"),
  loginPassword: document.getElementById("loginPassword"),
  loginBtn: document.getElementById("loginBtn"),
  logoutBtn: document.getElementById("logoutBtn"),
  planStarterBtn: document.getElementById("planStarterBtn"),
  planFamilyBtn: document.getElementById("planFamilyBtn"),
  planSchoolBtn: document.getElementById("planSchoolBtn"),
  manageBillingBtn: document.getElementById("manageBillingBtn"),
  refreshBillingBtn: document.getElementById("refreshBillingBtn")
};

const canvasCtx = ui.canvas.getContext("2d");
let avatarTalkIntervalId = null;
let flowTransitionTimerId = null;
let welcomeNameOverlayTimerId = null;
let questionReadAloudTimerId = null;
let learnerProfileCloudSyncTimerId = null;
let learnerProfileCloudSyncInFlight = false;
let learnerProfileCloudSyncQueued = false;
let sessionStartInFlight = false;

function normalize(value) {
  return String(value).trim().toLowerCase();
}

function toText(value) {
  return value === null || value === undefined ? "" : String(value);
}

function safeQuestionHistoryName(value) {
  const base = normalize(value || "student")
    .replace(/\s+/g, "_")
    .replace(/[^a-z0-9_]/g, "");
  return base || "student";
}

function questionHistoryStorageKey(studentName, grade) {
  const safeName = safeQuestionHistoryName(studentName);
  const safeGrade = Number.isFinite(Number(grade)) ? String(clamp(Number(grade), 0, gradeLabels.length - 1)) : "0";
  return `${questionHistoryStoragePrefix}:${safeName}:g${safeGrade}`;
}

function loadQuestionHistory(studentName, grade) {
  const key = questionHistoryStorageKey(studentName, grade);
  try {
    if (!window.localStorage) return [];
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item) => String(item || "").trim())
      .filter(Boolean)
      .slice(0, questionHistoryLimit);
  } catch (error) {
    return [];
  }
}

function saveQuestionHistory(studentName, grade, history) {
  const key = questionHistoryStorageKey(studentName, grade);
  try {
    if (!window.localStorage) return;
    const clean = Array.isArray(history)
      ? history
          .map((item) => String(item || "").trim())
          .filter(Boolean)
          .slice(0, questionHistoryLimit)
      : [];
    window.localStorage.setItem(key, JSON.stringify(clean));
  } catch (error) {
    // Ignore storage write errors
  }
}

function loadQuestionMemoryForSession(studentName, grade) {
  const history = loadQuestionHistory(studentName, grade);
  state.persistentQuestionHistory = [...history];
  state.persistentQuestionKeys = new Set(history);
  state.recentQuestionKeys = history.slice(0, questionRepeatCooldown);
}

function isQuestionRecentlyUsed(key) {
  return Boolean(key) && state.recentQuestionKeys.includes(key);
}

function rememberQuestionKey(key) {
  const cleanKey = String(key || "").trim();
  if (!cleanKey) return;

  state.askedQuestionKeys.add(cleanKey);
  state.recentQuestionKeys = [cleanKey, ...state.recentQuestionKeys.filter((item) => item !== cleanKey)].slice(0, questionRepeatCooldown);
  state.persistentQuestionHistory = [cleanKey, ...state.persistentQuestionHistory.filter((item) => item !== cleanKey)].slice(
    0,
    questionHistoryLimit
  );
  state.persistentQuestionKeys = new Set(state.persistentQuestionHistory);
  saveQuestionHistory(state.studentName, state.grade, state.persistentQuestionHistory);
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function pickOne(list) {
  return list[randInt(0, list.length - 1)];
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = randInt(0, i);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatNumber(value) {
  return Number(value).toFixed(2).replace(/\.0+$/, "").replace(/(\.\d*[1-9])0+$/, "$1");
}

function truncateLabelText(value, maxLength = 74) {
  const text = String(value || "").replace(/\s+/g, " ").trim();
  const limit = Math.max(16, Number(maxLength) || 74);
  if (!text) return "";
  return text.length > limit ? `${text.slice(0, Math.max(0, limit - 1)).trimEnd()}…` : text;
}

function outcomeOptionLabel(outcome, maxDescLength = 66) {
  if (!outcome || typeof outcome !== "object") return "";
  const id = String(outcome.id || "").trim();
  const desc = truncateLabelText(outcome.desc || "", maxDescLength);
  if (!id) return desc;
  return desc ? `${id} - ${desc}` : id;
}

function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    [x, y] = [y, x % y];
  }
  return x || 1;
}

function simplifyFraction(numerator, denominator) {
  const divisor = gcd(numerator, denominator);
  return `${numerator / divisor}/${denominator / divisor}`;
}

function snapshotQuestionForRetry(question) {
  if (!question || typeof question !== "object") return null;
  try {
    return JSON.parse(JSON.stringify(question));
  } catch (error) {
    return null;
  }
}

function restoreQuestionFromSnapshot(snapshot) {
  if (!snapshot || typeof snapshot !== "object") return null;
  try {
    return JSON.parse(JSON.stringify(snapshot));
  } catch (error) {
    return null;
  }
}

function parseFraction(value) {
  const match = String(value).trim().match(/^(-?\d+)\s*\/\s*(-?\d+)$/);
  if (!match) return null;
  const numerator = Number(match[1]);
  const denominator = Number(match[2]);
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) return null;
  return numerator / denominator;
}

function toNumeric(value) {
  const cleaned = String(value).replace(/,/g, "").trim();
  const fraction = parseFraction(cleaned);
  if (fraction !== null) return fraction;
  const asNum = Number(cleaned);
  return Number.isFinite(asNum) ? asNum : null;
}

function answersMatch(given, expected, accepted = []) {
  const g = normalize(given);
  const e = normalize(expected);
  if (g === e) return true;
  if (accepted.some((item) => normalize(item) === g)) return true;

  const gNum = toNumeric(g);
  const eNum = toNumeric(e);
  if (gNum !== null && eNum !== null) {
    return Math.abs(gNum - eNum) < 1e-9;
  }

  return false;
}

function answerFormatSpec(question) {
  const format = question && question.answerFormat ? question.answerFormat : "whole";
  const map = {
    whole: {
      label: "whole number (no decimal point)",
      example: "42",
      placeholder: "Type a whole number"
    },
    decimal_tenths: {
      label: "decimal to tenths (1 decimal place)",
      example: "3.4",
      placeholder: "Type answer like 3.4"
    },
    decimal_hundredths: {
      label: "decimal to hundredths (2 decimal places)",
      example: "3.45",
      placeholder: "Type answer like 3.45"
    },
    fraction: {
      label: "fraction in simplest form",
      example: "3/4",
      placeholder: "Type fraction like 3/4"
    },
    word: {
      label: "word answer",
      example: "triangle",
      placeholder: "Type a word answer"
    }
  };
  return map[format] || map.whole;
}

function answerGuidanceText(question) {
  const spec = answerFormatSpec(question);
  return `Answer format: ${spec.label}. Example: ${spec.example}.`;
}

function validateAnswerFormat(question, rawInput) {
  const format = question && question.answerFormat ? question.answerFormat : "whole";
  const value = String(rawInput).trim();
  if (!value) {
    return { ok: false, message: "Enter an answer first." };
  }

  if (format === "whole") {
    return {
      ok: /^-?\d+$/.test(value),
      message: "Write a whole number with no decimal point, like 24."
    };
  }

  if (format === "decimal_tenths") {
    return {
      ok: /^-?\d+\.\d$/.test(value),
      message: "Write your answer to 1 decimal place (tenths), like 4.2."
    };
  }

  if (format === "decimal_hundredths") {
    return {
      ok: /^-?\d+\.\d{2}$/.test(value),
      message: "Write your answer to 2 decimal places (hundredths), like 4.25."
    };
  }

  if (format === "fraction") {
    return {
      ok: /^-?\d+\s*\/\s*-?\d+$/.test(value) && parseFraction(value) !== null,
      message: "Write a fraction in simplest form, like 3/4."
    };
  }

  if (format === "word") {
    return {
      ok: /^[a-zA-Z][a-zA-Z\s-]*$/.test(value),
      message: "Type your answer as a word, like triangle."
    };
  }

  return { ok: true, message: "" };
}

function isEarlyLearnerGrade(grade = state.grade) {
  return Number(grade) <= 2;
}

function isKindergartenGrade(grade = state.grade) {
  return Number(grade) === 0;
}

function isGradeOne(grade = state.grade) {
  return Number(grade) === 1;
}

function gradeDisplayLabel(grade = state.grade) {
  return gradeLabels[grade] === "K" ? "Kindergarten" : `Grade ${gradeLabels[grade]}`;
}

function displayPromptText(question) {
  if (!question) return "";
  if (isKindergartenGrade(question.grade)) {
    const kindergartenPrompts = {
      count: "How many?",
      addition: "How many in all?",
      pattern: "What comes next?",
      shape_name: "What shape is this?",
      compare_measure: "Which one is longer?",
      data_tally: "Which one has more?"
    };
    return kindergartenPrompts[question.concept] || question.symbolic;
  }

  if (isGradeOne(question.grade)) {
    const gradeOnePrompts = {
      count: "Count the objects. How many are there?",
      addition: "How many in all?",
      subtraction: "How many are left?",
      pattern: "Look at the pattern. What comes next?",
      elapsed_time: "How many minutes passed?",
      transform_2d: "How did the shape move?",
      shape_name: "Pick the shape name.",
      compare_measure: "Which is longer: A, B, or same?",
      data_tally: "Which group has the most votes?"
    };
    return gradeOnePrompts[question.concept] || question.symbolic;
  }

  return question.symbolic;
}

function kindergartenGuidanceText(question) {
  if (!question) return "Tap one answer box.";
  const shortGuidance = {
    whole: "Tap one number box.",
    word: "Tap one picture box.",
    fraction: "Tap one fraction box."
  };
  const format = question.answerFormat || "whole";
  return shortGuidance[format] || "Tap one answer box.";
}

function gradeOneGuidanceText(question) {
  if (!question) return "Tap one answer box or type your answer.";
  const guidance = {
    whole: "Tap one number box or type your answer.",
    word: "Tap one answer box or type your answer.",
    fraction: "Tap one fraction box or type your answer."
  };
  return guidance[question.answerFormat || "whole"] || "Tap one answer box or type your answer.";
}

function shapeMarkup(shape, cx, cy, size, fill, stroke = "#3b234e") {
  const kind = normalize(shape);
  const s = Number(size) || 24;
  const x = Number(cx) || 0;
  const y = Number(cy) || 0;

  if (kind === "triangle") {
    return `<polygon points='${x},${y - s} ${x - s},${y + s} ${x + s},${y + s}' fill='${fill}' stroke='${stroke}' stroke-width='3'/>`;
  }

  if (kind === "square") {
    return `<rect x='${x - s}' y='${y - s}' width='${s * 2}' height='${s * 2}' rx='8' fill='${fill}' stroke='${stroke}' stroke-width='3'/>`;
  }

  if (kind === "rectangle") {
    return `<rect x='${x - s * 1.4}' y='${y - s * 0.8}' width='${Math.round(s * 2.8)}' height='${Math.round(s * 1.6)}' rx='8' fill='${fill}' stroke='${stroke}' stroke-width='3'/>`;
  }

  if (kind === "hexagon") {
    const left = x - s;
    const right = x + s;
    return `<polygon points='${x},${y - s} ${right},${y - s * 0.35} ${right},${y + s * 0.35} ${x},${y + s} ${left},${y + s * 0.35} ${left},${y - s * 0.35}' fill='${fill}' stroke='${stroke}' stroke-width='3'/>`;
  }

  if (kind === "oval") {
    return `<ellipse cx='${x}' cy='${y}' rx='${Math.round(s * 1.35)}' ry='${Math.round(s * 0.82)}' fill='${fill}' stroke='${stroke}' stroke-width='3'/>`;
  }

  return `<circle cx='${x}' cy='${y}' r='${s}' fill='${fill}' stroke='${stroke}' stroke-width='3'/>`;
}

function choiceDisplayText(question, choice) {
  const value = normalize(choice);
  if (!question) return formatChoiceLabel(choice);
  if (!isKindergartenGrade(question.grade) && !isGradeOne(question.grade)) return formatChoiceLabel(choice);
  if (question.concept === "compare_measure") {
    if (value === "a") return "A";
    if (value === "b") return "B";
    if (value === "equal" || value === "same") return "Same";
  }
  if (value === "equal") return "Same";
  return formatChoiceLabel(choice);
}

function buildChoiceIconSvg(question, choice) {
  if (!question) return "";
  const value = normalize(choice);

  const iconShell = (inner, bg = "#f3fbff") =>
    encodeSvg(
      `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'><rect x='2' y='2' width='60' height='60' rx='16' fill='${bg}' stroke='#8eb8ff' stroke-width='2.5'/>${inner}</svg>`
    );

  if (["triangle", "square", "circle", "rectangle", "hexagon", "oval"].includes(value)) {
    return iconShell(shapeMarkup(value, 32, 34, 15, "#7a6dff"));
  }

  if (value === "apples") {
    return iconShell(
      "<circle cx='22' cy='36' r='10' fill='#ff6b7a'/><circle cx='40' cy='32' r='10' fill='#ff5a67'/><rect x='30' y='15' width='4' height='9' rx='2' fill='#5c391f'/><path d='M36 14 C41 10,47 11,50 16 C44 18,39 19,36 14 Z' fill='#57b55c'/>"
    );
  }

  if (value === "bananas") {
    return iconShell(
      "<path d='M13 40 C21 23,39 18,51 24 C44 40,31 47,17 46 Z' fill='#ffd84e' stroke='#b88400' stroke-width='2'/><path d='M17 40 C24 28,36 24,45 27' fill='none' stroke='#b88400' stroke-width='2'/>"
    );
  }

  if (value === "grapes") {
    return iconShell(
      "<circle cx='24' cy='38' r='7' fill='#8b6dff'/><circle cx='32' cy='30' r='7' fill='#7d5bf5'/><circle cx='40' cy='38' r='7' fill='#936fff'/><circle cx='32' cy='44' r='7' fill='#6d49de'/><path d='M30 18 C34 13,41 13,45 19' fill='none' stroke='#57b55c' stroke-width='3'/>"
    );
  }

  if (value === "slide" || value === "translation") {
    return iconShell(
      "<rect x='10' y='26' width='18' height='12' rx='3' fill='#64d2ff'/><rect x='34' y='26' width='18' height='12' rx='3' fill='#ffc57d'/><line x1='18' y1='18' x2='46' y2='18' stroke='#2b4d70' stroke-width='3'/><polygon points='46,18 38,13 38,23' fill='#2b4d70'/>"
    );
  }

  if (value === "flip" || value === "reflection") {
    return iconShell(
      "<line x1='32' y1='10' x2='32' y2='54' stroke='#2b4d70' stroke-width='2.5' stroke-dasharray='4 3'/><polygon points='18,22 26,40 10,40' fill='#64d2ff'/><polygon points='46,22 38,40 54,40' fill='#ffc57d'/>"
    );
  }

  if (value === "turn" || value === "rotation") {
    return iconShell(
      "<polygon points='20,20 30,44 10,44' fill='#64d2ff'/><polygon points='46,20 54,38 38,38' fill='#ffc57d'/><path d='M20 16 C30 8,42 10,50 18' fill='none' stroke='#2b4d70' stroke-width='3'/><polygon points='50,18 44,16 46,23' fill='#2b4d70'/>"
    );
  }

  if (value === "a" || value === "b") {
    const tallLeft = value === "a" ? 34 : 22;
    const tallRight = value === "a" ? 22 : 34;
    return iconShell(
      `<text x='13' y='20' font-size='11' font-family='Verdana' fill='#234'>A</text><text x='42' y='20' font-size='11' font-family='Verdana' fill='#234'>B</text><rect x='10' y='${46 - tallLeft}' width='16' height='${tallLeft}' rx='4' fill='#5ec7ff'/><rect x='38' y='${46 - tallRight}' width='16' height='${tallRight}' rx='4' fill='#ff8a6e'/>`
    );
  }

  if (value === "same" || value === "equal") {
    return iconShell(
      "<text x='13' y='20' font-size='11' font-family='Verdana' fill='#234'>A</text><text x='42' y='20' font-size='11' font-family='Verdana' fill='#234'>B</text><rect x='10' y='18' width='16' height='28' rx='4' fill='#5ec7ff'/><rect x='38' y='18' width='16' height='28' rx='4' fill='#ff8a6e'/>"
    );
  }

  if (/^\d+$/.test(value)) {
    return iconShell(
      `<circle cx='32' cy='32' r='17' fill='#7a6dff'/><text x='32' y='38' text-anchor='middle' font-size='22' font-family='Verdana' fill='#ffffff'>${value}</text>`
    );
  }

  return "";
}

function uniqueValues(values) {
  const seen = new Set();
  const output = [];
  for (const value of values) {
    const text = String(value || "").trim();
    if (!text) continue;
    const key = normalize(text);
    if (seen.has(key)) continue;
    seen.add(key);
    output.push(text);
  }
  return output;
}

function formatChoiceLabel(choice) {
  const text = String(choice || "").trim();
  if (!text) return "";
  if (/^[a-z]$/i.test(text)) return text.toUpperCase();
  if (/^-?\d+(\.\d+)?$/.test(text) || text.includes("/")) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function buildWholeNumberChoices(answer) {
  const expected = Number(answer);
  if (!Number.isFinite(expected)) return [];

  const candidates = [expected];
  const offsets = shuffle([-4, -3, -2, -1, 1, 2, 3, 4, 5, -5]);
  for (const offset of offsets) {
    const value = expected + offset;
    if (value >= 0) candidates.push(value);
    if (candidates.length >= 7) break;
  }

  const correct = String(expected);
  const unique = uniqueValues(candidates.map(String)).filter((value) => normalize(value) !== normalize(correct));
  const distractors = shuffle(unique).slice(0, 3);
  return shuffle([correct, ...distractors]);
}

function buildFractionChoices(answer) {
  const match = String(answer).trim().match(/^(-?\d+)\s*\/\s*(-?\d+)$/);
  if (!match) return [];
  const numerator = Number(match[1]);
  const denominator = Number(match[2]);
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) return [];

  const correct = simplifyFraction(numerator, denominator);
  const correctValue = parseFraction(correct);
  const candidatePairs = [
    [numerator + 1, denominator],
    [Math.max(1, numerator - 1), denominator],
    [numerator, denominator + 1],
    [numerator + 1, denominator + 1],
    [Math.max(1, numerator - 1), denominator + 1]
  ];

  const distractors = [];
  for (const [n, d] of candidatePairs) {
    if (d === 0 || n <= 0 || d <= 0) continue;
    const candidate = simplifyFraction(n, d);
    const numeric = parseFraction(candidate);
    if (numeric === null || correctValue === null) continue;
    if (Math.abs(numeric - correctValue) < 1e-9) continue;
    if (!distractors.some((item) => normalize(item) === normalize(candidate))) {
      distractors.push(candidate);
    }
    if (distractors.length >= 3) break;
  }

  return shuffle([correct, ...distractors]);
}

function fallbackWordChoices(question) {
  if (!question) return [];
  if (question.concept === "shape_name") return ["triangle", "square", "circle", "oval", "hexagon", "rectangle"];
  if (question.concept === "pattern") return ["triangle", "circle", "oval", "square", "rectangle"];
  if (question.concept === "compare_measure") return ["A", "B", "same"];
  if (question.concept === "data_tally") return ["apples", "bananas", "grapes"];
  if (question.concept === "transform_2d") return ["slide", "flip", "turn", "translation", "reflection", "rotation"];
  return [];
}

function buildChoiceOptions(question) {
  if (!question) return [];
  const seeded = uniqueValues(question.choices || []);
  if (seeded.length >= 2) {
    const expected = toText(question.answer).trim();
    const pool = seeded.slice(0, 6);
    if (expected && !pool.some((value) => normalize(value) === normalize(expected))) {
      pool.push(expected);
    }
    const ordered = shuffle(uniqueValues(pool));
    if (expected && !ordered.some((value) => normalize(value) === normalize(expected))) {
      ordered[0] = expected;
    }
    return ordered;
  }

  if (!isEarlyLearnerGrade(question.grade)) return [];

  if (question.answerFormat === "whole") return buildWholeNumberChoices(question.answer);
  if (question.answerFormat === "fraction") return buildFractionChoices(question.answer);
  if (question.answerFormat === "word") {
    const expected = toText(question.answer).trim();
    const words = uniqueValues([expected, ...(question.accepted || []), ...fallbackWordChoices(question)]);
    if (!expected) return shuffle(words).slice(0, 4);
    const distractors = shuffle(words.filter((word) => normalize(word) !== normalize(expected))).slice(0, 3);
    return shuffle([expected, ...distractors]);
  }

  return [];
}

function shouldUseChoiceInput(question, options) {
  if (!question || options.length < 2) return false;
  if (isEarlyLearnerGrade(question.grade)) return true;
  return question.answerFormat === "word";
}

function setChoiceSelection(value) {
  const active = normalize(value);
  ui.choiceGrid.querySelectorAll(".choice-option").forEach((button) => {
    const isActive = active && normalize(button.dataset.choice || "") === active;
    button.classList.toggle("active", Boolean(isActive));
  });
}

function renderChoiceInput(question) {
  const options = buildChoiceOptions(question);
  const useChoiceMode = shouldUseChoiceInput(question, options);
  state.activeChoiceOptions = useChoiceMode ? options : [];
  state.choicePreviewLastText = "";
  state.choicePreviewLastAt = 0;
  const kindergarten = Boolean(question && isKindergartenGrade(question.grade));
  const gradeOne = Boolean(question && isGradeOne(question.grade));
  const gradeOneAssist = gradeOne && !kindergarten;

  if (!useChoiceMode) {
    ui.choiceArea.classList.add("hidden");
    ui.choiceGrid.innerHTML = "";
    ui.answerArea.classList.remove("early-choice-mode");
    ui.answerArea.classList.remove("kindergarten-mode");
    ui.answerArea.classList.remove("grade1-mode");
    ui.answerLabel.textContent = "Your Best Answer";
    ui.answerLabel.classList.remove("hidden");
    ui.answerInput.readOnly = false;
    ui.answerInput.classList.remove("hidden");
    ui.answerInput.inputMode = question && question.answerFormat === "word" ? "text" : "numeric";
    ui.answerInput.placeholder = question ? answerFormatSpec(question).placeholder : "Type your answer";
    if (ui.numpad) {
      const hideNumpad = question && question.answerFormat === "word";
      ui.numpad.classList.toggle("hidden", Boolean(hideNumpad));
    }
    return false;
  }

  const early = isEarlyLearnerGrade(question.grade);
  ui.choiceArea.classList.remove("hidden");
  ui.choicePrompt.textContent = kindergarten
    ? "Tap the right picture box."
    : gradeOneAssist
      ? "Tap one box, or type your answer."
    : early
      ? "Tap one answer box. No spelling needed."
    : "Choose one answer box, then press Check Answer.";
  ui.choiceGrid.innerHTML = "";
  options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-option";
    button.dataset.choice = String(option);
    if (kindergarten) button.classList.add("kinder");
    if (gradeOneAssist) button.classList.add("grade1");
    const showIcon = kindergarten || (gradeOneAssist && question.answerFormat === "word");
    if (gradeOneAssist && !showIcon) button.classList.add("no-icon");
    const iconSrc = showIcon ? buildChoiceIconSvg(question, option) : "";
    if (iconSrc) {
      const iconWrap = document.createElement("span");
      iconWrap.className = "choice-icon-wrap";
      const img = document.createElement("img");
      img.className = "choice-icon";
      img.src = iconSrc;
      img.alt = "";
      img.setAttribute("aria-hidden", "true");
      iconWrap.appendChild(img);
      button.appendChild(iconWrap);
    }
    const text = document.createElement("span");
    text.className = "choice-text";
    text.textContent = choiceDisplayText(question, option);
    button.appendChild(text);
    button.setAttribute("aria-label", choiceDisplayText(question, option));
    if (isEarlyLearnerGrade(question.grade)) {
      button.addEventListener("pointerenter", (event) => {
        const pointerType = event.pointerType || "mouse";
        if (pointerType !== "mouse" && pointerType !== "pen") return;
        speakChoicePreview(question, option);
      });
      button.addEventListener("focus", () => {
        speakChoicePreview(question, option);
      });
    }
    ui.choiceGrid.appendChild(button);
  });
  setChoiceSelection(ui.answerInput.value);

  ui.answerArea.classList.toggle("early-choice-mode", early);
  ui.answerArea.classList.toggle("kindergarten-mode", kindergarten);
  ui.answerArea.classList.toggle("grade1-mode", gradeOneAssist);
  ui.answerLabel.textContent = kindergarten
    ? "Tap Your Answer"
    : gradeOneAssist
      ? "Tap or Type Your Answer"
      : early
        ? "Tap Your Answer Box"
        : "Your Best Answer";
  ui.answerInput.readOnly = early && !gradeOneAssist;
  ui.answerInput.inputMode = question.answerFormat === "word" ? "text" : "numeric";
  ui.answerInput.placeholder = kindergarten
    ? "Tap a picture box below"
    : gradeOneAssist
      ? "Tap a box or type your answer"
      : "Tap a choice box below";
  ui.answerLabel.classList.toggle("hidden", kindergarten);
  ui.answerInput.classList.toggle("hidden", kindergarten && !gradeOneAssist);
  if (ui.numpad) {
    const hideNumpad = kindergarten || question.answerFormat === "word" || (early && !gradeOneAssist);
    ui.numpad.classList.toggle("hidden", hideNumpad);
  }
  return true;
}

function speakChoicePreview(question, option) {
  if (!question || !state.started || state.inputLocked) return;
  if (!isEarlyLearnerGrade(question.grade)) return;
  if (state.learningView !== "question") return;

  const label = String(choiceDisplayText(question, option) || "").trim();
  if (!label) return;

  const now = Date.now();
  const previewText = `Option: ${label}`;
  if (state.choicePreviewLastText === previewText && now - state.choicePreviewLastAt < 700) return;

  state.choicePreviewLastText = previewText;
  state.choicePreviewLastAt = now;
  speakFeedback(previewText, { interrupt: false, queueIfBusy: false, dedupeMs: 700, source: "choice_preview" });
}

function clearQueuedQuestionReadAloud() {
  if (questionReadAloudTimerId) {
    window.clearTimeout(questionReadAloudTimerId);
    questionReadAloudTimerId = null;
  }
  clearPendingVoiceRequest("question_read");
}

function shouldAutoReadQuestionAloud(question, options = {}) {
  if (!question || !state.started) return false;
  if (options.readAloud === false) return false;
  if (!state.readQuestionAloudK2) return false;
  if (!isEarlyLearnerGrade(question.grade)) return false;
  if (state.learningView !== "question") return false;
  return true;
}

function questionReadAloudText(question, hasChoiceInput) {
  if (!question) return "";
  const prompt = String(displayPromptText(question) || question.symbolic || "").trim();
  if (!prompt) return "";
  const precision = precisionReminder(question);
  const interaction = hasChoiceInput
    ? isKindergartenGrade(question.grade)
      ? "Tap an answer box."
      : "Tap an answer box, or type your answer."
    : "";
  return joinSentenceParts([`Let's solve this. ${prompt}`, precision, interaction]);
}

function queueQuestionReadAloud(question, hasChoiceInput, options = {}) {
  clearQueuedQuestionReadAloud();
  if (!shouldAutoReadQuestionAloud(question, options)) return;

  const text = questionReadAloudText(question, hasChoiceInput);
  if (!text) return;

  const now = Date.now();
  const sessionId = String(question.sessionId || question.id || `${question.outcome || ""}|${question.symbolic || ""}`);
  if (state.questionReadLastSessionId === sessionId && now - state.questionReadLastAt < 700) return;

  const delay = clamp(Number(options.deferReadAloudMs) || 0, 0, 4500);
  questionReadAloudTimerId = window.setTimeout(() => {
    questionReadAloudTimerId = null;
    if (!state.started || state.learningView !== "question") return;
    if (state.currentQuestion !== question) return;

    state.questionReadLastSessionId = sessionId;
    state.questionReadLastAt = Date.now();
    speakFeedback(text, { interrupt: false, queueIfBusy: true, dedupeMs: 550, source: "question_read" });
  }, delay);
}

function ageBand() {
  if (state.grade <= 2) return "early";
  if (state.grade <= 6) return "middle";
  return "older";
}

function coachingGradeBand(question) {
  const grade = Number(question && Number.isFinite(question.grade) ? question.grade : state.grade);
  if (grade <= 1) return "k1";
  if (grade <= 4) return "g2_4";
  if (grade <= 6) return "g5_6";
  return "g7_9";
}

function coachingVoiceProfile(question) {
  const band = coachingGradeBand(question);
  const profiles = {
    k1: {
      name: "K-1",
      remediationIntro: "You are safe to make mistakes here. We will do this together, one tiny step at a time.",
      teacherLineCorrect: "You got it. Let us walk through why it works.",
      teacherLineRetry: "Nice try. Let us solve this together.",
      warmCorrect: "Yes! You got it.",
      warmRetryClose: "Let us try it again together.",
      stepLeads: ["First, ", "Next, ", "Then, ", "Now, ", "Last, "],
      precisionWhole: "Say your answer as a whole number.",
      precisionTenths: "Say your answer with 1 decimal place.",
      precisionHundredths: "Say your answer with 2 decimal places.",
      precisionFraction: "Say your answer as a simple fraction.",
      precisionWord: "Pick or say the matching word."
    },
    g2_4: {
      name: "2-4",
      remediationIntro: "Good effort. Let us rebuild this with clear picture steps and friendly math talk.",
      teacherLineCorrect: "Strong job. Here is your step-by-step proof.",
      teacherLineRetry: "Good attempt. Here is a full guided example using your exact question.",
      warmCorrect: "Great thinking.",
      warmRetryClose: "We can fix this with clear steps.",
      stepLeads: ["First, ", "Next, ", "Then, ", "After that, ", "Last, "],
      precisionWhole: "Write your answer as a whole number.",
      precisionTenths: "Write your answer to 1 decimal place (tenths).",
      precisionHundredths: "Write your answer to 2 decimal places (hundredths).",
      precisionFraction: "Write your answer as a simplified fraction.",
      precisionWord: "Choose or write the matching word."
    },
    g5_6: {
      name: "5-6",
      remediationIntro: "Thank you for the effort. Let us tighten the method step by step and check precision.",
      teacherLineCorrect: "Excellent process. Here is a worked walkthrough to confirm your method.",
      teacherLineRetry: "Thanks for attempting it. Here is a complete worked solution with strategy notes.",
      warmCorrect: "Nice precision and reasoning.",
      warmRetryClose: "Let us rebuild the strategy and try again.",
      stepLeads: ["First, ", "Next, ", "Then, ", "After that, ", "Last, "],
      precisionWhole: "Record the final answer as a whole number.",
      precisionTenths: "Record the final answer to tenths (1 decimal place).",
      precisionHundredths: "Record the final answer to hundredths (2 decimal places).",
      precisionFraction: "Record the final answer as a reduced fraction.",
      precisionWord: "Record the final answer as the correct math word."
    },
    g7_9: {
      name: "7-9",
      remediationIntro: "Productive struggle is normal. Let us diagnose the error and rebuild the full solution path.",
      teacherLineCorrect: "Well solved. Here is a full justification of your result.",
      teacherLineRetry: "Thanks for the attempt. Here is a precise worked solution tied to your error pattern.",
      warmCorrect: "Excellent reasoning.",
      warmRetryClose: "Let us correct the method and verify the result.",
      stepLeads: ["First, ", "Next, ", "Then, ", "Check your work: ", "Last, "],
      precisionWhole: "Express the final result as a whole number.",
      precisionTenths: "Express the final result to tenths (1 decimal place).",
      precisionHundredths: "Express the final result to hundredths (2 decimal places).",
      precisionFraction: "Express the final result as a simplified fraction.",
      precisionWord: "Express the final result with the correct term."
    }
  };
  return profiles[band] || profiles.g2_4;
}

function speechReadyText(text) {
  return String(text)
    .replace(/\s+/g, " ")
    .replace(/\bTeacher walkthrough\b[:\s-]*/gi, "")
    .replace(/\bPersonalized support mode\b[:\s-]*/gi, "")
    .replace(/\bMath feedback\b[:\s-]*/gi, "")
    .replace(/\bstep-by-step\b[:\s-]*/gi, "")
    .replace(/^coach:\s*/i, "")
    .replace(/\bMath:\s*/gi, "")
    .replace(/\bGuided step(?:\s+\d+)?(?:\s+of\s+\d+)?\b[:\s-]*/gi, "")
    .replace(/\bFinal step(?:\s+\d+)?(?:\s+of\s+\d+)?\b[:\s-]*/gi, "")
    .replace(/\bStep\s+(?:one|two|three|four|five|six|seven|eight|nine|ten)\b[:\s-]*/gi, "")
    .replace(/\bStep\s+\d+\s+of\s+\d+\b[:\s-]*/gi, "")
    .replace(/\bStep\s+\d+\b[:\s-]*/gi, "")
    .replace(/\s+\|\s+/g, ", ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function possessiveStudentName(name = state.studentName) {
  const cleaned = String(name || "Student").trim() || "Student";
  if (/['’]s$/i.test(cleaned) || /s['’]$/i.test(cleaned)) return cleaned;
  if (/s$/i.test(cleaned)) return `${cleaned}'`;
  return `${cleaned}'s`;
}

function isCompactLayout() {
  return Boolean(window.matchMedia && window.matchMedia("(max-width: 1260px)").matches);
}

function isSessionLayoutActive() {
  return Boolean(ui.appShell && ui.appShell.classList.contains("session-active"));
}

function updateSessionSidebarTopOffset() {
  if (!ui.appShell || !ui.topbar) return;
  const topbarBounds = ui.topbar.getBoundingClientRect();
  const targetTop = clamp(Math.round(topbarBounds.bottom + 10), 10, Math.max(80, window.innerHeight - 180));
  ui.appShell.style.setProperty("--session-sidebar-top", `${targetTop}px`);
}

function setSessionLayoutActive(active) {
  const next = Boolean(active);
  if (ui.appShell) {
    ui.appShell.classList.toggle("session-active", next);
    if (!next) {
      ui.appShell.classList.remove("session-sidebar-open");
      ui.appShell.style.removeProperty("--session-sidebar-top");
    }
  }
  if (next) {
    updateSessionSidebarTopOffset();
    setSidebarOpen(true);
    return;
  }
  setSidebarOpen(false);
}

function setSidebarOpen(open) {
  const sessionLayoutActive = isSessionLayoutActive();
  state.sidebarOpen = Boolean(open);
  if (ui.sidebarPanel) {
    if (sessionLayoutActive) {
      if (ui.appShell) {
        ui.appShell.classList.toggle("session-sidebar-open", state.sidebarOpen);
      }
      if (state.sidebarOpen) updateSessionSidebarTopOffset();
      ui.sidebarPanel.classList.toggle("open", state.sidebarOpen);
    } else if (isCompactLayout()) {
      ui.sidebarPanel.classList.toggle("open", state.sidebarOpen);
    } else {
      if (ui.appShell) ui.appShell.classList.remove("session-sidebar-open");
      ui.sidebarPanel.classList.remove("open");
    }
  }
  if (ui.toggleSidebarBtn) {
    if (sessionLayoutActive) {
      ui.toggleSidebarBtn.disabled = false;
      ui.toggleSidebarBtn.setAttribute("aria-disabled", "false");
      ui.toggleSidebarBtn.setAttribute("aria-expanded", String(state.sidebarOpen));
      ui.toggleSidebarBtn.dataset.dashboardState = state.sidebarOpen ? "showing" : "hidden";
      if (ui.toggleSidebarBtnLabel) {
        ui.toggleSidebarBtnLabel.textContent = state.sidebarOpen ? "Hide Dashboard" : "Show Dashboard";
      } else {
        ui.toggleSidebarBtn.textContent = state.sidebarOpen ? "Hide Dashboard" : "Show Dashboard";
      }
      return;
    }
    const expanded = isCompactLayout() ? state.sidebarOpen : true;
    ui.toggleSidebarBtn.setAttribute("aria-expanded", String(expanded));
    ui.toggleSidebarBtn.dataset.dashboardState = expanded ? "showing" : "hidden";
    if (ui.toggleSidebarBtnLabel) {
      ui.toggleSidebarBtnLabel.textContent = expanded ? "Close Dashboard" : "Open Dashboard";
    } else {
      ui.toggleSidebarBtn.textContent = expanded ? "Close Dashboard" : "Open Dashboard";
    }
  }
}

function setConnectionState(online) {
  state.isOnline = Boolean(online);
  if (ui.connectionStatus) {
    ui.connectionStatus.textContent = state.isOnline ? "Online" : "Offline mode";
    ui.connectionStatus.style.color = state.isOnline ? "#adffda" : "#ffd78c";
  }
  if (ui.connectionBanner) {
    if (state.isOnline) {
      ui.connectionBanner.classList.add("hidden");
      ui.connectionBanner.textContent = "";
    } else {
      ui.connectionBanner.classList.remove("hidden");
      ui.connectionBanner.textContent =
        "Offline mode: practice questions still work. External links and some voices may be unavailable.";
    }
  }
}

function playSidebarToggleChime(mode = "open") {
  if (typeof window === "undefined") return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  if (!playSidebarToggleChime.ctx) {
    playSidebarToggleChime.ctx = new AudioContextClass();
  }
  const ctx = playSidebarToggleChime.ctx;
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  const start = ctx.currentTime;
  const forwardNotes = [523.25, 659.25, 783.99];
  const notes = mode === "close" ? [...forwardNotes].reverse() : forwardNotes;
  notes.forEach((frequency, index) => {
    const offset = index * 0.055;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(frequency, start + offset);
    gain.gain.setValueAtTime(0.0001, start + offset);
    gain.gain.exponentialRampToValueAtTime(0.12, start + offset + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + offset + 0.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start + offset);
    osc.stop(start + offset + 0.22);
  });
}

function playCoinRewardChime() {
  if (typeof window === "undefined") return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  if (!playCoinRewardChime.ctx) {
    playCoinRewardChime.ctx = new AudioContextClass();
  }
  const ctx = playCoinRewardChime.ctx;
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  const start = ctx.currentTime;
  const notes = [1046.5, 1318.51, 1567.98];
  notes.forEach((frequency, index) => {
    const offset = index * 0.048;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(frequency, start + offset);
    gain.gain.setValueAtTime(0.0001, start + offset);
    gain.gain.exponentialRampToValueAtTime(0.1, start + offset + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + offset + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start + offset);
    osc.stop(start + offset + 0.16);
  });
}

function setSidebarAccordionExpanded(card, expanded, options = {}) {
  if (!card || card.dataset.accordionReady !== "true") return;
  const toggle = card.querySelector(":scope > .accordion-toggle");
  if (!toggle) return;
  const wasExpanded = card.classList.contains("expanded");
  const shouldExpand = Boolean(expanded);
  card.classList.toggle("expanded", shouldExpand);
  card.classList.toggle("collapsed", !shouldExpand);
  toggle.setAttribute("aria-expanded", String(shouldExpand));
  if (options.playSound && wasExpanded !== shouldExpand) {
    playSidebarToggleChime(options.soundMode || (shouldExpand ? "open" : "close"));
  }
}

function setupSidebarAccordionCard(card) {
  if (!card || card.dataset.accordionReady === "true") return;
  card.dataset.accordionReady = "true";
  card.classList.add("accordion-card", "collapsed");
  const heading = card.querySelector(":scope > h3");
  const title = heading ? heading.textContent.trim() : "Panel";
  if (heading) heading.remove();

  const content = document.createElement("div");
  content.className = "accordion-content";
  while (card.firstChild) {
    content.appendChild(card.firstChild);
  }

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "accordion-toggle";

  toggle.textContent = title;
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", `${title} panel`);
  toggle.addEventListener("click", () => {
    const expand = !card.classList.contains("expanded");
    setSidebarAccordionExpanded(card, expand, { playSound: true, soundMode: expand ? "open" : "close" });
  });

  card.appendChild(toggle);
  card.appendChild(content);
}

function initializeSidebarAccordions() {
  const cards = [
    ui.strandFilter ? ui.strandFilter.closest("section.sidebar-card") : null,
    ui.patGradeSelect ? ui.patGradeSelect.closest("section.sidebar-card") : null,
    ui.finalExamGradeToggles ? ui.finalExamGradeToggles.closest("section.sidebar-card") : null,
    ui.unitTestGradeSelect ? ui.unitTestGradeSelect.closest("section.sidebar-card") : null,
    ui.generateMultiplicationFlashcardsBtn ? ui.generateMultiplicationFlashcardsBtn.closest("section.sidebar-card") : null,
    ui.generateDivisionFlashcardsBtn ? ui.generateDivisionFlashcardsBtn.closest("section.sidebar-card") : null,
    ui.generateAdditionFlashcardsBtn ? ui.generateAdditionFlashcardsBtn.closest("section.sidebar-card") : null,
    ui.generateSubtractionFlashcardsBtn ? ui.generateSubtractionFlashcardsBtn.closest("section.sidebar-card") : null,
    ui.voiceAvatarSelect ? ui.voiceAvatarSelect.closest("section.sidebar-card") : null,
    ui.curriculumSourcesList ? ui.curriculumSourcesList.closest("section.sidebar-card") : null,
    ui.learningScienceSourcesList ? ui.learningScienceSourcesList.closest("section.sidebar-card") : null
  ].filter(Boolean);
  [...new Set(cards)].forEach((card) => setupSidebarAccordionCard(card));
}

function loadPreference(key, fallback = "") {
  try {
    const value = window.localStorage ? window.localStorage.getItem(key) : null;
    return value === null || value === undefined || value === "" ? fallback : value;
  } catch (_) {
    return fallback;
  }
}

function savePreference(key, value) {
  try {
    if (window.localStorage) window.localStorage.setItem(key, String(value));
  } catch (_) {}
}

const activeSubscriptionStates = new Set(["active", "trialing"]);
const defaultTrialPlanId = "starter_monthly";

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function normalizedTrialDays() {
  const value = Number(state.trialDays || 7);
  if (!Number.isFinite(value)) return 7;
  return Math.max(1, Math.min(30, Math.round(value)));
}

function trialDaysLabel() {
  return `${normalizedTrialDays()}-day`;
}

function currentPlanId() {
  return String((state.accountSubscription && state.accountSubscription.planId) || "");
}

function hasPaidSubscriptionAccess() {
  const subscription = state.accountSubscription;
  if (!subscription) return false;
  const status = normalize(subscription.status || "");
  return activeSubscriptionStates.has(status);
}

function hasUnlockedLearningAccess() {
  if (!state.requireActiveSubscription) return true;
  return Boolean(state.billingBackendReachable && state.accountUser && hasPaidSubscriptionAccess());
}

function trialGateMessage() {
  if (!state.requireActiveSubscription) {
    return "Development mode is on. Learning access is currently unlocked.";
  }
  const trialLabel = trialDaysLabel();
  if (!state.billingBackendReachable) {
    return `Billing must be online. Start the API server, then begin your ${trialLabel} free trial.`;
  }
  if (!state.accountUser) {
    return `Create an account or sign in, then start your ${trialLabel} free trial to unlock learning.`;
  }
  if (hasPaidSubscriptionAccess()) return "";
  if (state.accountUser && state.accountUser.trialConsumed) {
    return "Your free trial has already been used. Reactivate with a paid subscription to continue learning.";
  }
  return `Start your ${trialLabel} free trial to unlock full learning access.`;
}

function openBillingCardFocus() {
  setSidebarOpen(true);
  if (ui.billingCard) {
    window.requestAnimationFrame(() => {
      ui.billingCard.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
}

function billingPlanList() {
  return Array.isArray(state.billingPlans) && state.billingPlans.length ? state.billingPlans : fallbackBillingPlans;
}

function billingPlanLabel(planId) {
  const plan = billingPlanList().find((item) => item.id === planId);
  return plan ? plan.name : "No active plan";
}

function setBillingMessage(message, mode = "info") {
  if (!ui.billingMessage) return;
  ui.billingMessage.textContent = message || "";
  ui.billingMessage.classList.remove("feedback", "warn", "error", "success");
  if (!message) return;
  if (mode === "error") {
    ui.billingMessage.classList.add("feedback", "error");
    return;
  }
  if (mode === "success") {
    ui.billingMessage.classList.add("feedback", "success");
    return;
  }
  if (mode === "warn") {
    ui.billingMessage.classList.add("feedback", "warn");
  }
}

function formatSubscriptionStatus(subscription) {
  if (!subscription) return "No active subscription";
  const status = String(subscription.status || "unknown").replace(/_/g, " ");
  const suffix = subscription.cancelAtPeriodEnd ? " (cancels at period end)" : "";
  return `${status}${suffix}`;
}

function updatePlanButtons() {
  const buttons = [ui.planStarterBtn, ui.planFamilyBtn, ui.planSchoolBtn].filter(Boolean);
  const plansById = new Map(billingPlanList().map((plan) => [plan.id, plan]));
  const current = currentPlanId();
  const subscribed = hasPaidSubscriptionAccess();
  const trialLabel = `${trialDaysLabel()} free trial`;
  buttons.forEach((button) => {
    const planId = String(button.dataset.planId || "");
    const plan = plansById.get(planId);
    if (!plan) {
      button.disabled = true;
      return;
    }
    const labelBits = [plan.name];
    if (state.requireActiveSubscription && !subscribed) labelBits.push(trialLabel);
    if (plan.priceLabel) labelBits.push(plan.priceLabel);
    button.textContent = labelBits.join(" | ");
    button.title = plan.description || plan.name;
    button.classList.toggle("current-plan", subscribed && current === plan.id);
    button.classList.toggle("active-plan", current === plan.id);
    button.disabled = state.billingLoading || !state.accountUser;
  });
}

function renderBillingStatus() {
  if (ui.billingStatusText) {
    if (state.accountUser) {
      const email = state.accountUser.email || "Account";
      const plan = billingPlanLabel(currentPlanId());
      ui.billingStatusText.textContent = `${email} | ${plan} | ${formatSubscriptionStatus(state.accountSubscription)}`;
    } else if (state.billingBackendReachable) {
      ui.billingStatusText.textContent = state.requireActiveSubscription
        ? `Signed out. Sign up and start your ${trialDaysLabel()} free trial.`
        : "Signed out. Create an account or sign in to manage subscriptions.";
    } else {
      ui.billingStatusText.textContent = "Billing backend offline. Start the API server to enable SaaS billing.";
    }
  }

  if (ui.registerForm) {
    ui.registerForm.classList.toggle("hidden", Boolean(state.accountUser));
  }
  if (ui.registerEmail) ui.registerEmail.disabled = Boolean(state.accountUser) || state.billingLoading;
  if (ui.registerPassword) ui.registerPassword.disabled = Boolean(state.accountUser) || state.billingLoading;
  if (ui.registerTermsConsent) ui.registerTermsConsent.disabled = Boolean(state.accountUser) || state.billingLoading;
  if (ui.registerGuardianConsent) ui.registerGuardianConsent.disabled = Boolean(state.accountUser) || state.billingLoading;
  if (ui.registerBtn) ui.registerBtn.disabled = Boolean(state.accountUser) || state.billingLoading;
  if (ui.loginEmail) ui.loginEmail.disabled = Boolean(state.accountUser) || state.billingLoading;
  if (ui.loginPassword) ui.loginPassword.disabled = Boolean(state.accountUser) || state.billingLoading;
  if (ui.loginBtn) ui.loginBtn.disabled = Boolean(state.accountUser) || state.billingLoading;
  if (ui.logoutBtn) ui.logoutBtn.disabled = !state.accountUser || state.billingLoading;
  if (ui.manageBillingBtn) ui.manageBillingBtn.disabled = !state.accountUser || !hasPaidSubscriptionAccess() || state.billingLoading;
  if (ui.refreshBillingBtn) ui.refreshBillingBtn.disabled = state.billingLoading;
  updatePlanButtons();
}

function setAssessmentGeneratorsLocked() {
  const shouldLock = !hasUnlockedLearningAccess();
  [
    ui.generatePatBtn,
    ui.togglePatAnswersBtn,
    ui.takePatTestBtn,
    ui.exportPatWordBtn,
    ui.exportPatGoogleBtn,
    ui.generateUnitTestBtn,
    ui.toggleUnitTestAnswersBtn,
    ui.takeUnitTestBtn,
    ui.exportUnitTestWordBtn,
    ui.exportUnitTestGoogleBtn,
    ui.generateMultiplicationFlashcardsBtn,
    ui.takeMultiplicationFlashcardsBtn,
    ui.exportMultiplicationWordBtn,
    ui.exportMultiplicationGoogleBtn,
    ui.generateDivisionFlashcardsBtn,
    ui.takeDivisionFlashcardsBtn,
    ui.exportDivisionWordBtn,
    ui.exportDivisionGoogleBtn,
    ui.generateAdditionFlashcardsBtn,
    ui.takeAdditionFlashcardsBtn,
    ui.exportAdditionWordBtn,
    ui.exportAdditionGoogleBtn,
    ui.generateSubtractionFlashcardsBtn,
    ui.takeSubtractionFlashcardsBtn,
    ui.exportSubtractionWordBtn,
    ui.exportSubtractionGoogleBtn,
    ui.generateFinalExamBtn,
    ui.toggleFinalExamAnswersBtn,
    ui.takeFinalExamTestBtn,
    ui.exportFinalExamWordBtn,
    ui.exportFinalExamGoogleBtn
  ].forEach((button) => {
    if (button) button.disabled = shouldLock;
  });
  [ui.unitTestMeta, ui.multiplicationMeta, ui.divisionMeta, ui.additionMeta, ui.subtractionMeta, ui.finalExamMeta].forEach((node) => {
    if (!node) return;
    node.classList.toggle("feature-locked", shouldLock);
  });
  if (ui.patMeta) {
    ui.patMeta.classList.toggle("feature-locked", shouldLock);
  }
  if (shouldLock) {
    const lockMessage = `Start ${trialDaysLabel()} free trial to unlock this generator.`;
    if (ui.patMeta) ui.patMeta.textContent = lockMessage;
    if (ui.unitTestMeta) ui.unitTestMeta.textContent = lockMessage;
    if (ui.multiplicationMeta) ui.multiplicationMeta.textContent = lockMessage;
    if (ui.divisionMeta) ui.divisionMeta.textContent = lockMessage;
    if (ui.additionMeta) ui.additionMeta.textContent = lockMessage;
    if (ui.subtractionMeta) ui.subtractionMeta.textContent = lockMessage;
    if (ui.finalExamMeta) ui.finalExamMeta.textContent = lockMessage;
    if (state.assessmentRunner.open) {
      closeAssessmentRunner();
    }
    return;
  }
  if (ui.unitTestMeta && !state.unitTestSet.length) ui.unitTestMeta.textContent = "Generate a unit test to open your outcome-aligned test bank.";
  if (state.unitTestSet.length) renderUnitTestSet();
  if (ui.multiplicationMeta && !state.multiplicationFlashcardsSet.length) {
    ui.multiplicationMeta.textContent = "Generate a flash-card deck to begin multiplication practice.";
  }
  if (state.multiplicationFlashcardsSet.length) renderMultiplicationFlashcardsSet();
  if (ui.divisionMeta && !state.divisionFlashcardsSet.length) {
    ui.divisionMeta.textContent = "Generate a flash-card deck to begin division practice.";
  }
  if (state.divisionFlashcardsSet.length) renderDivisionFlashcardsSet();
  if (ui.additionMeta && !state.additionFlashcardsSet.length) {
    ui.additionMeta.textContent = "Generate a flash-card deck to begin addition practice.";
  }
  if (state.additionFlashcardsSet.length) renderAdditionFlashcardsSet();
  if (ui.subtractionMeta && !state.subtractionFlashcardsSet.length) {
    ui.subtractionMeta.textContent = "Generate a flash-card deck to begin subtraction practice.";
  }
  if (state.subtractionFlashcardsSet.length) renderSubtractionFlashcardsSet();
  if (ui.finalExamMeta && !state.finalExamSet.length) {
    ui.finalExamMeta.textContent = "Choose grades and outcomes, then generate a cumulative final exam.";
  }
  if (state.finalExamSet.length) renderFinalExamSet();
  if (ui.patMeta && !state.patSet.length) {
    ui.patMeta.textContent = "Generate a PAT or Diploma set to begin practice.";
  }
  if (state.patSet.length) renderPatSet();
}

function applyEntitlementGate() {
  if (!state.requireActiveSubscription) {
    if (ui.trialGateBanner) ui.trialGateBanner.classList.add("hidden");
    if (ui.startBtn) {
      ui.startBtn.textContent = "Launch Numera";
      ui.startBtn.classList.remove("start-btn-locked");
    }
    if (!state.started) {
      setLearningEnabled(false);
      if (ui.questionTitle) ui.questionTitle.textContent = "Start a Personalized Learning Session";
      if (ui.questionMeta) {
        ui.questionMeta.textContent = "Set learner details to launch outcomes-aligned practice with targeted feedback.";
      }
    }
    setAssessmentGeneratorsLocked();
    return;
  }

  const unlocked = hasUnlockedLearningAccess();
  const message = trialGateMessage();
  if (ui.trialGateBanner) {
    ui.trialGateBanner.classList.toggle("hidden", unlocked);
  }
  if (ui.trialGateText && !unlocked) {
    ui.trialGateText.textContent = message;
  }
  if (ui.trialGateHeading) {
    ui.trialGateHeading.textContent = `Start Your ${trialDaysLabel()} Free Trial`;
  }
  if (ui.trialGateBtn) {
    if (!state.accountUser) {
      ui.trialGateBtn.textContent = "Create Account to Continue";
    } else if (hasPaidSubscriptionAccess()) {
      ui.trialGateBtn.textContent = "Launch Numera";
    } else {
      ui.trialGateBtn.textContent = `Start ${trialDaysLabel()} Free Trial`;
    }
  }
  if (ui.startBtn) {
    if (unlocked) {
      ui.startBtn.textContent = "Launch Numera";
    } else if (state.accountUser) {
      ui.startBtn.textContent = `Start ${trialDaysLabel()} Free Trial`;
    } else {
      ui.startBtn.textContent = `Unlock with ${trialDaysLabel()} Trial`;
    }
    ui.startBtn.classList.toggle("start-btn-locked", !unlocked);
  }

  if (!unlocked) {
    clearPendingAdvance();
    setLearningEnabled(false);
    setInputLocked(true);
    if (ui.questionTitle) ui.questionTitle.textContent = `Start a ${trialDaysLabel()} Free Trial to Unlock Learning`;
    if (ui.questionMeta) {
      ui.questionMeta.textContent =
        "Create an account and activate your free trial to begin personalized lessons.";
    }
    if (state.started) {
      state.started = false;
      setSessionLayoutActive(false);
      setLearningView("onboarding");
    }
  } else if (!state.started) {
    setLearningEnabled(false);
    if (ui.questionTitle) ui.questionTitle.textContent = "Start a Personalized Learning Session";
    if (ui.questionMeta) {
      ui.questionMeta.textContent = "Set learner details to launch outcomes-aligned practice with targeted feedback.";
    }
  }

  setAssessmentGeneratorsLocked();
}

async function billingApi(path, options = {}) {
  const config = {
    method: options.method || "GET",
    credentials: "include",
    headers: {
      ...(options.headers || {})
    }
  };
  if (options.body !== undefined) {
    config.headers["Content-Type"] = "application/json";
    config.body = JSON.stringify(options.body);
  }

  const response = await fetch(path, config);
  let payload = {};
  try {
    payload = await response.json();
  } catch (_) {}
  if (!response.ok) {
    const message = payload && payload.error ? payload.error : `Billing request failed (${response.status}).`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }
  return payload;
}

function setBillingLoading(loading) {
  state.billingLoading = Boolean(loading);
  renderBillingStatus();
}

async function refreshBillingState(options = {}) {
  const silent = Boolean(options.silent);
  const wasAuthenticated = Boolean(state.accountUser);
  try {
    const data = await billingApi("/api/auth/session");
    state.billingBackendReachable = true;
    state.accountUser = data && data.authenticated ? data.user || null : null;
    state.accountSubscription = data && data.subscription ? data.subscription : null;
    state.accountEntitlement = (data && data.entitlement) || (state.accountUser ? "free" : "demo");
    if (data && data.billingPolicy && Number.isFinite(Number(data.billingPolicy.trialDays))) {
      state.trialDays = Math.max(1, Math.min(30, Math.round(Number(data.billingPolicy.trialDays))));
      state.trialCardRequired = Boolean(data.billingPolicy.cardRequiredForTrial);
      state.requireActiveSubscription = Boolean(data.billingPolicy.requireActiveSubscription);
    } else {
      state.requireActiveSubscription = false;
    }
    if (Array.isArray(data && data.plans) && data.plans.length) {
      state.billingPlans = data.plans;
    } else if (!state.billingPlans.length) {
      state.billingPlans = [...fallbackBillingPlans];
    }
    if (!silent) {
      if (!state.requireActiveSubscription) {
        if (state.accountUser) {
          setBillingMessage("Account connected. Billing controls are ready. Learning access is unlocked in development mode.", "success");
        } else {
          setBillingMessage("Development mode is on. Learning access is unlocked; sign in only if you want billing features.", "warn");
        }
      } else if (state.accountUser) {
        if (hasPaidSubscriptionAccess()) {
          setBillingMessage("Subscription active. Learning access is unlocked.", "success");
        } else {
          setBillingMessage(trialGateMessage(), "warn");
        }
      } else {
        setBillingMessage(trialGateMessage(), "warn");
      }
    }
  } catch (error) {
    state.billingBackendReachable = false;
    state.accountUser = null;
    state.accountSubscription = null;
    state.accountEntitlement = "demo";
    state.requireActiveSubscription = false;
    if (!silent) {
      setBillingMessage("Billing server is not reachable. Run the SaaS API to enable recurring payments.", "warn");
    }
  } finally {
    renderBillingStatus();
    applyEntitlementGate();
  }

  const nowAuthenticated = Boolean(state.accountUser);
  if (nowAuthenticated && state.started && state.learnerProfile) {
    syncLearnerProfileWithCloud({ forcePull: !wasAuthenticated, background: true });
  } else if (!nowAuthenticated) {
    clearLearnerProfileCloudSyncQueue();
  }
}

async function handleRegisterSubmit(event) {
  if (event) event.preventDefault();
  const email = normalizeEmail(ui.registerEmail ? ui.registerEmail.value : "");
  const password = String((ui.registerPassword && ui.registerPassword.value) || "");
  const acceptedTerms = Boolean(ui.registerTermsConsent && ui.registerTermsConsent.checked);
  const acceptedGuardianAttestation = Boolean(ui.registerGuardianConsent && ui.registerGuardianConsent.checked);
  if (!email || !password) {
    setBillingMessage("Enter email and password to create your account.", "warn");
    return;
  }
  if (password.length < 8) {
    setBillingMessage("Use a password with at least 8 characters.", "warn");
    return;
  }
  if (!acceptedTerms) {
    setBillingMessage("Please accept the Terms and Privacy Policy to continue.", "warn");
    return;
  }
  if (!acceptedGuardianAttestation) {
    setBillingMessage("Please confirm you are a parent/guardian or authorized adult.", "warn");
    return;
  }

  setBillingLoading(true);
  try {
    await billingApi("/api/auth/register", {
      method: "POST",
      body: {
        email,
        password,
        acceptedTerms,
        acceptedPrivacy: acceptedTerms,
        acceptedGuardianAttestation
      }
    });
    if (ui.registerEmail) ui.registerEmail.value = "";
    if (ui.registerPassword) ui.registerPassword.value = "";
    if (ui.registerTermsConsent) ui.registerTermsConsent.checked = false;
    if (ui.registerGuardianConsent) ui.registerGuardianConsent.checked = false;
    await refreshBillingState({ silent: true });
    if (state.started && state.learnerProfile) {
      await syncLearnerProfileWithCloud({ forcePull: true, background: false });
      initializeOutcomeStats();
      renderProgress();
    }
    if (state.requireActiveSubscription) {
      setBillingMessage(`Account created. Choose a plan to start your ${trialDaysLabel()} free trial.`, "success");
    } else {
      setBillingMessage("Account created. Learning access is unlocked in development mode.", "success");
    }
    openBillingCardFocus();
  } catch (error) {
    setBillingMessage(error.message || "Could not create account.", "error");
  } finally {
    setBillingLoading(false);
  }
}

async function handleLoginSubmit(event) {
  if (event) event.preventDefault();
  const email = normalizeEmail(ui.loginEmail ? ui.loginEmail.value : "");
  const password = String((ui.loginPassword && ui.loginPassword.value) || "");
  if (!email || !password) {
    setBillingMessage("Enter your email and password to sign in.", "warn");
    return;
  }

  setBillingLoading(true);
  try {
    await billingApi("/api/auth/login", {
      method: "POST",
      body: { email, password }
    });
    if (ui.loginPassword) ui.loginPassword.value = "";
    await refreshBillingState({ silent: true });
    if (state.started && state.learnerProfile) {
      await syncLearnerProfileWithCloud({ forcePull: true, background: false });
      initializeOutcomeStats();
      renderProgress();
    }
    if (!state.requireActiveSubscription) {
      setBillingMessage("Signed in. Learning access is unlocked in development mode.", "success");
    } else if (hasPaidSubscriptionAccess()) {
      setBillingMessage("Signed in. Subscription active and learning is unlocked.", "success");
    } else {
      setBillingMessage(trialGateMessage(), "warn");
      openBillingCardFocus();
    }
  } catch (error) {
    setBillingMessage(error.message || "Sign-in failed.", "error");
  } finally {
    setBillingLoading(false);
  }
}

async function handleLogout() {
  setBillingLoading(true);
  try {
    clearLearnerProfileCloudSyncQueue();
    await billingApi("/api/auth/logout", { method: "POST" });
    state.accountUser = null;
    state.accountSubscription = null;
    state.accountEntitlement = "demo";
    if (state.requireActiveSubscription) {
      setBillingMessage(`Signed out. Start your ${trialDaysLabel()} free trial to unlock access.`, "warn");
    } else {
      setBillingMessage("Signed out.", "success");
    }
  } catch (error) {
    setBillingMessage(error.message || "Sign out failed.", "error");
  } finally {
    setBillingLoading(false);
    renderBillingStatus();
    applyEntitlementGate();
  }
}

async function beginCheckoutForPlan(planId) {
  if (!state.accountUser) {
    setBillingMessage("Sign in first, then choose a plan.", "warn");
    openBillingCardFocus();
    return;
  }
  setBillingLoading(true);
  try {
    const payload = await billingApi("/api/billing/checkout-session", {
      method: "POST",
      body: { planId }
    });
    if (payload && payload.url) {
      window.location.href = payload.url;
      return;
    }
    setBillingMessage("Checkout session created, but no redirect URL was returned.", "warn");
  } catch (error) {
    setBillingMessage(error.message || "Could not start checkout.", "error");
  } finally {
    setBillingLoading(false);
  }
}

function handleTrialGateAction() {
  if (!state.requireActiveSubscription) {
    startSession();
    return;
  }
  if (!state.billingBackendReachable) {
    setBillingMessage(trialGateMessage(), "warn");
    openBillingCardFocus();
    return;
  }
  if (!state.accountUser) {
    setBillingMessage(trialGateMessage(), "warn");
    openBillingCardFocus();
    if (ui.registerEmail) ui.registerEmail.focus();
    return;
  }
  if (hasPaidSubscriptionAccess()) {
    startSession();
    return;
  }
  beginCheckoutForPlan(defaultTrialPlanId);
}

async function openBillingPortal() {
  if (!state.accountUser) {
    setBillingMessage("Sign in first to manage billing.", "warn");
    return;
  }
  setBillingLoading(true);
  try {
    const payload = await billingApi("/api/billing/portal-session", {
      method: "POST",
      body: {}
    });
    if (payload && payload.url) {
      window.location.href = payload.url;
      return;
    }
    setBillingMessage("Billing portal is unavailable for this account.", "warn");
  } catch (error) {
    setBillingMessage(error.message || "Could not open billing portal.", "error");
  } finally {
    setBillingLoading(false);
  }
}

function handleBillingRedirectState() {
  try {
    const url = new URL(window.location.href);
    const status = url.searchParams.get("billing");
    if (!status) return;
    if (status === "success") {
      setBillingMessage("Trial/subscription checkout completed. Refreshing access status...", "success");
      refreshBillingState({ silent: true });
    } else if (status === "cancel") {
      setBillingMessage("Checkout was cancelled. Start your free trial whenever you're ready.", "warn");
    } else if (status === "portal") {
      setBillingMessage("Billing portal updated. Refreshing subscription status...", "success");
      refreshBillingState({ silent: true });
    }
    url.searchParams.delete("billing");
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  } catch (_) {}
}

function slugifyProfileId(text) {
  return String(text || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function learnerProfileStorageKey(studentName, grade) {
  const safeName = slugifyProfileId(studentName) || "student";
  const safeGrade = Number.isFinite(Number(grade)) ? String(Number(grade)) : "0";
  return `${learnerProfileStoragePrefix}:${safeName}:g${safeGrade}`;
}

function nowIso() {
  return new Date().toISOString();
}

function pushRecentBoolean(list, value, maxLength = 12) {
  const target = Array.isArray(list) ? list : [];
  target.unshift(Boolean(value));
  if (target.length > maxLength) target.length = maxLength;
  return target;
}

function normalizeOwnedAvatarItems(value) {
  if (!Array.isArray(value)) return [];
  return uniqueValues(
    value
      .map((itemId) => String(itemId || "").trim())
      .filter((itemId) => Boolean(avatarShopItemById[itemId]))
  );
}

function normalizeEquippedAvatarItems(value, ownedItems) {
  const owned = new Set(Array.isArray(ownedItems) ? ownedItems : []);
  const equipped = value && typeof value === "object" ? value : {};
  const normalized = { ...defaultAvatarEquip };
  avatarShopSlots.forEach((slot) => {
    const itemId = String(equipped[slot] || "none").trim();
    const item = avatarShopItemById[itemId];
    if (item && item.slot === slot && owned.has(itemId)) {
      normalized[slot] = itemId;
    } else {
      normalized[slot] = "none";
    }
  });
  return normalized;
}

function ensureLearnerEconomy(profile) {
  if (!profile || typeof profile !== "object") return;
  profile.coins = Math.max(0, Math.floor(Number(profile.coins || 0)));
  profile.ownedItems = normalizeOwnedAvatarItems(profile.ownedItems);
  profile.equippedItems = normalizeEquippedAvatarItems(profile.equippedItems, profile.ownedItems);
}

function createEmptyLearnerProfile(studentName, grade) {
  const stamp = nowIso();
  return {
    version: learnerProfileVersion,
    studentName: String(studentName || "Student"),
    grade: Number(grade) || 0,
    createdAt: stamp,
    lastActiveAt: stamp,
    totals: { attempts: 0, correct: 0 },
    outcomes: {},
    concepts: {},
    errors: {},
    history: [],
    coins: 0,
    ownedItems: [],
    equippedItems: { ...defaultAvatarEquip }
  };
}

function ensureOutcomeProfileRecord(profile, outcomeId) {
  if (!profile.outcomes) profile.outcomes = {};
  if (!profile.outcomes[outcomeId]) {
    profile.outcomes[outcomeId] = { attempts: 0, correct: 0, recent: [] };
  }
  const row = profile.outcomes[outcomeId];
  row.attempts = Number(row.attempts || 0);
  row.correct = Number(row.correct || 0);
  row.recent = Array.isArray(row.recent) ? row.recent.map(Boolean).slice(0, 12) : [];
  return row;
}

function ensureConceptProfileRecord(profile, concept) {
  if (!profile.concepts) profile.concepts = {};
  const key = String(concept || "generic");
  if (!profile.concepts[key]) {
    profile.concepts[key] = {
      attempts: 0,
      correct: 0,
      recent: [],
      errorCounts: {},
      formatErrors: 0,
      scaffoldTier: 1,
      lastSeenAt: "",
      lastErrorTag: ""
    };
  }
  const row = profile.concepts[key];
  row.attempts = Number(row.attempts || 0);
  row.correct = Number(row.correct || 0);
  row.recent = Array.isArray(row.recent) ? row.recent.map(Boolean).slice(0, 12) : [];
  row.errorCounts = row.errorCounts && typeof row.errorCounts === "object" ? row.errorCounts : {};
  row.formatErrors = Number(row.formatErrors || 0);
  row.scaffoldTier = clamp(Number(row.scaffoldTier || 1), 1, 3);
  row.lastSeenAt = String(row.lastSeenAt || "");
  row.lastErrorTag = String(row.lastErrorTag || "");
  return row;
}

function normalizeLearnerProfile(raw, studentName, grade) {
  const profile = createEmptyLearnerProfile(studentName, grade);
  if (!raw || typeof raw !== "object") return profile;

  profile.version = Number(raw.version || learnerProfileVersion);
  profile.studentName = String(raw.studentName || studentName || "Student");
  profile.grade = Number.isFinite(Number(raw.grade)) ? Number(raw.grade) : Number(grade) || 0;
  profile.createdAt = String(raw.createdAt || profile.createdAt);
  profile.lastActiveAt = String(raw.lastActiveAt || profile.lastActiveAt);
  profile.totals = {
    attempts: Number(raw.totals && raw.totals.attempts ? raw.totals.attempts : 0),
    correct: Number(raw.totals && raw.totals.correct ? raw.totals.correct : 0)
  };
  profile.outcomes = raw.outcomes && typeof raw.outcomes === "object" ? raw.outcomes : {};
  profile.concepts = raw.concepts && typeof raw.concepts === "object" ? raw.concepts : {};
  profile.errors = raw.errors && typeof raw.errors === "object" ? raw.errors : {};
  profile.coins = Number(raw.coins || 0);
  profile.ownedItems = raw.ownedItems;
  profile.equippedItems = raw.equippedItems;
  profile.history = Array.isArray(raw.history)
    ? raw.history
        .slice(0, 220)
        .map((item) => ({
          ts: String(item && item.ts ? item.ts : ""),
          outcome: String(item && item.outcome ? item.outcome : ""),
          concept: String(item && item.concept ? item.concept : "generic"),
          correct: Boolean(item && item.correct),
          errorTag: String(item && item.errorTag ? item.errorTag : ""),
          answer: String(item && item.answer ? item.answer : ""),
          formatIssue: Boolean(item && item.formatIssue)
        }))
    : [];

  Object.keys(profile.outcomes).forEach((outcomeId) => ensureOutcomeProfileRecord(profile, outcomeId));
  Object.keys(profile.concepts).forEach((concept) => ensureConceptProfileRecord(profile, concept));
  ensureLearnerEconomy(profile);
  return profile;
}

function loadLearnerProfile(studentName, grade) {
  const key = learnerProfileStorageKey(studentName, grade);
  state.learnerProfileKey = key;
  try {
    const rawValue = window.localStorage ? window.localStorage.getItem(key) : null;
    if (!rawValue) {
      const fresh = createEmptyLearnerProfile(studentName, grade);
      state.learnerProfile = fresh;
      return fresh;
    }
    const parsed = JSON.parse(rawValue);
    const normalized = normalizeLearnerProfile(parsed, studentName, grade);
    state.learnerProfile = normalized;
    return normalized;
  } catch (_) {
    const fresh = createEmptyLearnerProfile(studentName, grade);
    state.learnerProfile = fresh;
    return fresh;
  }
}

function hasCloudProfileSyncSession() {
  return Boolean(state.accountUser && state.billingBackendReachable);
}

function learnerProfileLastActiveMs(profile) {
  if (!profile || !profile.lastActiveAt) return 0;
  const parsed = Date.parse(String(profile.lastActiveAt));
  return Number.isFinite(parsed) ? parsed : 0;
}

function learnerProfileAttemptCount(profile) {
  if (!profile || !profile.totals) return 0;
  const attempts = Number(profile.totals.attempts || 0);
  return Number.isFinite(attempts) ? attempts : 0;
}

function learnerProfileHasProgress(profile) {
  if (!profile) return false;
  if (learnerProfileAttemptCount(profile) > 0) return true;
  return Array.isArray(profile.history) && profile.history.length > 0;
}

function learnerProfilesEqual(a, b) {
  try {
    return JSON.stringify(a || {}) === JSON.stringify(b || {});
  } catch (_) {
    return false;
  }
}

function clearLearnerProfileCloudSyncQueue() {
  if (learnerProfileCloudSyncTimerId) {
    clearTimeout(learnerProfileCloudSyncTimerId);
    learnerProfileCloudSyncTimerId = null;
  }
  learnerProfileCloudSyncInFlight = false;
  learnerProfileCloudSyncQueued = false;
}

async function fetchLearnerProfileFromCloud(studentName, grade) {
  if (!hasCloudProfileSyncSession()) return null;
  const query = new URLSearchParams({
    learnerName: String(studentName || "Student"),
    grade: String(Number.isFinite(Number(grade)) ? Number(grade) : 0)
  });
  try {
    const payload = await billingApi(`/api/learners/profile?${query.toString()}`);
    if (!payload || !payload.profile) return null;
    return normalizeLearnerProfile(payload.profile, studentName, grade);
  } catch (error) {
    if (error && error.status === 401) {
      state.accountUser = null;
      state.accountSubscription = null;
      state.accountEntitlement = "demo";
      clearLearnerProfileCloudSyncQueue();
      renderBillingStatus();
      applyEntitlementGate();
    } else if (error && error.status === 403) {
      state.accountSubscription = null;
      state.accountEntitlement = "demo";
      renderBillingStatus();
      applyEntitlementGate();
    }
    return null;
  }
}

async function pushLearnerProfileToCloud(options = {}) {
  if (!hasCloudProfileSyncSession()) return false;
  if (!state.started || !state.learnerProfile) return false;

  if (learnerProfileCloudSyncInFlight && !options.force) {
    learnerProfileCloudSyncQueued = true;
    return false;
  }

  if (learnerProfileCloudSyncTimerId) {
    clearTimeout(learnerProfileCloudSyncTimerId);
    learnerProfileCloudSyncTimerId = null;
  }

  const profileSnapshot = normalizeLearnerProfile(state.learnerProfile, state.studentName, state.grade);
  const payloadBody = {
    learnerName: state.studentName,
    grade: state.grade,
    profile: profileSnapshot,
    profileVersion: learnerProfileVersion,
    lastActiveAt: String(profileSnapshot.lastActiveAt || "")
  };

  learnerProfileCloudSyncInFlight = true;
  try {
    const payload = await billingApi("/api/learners/profile", {
      method: "PUT",
      body: payloadBody
    });
    if (payload && payload.profile) {
      const normalizedRemote = normalizeLearnerProfile(payload.profile, state.studentName, state.grade);
      if (!learnerProfilesEqual(state.learnerProfile, normalizedRemote)) {
        state.learnerProfile = normalizedRemote;
        saveLearnerProfile({ skipCloud: true, touchLastActive: false });
        initializeOutcomeStats();
        renderProgress();
      }
      if (payload && payload.stale) {
        state.targetDifficulty = learnerBaselineDifficulty(state.targetDifficulty);
      }
    }
    return true;
  } catch (error) {
    if (error && error.status === 401) {
      state.accountUser = null;
      state.accountSubscription = null;
      state.accountEntitlement = "demo";
      clearLearnerProfileCloudSyncQueue();
      renderBillingStatus();
      applyEntitlementGate();
    } else if (error && error.status === 403) {
      state.accountSubscription = null;
      state.accountEntitlement = "demo";
      renderBillingStatus();
      applyEntitlementGate();
    }
    return false;
  } finally {
    learnerProfileCloudSyncInFlight = false;
    if (learnerProfileCloudSyncQueued) {
      learnerProfileCloudSyncQueued = false;
      scheduleLearnerProfileCloudSync(300);
    }
  }
}

function scheduleLearnerProfileCloudSync(delayMs = learnerProfileCloudSyncDelayMs) {
  if (!hasCloudProfileSyncSession()) return;
  if (!state.started || !state.learnerProfile) return;
  if (learnerProfileCloudSyncTimerId) clearTimeout(learnerProfileCloudSyncTimerId);
  learnerProfileCloudSyncTimerId = setTimeout(() => {
    learnerProfileCloudSyncTimerId = null;
    pushLearnerProfileToCloud({ background: true });
  }, Math.max(120, Number(delayMs) || learnerProfileCloudSyncDelayMs));
}

async function syncLearnerProfileWithCloud(options = {}) {
  if (!hasCloudProfileSyncSession()) return state.learnerProfile;
  if (!state.learnerProfile) loadLearnerProfile(state.studentName, state.grade);

  const localProfile = normalizeLearnerProfile(state.learnerProfile, state.studentName, state.grade);
  const cloudProfile = await fetchLearnerProfileFromCloud(state.studentName, state.grade);
  if (!cloudProfile) {
    if (learnerProfileHasProgress(localProfile)) {
      if (options.background) {
        scheduleLearnerProfileCloudSync(200);
      } else {
        await pushLearnerProfileToCloud({ force: true });
      }
    }
    return localProfile;
  }

  const localMs = learnerProfileLastActiveMs(localProfile);
  const cloudMs = learnerProfileLastActiveMs(cloudProfile);
  const localAttempts = learnerProfileAttemptCount(localProfile);
  const cloudAttempts = learnerProfileAttemptCount(cloudProfile);
  let chosen = localProfile;
  let shouldPushLocal = false;

  if (cloudMs > localMs + 1000) {
    chosen = cloudProfile;
  } else if (localMs > cloudMs + 1000) {
    chosen = localProfile;
    shouldPushLocal = true;
  } else if (cloudAttempts > localAttempts) {
    chosen = cloudProfile;
  } else if (localAttempts > cloudAttempts) {
    chosen = localProfile;
    shouldPushLocal = true;
  } else if (!learnerProfilesEqual(localProfile, cloudProfile)) {
    if (options.forcePull) {
      chosen = cloudProfile;
    } else {
      chosen = localProfile;
      shouldPushLocal = true;
    }
  }

  if (!learnerProfilesEqual(state.learnerProfile, chosen)) {
    state.learnerProfile = chosen;
    saveLearnerProfile({ skipCloud: true, touchLastActive: false });
    initializeOutcomeStats();
    renderProgress();
  }

  if (shouldPushLocal) {
    if (options.background) {
      scheduleLearnerProfileCloudSync(200);
    } else {
      await pushLearnerProfileToCloud({ force: true });
    }
  }

  return state.learnerProfile;
}

function saveLearnerProfile(options = {}) {
  if (!state.learnerProfile) return;
  const touchLastActive = options.touchLastActive !== false;
  ensureLearnerEconomy(state.learnerProfile);
  state.learnerProfile.version = learnerProfileVersion;
  state.learnerProfile.studentName = state.studentName || state.learnerProfile.studentName;
  state.learnerProfile.grade = Number.isFinite(Number(state.grade)) ? Number(state.grade) : state.learnerProfile.grade;
  if (touchLastActive) state.learnerProfile.lastActiveAt = nowIso();
  const key = state.learnerProfileKey || learnerProfileStorageKey(state.studentName, state.grade);
  state.learnerProfileKey = key;
  try {
    if (window.localStorage) window.localStorage.setItem(key, JSON.stringify(state.learnerProfile));
  } catch (_) {}
  if (!options.skipCloud) {
    scheduleLearnerProfileCloudSync();
  }
}

function listGradeConcepts(grade = state.grade) {
  const concepts = new Set();
  const outcomes = getOutcomesForGrade(grade);
  outcomes.forEach((outcome) => {
    conceptsForOutcome(outcome, grade).forEach((concept) => concepts.add(concept));
  });
  if (!concepts.size) {
    const strandMap = strandConceptsByGrade[grade] || {};
    Object.values(strandMap).forEach((items) => {
      (items || []).forEach((concept) => concepts.add(concept));
    });
  }
  return [...concepts];
}

function conceptFriendlyName(concept) {
  const labels = {
    count: "counting",
    pattern: "patterns",
    elapsed_time: "elapsed time",
    transform_2d: "shape transformations",
    addition: "addition",
    subtraction: "subtraction",
    place_value: "place value",
    multiplication: "multiplication",
    division: "division",
    fractions: "fractions",
    decimal_add: "decimal operations",
    integers: "integers",
    order_ops: "order of operations",
    equation_one_step: "one-step equations",
    expression_substitute: "substitution",
    linear_equation: "linear equations",
    linear_relation_table: "linear relations from tables",
    percent: "percent",
    ratio_rate: "rate and ratio",
    perimeter: "perimeter",
    area: "area",
    surface_area: "surface area",
    angles: "angles",
    volume: "volume",
    shape_name: "shape names",
    compare_measure: "measurement comparisons",
    data_tally: "data tallies",
    data_mean: "mean from data",
    two_way_table: "two-way table analysis",
    probability_simple: "probability",
    probability_compound: "compound probability",
    pythagorean: "Pythagorean reasoning",
    exponent: "exponents",
    scientific_notation: "scientific notation"
  };
  return labels[concept] || String(concept || "this skill").replace(/_/g, " ");
}

function conceptRecentAccuracy(record) {
  if (!record) return 0.5;
  const recent = Array.isArray(record.recent) ? record.recent : [];
  if (!recent.length) {
    const attempts = Number(record.attempts || 0);
    const correct = Number(record.correct || 0);
    return attempts > 0 ? correct / attempts : 0.5;
  }
  return recent.reduce((sum, item) => sum + (item ? 1 : 0), 0) / recent.length;
}

function conceptNeedScore(concept) {
  if (!state.learnerProfile || !state.learnerProfile.concepts) return 0.5;
  const row = state.learnerProfile.concepts[concept];
  if (!row) return 0.46;
  const attempts = Number(row.attempts || 0);
  const correct = Number(row.correct || 0);
  const accuracy = attempts > 0 ? correct / attempts : 0.5;
  const recentAccuracy = conceptRecentAccuracy(row);
  const strongestError = Math.max(0, ...Object.values(row.errorCounts || {}).map((count) => Number(count || 0)));
  const baseNeed = 1 - (accuracy * 0.62 + recentAccuracy * 0.38);
  const noveltyBoost = attempts === 0 ? 0.16 : 0;
  const errorPersistence = clamp((strongestError - 1) * 0.08, 0, 0.3);
  const formatWeight = clamp(Number(row.formatErrors || 0) * 0.03, 0, 0.2);
  return clamp(baseNeed + noveltyBoost + errorPersistence + formatWeight, 0, 1);
}

function conceptChallengeDifficulty(concept) {
  const need = conceptNeedScore(concept);
  return clamp(Math.round(achievementScale.length - need * (achievementScale.length - 1)), 1, achievementScale.length);
}

function weakestConceptsForGrade(limit = 3) {
  const concepts = listGradeConcepts(state.grade);
  if (!concepts.length) return [];
  return [...concepts].sort((a, b) => conceptNeedScore(b) - conceptNeedScore(a)).slice(0, Math.max(1, limit));
}

function conceptTrailingStreak(concept, expectedCorrect) {
  if (!state.learnerProfile || !Array.isArray(state.learnerProfile.history)) return 0;
  const history = state.learnerProfile.history;
  let streak = 0;
  for (const item of history) {
    if (item.concept !== concept) continue;
    if (Boolean(item.correct) === Boolean(expectedCorrect)) {
      streak += 1;
      continue;
    }
    break;
  }
  return streak;
}

function inferScaffoldTierFromConcept(record, errorTag, projectedErrorCount = 0) {
  if (!record) return 1;
  const recentAccuracy = conceptRecentAccuracy(record);
  const formatErrors = Number(record.formatErrors || 0);
  const existing = Number((record.errorCounts || {})[errorTag] || 0);
  const repeated = Math.max(existing, Number(projectedErrorCount || 0));
  if (recentAccuracy < 0.55 || repeated >= 3 || formatErrors >= 3) return 3;
  if (recentAccuracy < 0.75 || repeated >= 2 || formatErrors >= 2) return 2;
  return 1;
}

function buildPersonalizationInsight(question, errorTag, correct) {
  const fallback = {
    concept: question && question.concept ? question.concept : "generic",
    conceptName: conceptFriendlyName(question && question.concept ? question.concept : "generic"),
    attempts: 0,
    recentAccuracy: 0.5,
    repeatedErrorCount: 0,
    scaffoldTier: 1,
    recovering: false,
    correctStreak: correct ? 1 : 0
  };
  if (!question || !state.learnerProfile) return fallback;

  const concept = question.concept || "generic";
  const row = ensureConceptProfileRecord(state.learnerProfile, concept);
  const priorErrorCount = Number((row.errorCounts || {})[errorTag] || 0);
  const projectedErrorCount = correct ? priorErrorCount : priorErrorCount + 1;
  const previousConceptAttempt = (state.learnerProfile.history || []).find((item) => item.concept === concept);
  const recovering = Boolean(correct && previousConceptAttempt && !previousConceptAttempt.correct);
  const correctStreak = correct ? conceptTrailingStreak(concept, true) + 1 : 0;
  const scaffoldTier = inferScaffoldTierFromConcept(row, errorTag, projectedErrorCount);

  return {
    concept,
    conceptName: conceptFriendlyName(concept),
    attempts: Number(row.attempts || 0),
    recentAccuracy: conceptRecentAccuracy(row),
    repeatedErrorCount: projectedErrorCount,
    scaffoldTier,
    recovering,
    correctStreak
  };
}

function recordLearnerAttempt(question, correct, errorTag, userAnswer = "", options = {}) {
  if (!question) return;
  if (!state.learnerProfile) {
    state.learnerProfile = createEmptyLearnerProfile(state.studentName, state.grade);
  }
  const profile = state.learnerProfile;
  const countAsAttempt = options.countAsAttempt !== false;
  const formatIssue = Boolean(options.formatIssue);
  const tag = formatIssue ? "format_precision" : errorTag || "generic";
  const stamp = nowIso();

  const outcomeRow = ensureOutcomeProfileRecord(profile, question.outcome);
  const conceptRow = ensureConceptProfileRecord(profile, question.concept || "generic");

  if (countAsAttempt) {
    profile.totals.attempts = Number(profile.totals.attempts || 0) + 1;
    if (correct) {
      profile.totals.correct = Number(profile.totals.correct || 0) + 1;
      profile.coins = Math.max(0, Number(profile.coins || 0) + coinRewardPerCorrect);
    }
    outcomeRow.attempts += 1;
    if (correct) outcomeRow.correct += 1;
    pushRecentBoolean(outcomeRow.recent, correct, 12);
    conceptRow.attempts += 1;
    if (correct) conceptRow.correct += 1;
    pushRecentBoolean(conceptRow.recent, correct, 12);
  }

  if (!correct || formatIssue) {
    profile.errors[tag] = Number(profile.errors[tag] || 0) + 1;
    conceptRow.errorCounts[tag] = Number(conceptRow.errorCounts[tag] || 0) + 1;
    conceptRow.lastErrorTag = tag;
  }

  if (formatIssue) {
    conceptRow.formatErrors = Number(conceptRow.formatErrors || 0) + 1;
  } else if (correct && conceptRow.formatErrors > 0) {
    conceptRow.formatErrors = Math.max(0, conceptRow.formatErrors - 1);
  }

  conceptRow.lastSeenAt = stamp;
  conceptRow.scaffoldTier = inferScaffoldTierFromConcept(conceptRow, tag, Number(conceptRow.errorCounts[tag] || 0));

  profile.lastActiveAt = stamp;
  profile.history.unshift({
    ts: stamp,
    outcome: question.outcome,
    concept: question.concept || "generic",
    correct: Boolean(correct),
    errorTag: correct && !formatIssue ? "" : tag,
    answer: toText(userAnswer).trim().slice(0, 48),
    formatIssue
  });
  if (profile.history.length > 220) profile.history.length = 220;

  saveLearnerProfile();
}

function learnerBaselineDifficulty(defaultDifficulty) {
  const concepts = listGradeConcepts(state.grade);
  if (!concepts.length) return defaultDifficulty;
  const needs = concepts.map((concept) => conceptNeedScore(concept));
  const avgNeed = needs.length ? needs.reduce((sum, value) => sum + value, 0) / needs.length : 0.5;
  const suggested = clamp(Math.round(achievementScale.length - avgNeed * (achievementScale.length - 1)), 1, achievementScale.length);
  return clamp(Math.round((defaultDifficulty + suggested) / 2), 1, achievementScale.length);
}

function initializeGradeSelector() {
  gradeLabels.forEach((label, idx) => {
    const option = document.createElement("option");
    option.value = String(idx);
    const gradeText = label === "K" ? "Kindergarten" : `Grade ${label}`;
    option.textContent = gradeText;
    ui.gradeSelect.appendChild(option);
  });
}

function getOutcomesForGrade(grade = state.grade) {
  return curriculum[grade] || [];
}

function initializeOutcomeStats() {
  state.outcomeStats = {};
  for (const outcome of getOutcomesForGrade()) {
    const source = state.learnerProfile && state.learnerProfile.outcomes ? state.learnerProfile.outcomes[outcome.id] : null;
    state.outcomeStats[outcome.id] = source
      ? {
          attempts: Number(source.attempts || 0),
          correct: Number(source.correct || 0),
          recent: Array.isArray(source.recent) ? source.recent.slice(0, 8).map(Boolean) : []
        }
      : { attempts: 0, correct: 0, recent: [] };
  }
}

function renderCurriculumSources() {
  const rows = [
    ...curriculumSources.map(
      (source) => `<li><a href="${source.url}" target="_blank" rel="noopener noreferrer">${source.label}</a></li>`
    ),
    `<li>${outcomeSourceNote}</li>`
  ];
  ui.curriculumSourcesList.innerHTML = rows.join("");
}

function renderLearningScienceSources() {
  if (!ui.learningScienceSourcesList) return;
  ui.learningScienceSourcesList.innerHTML = learningScienceSources
    .map((source) => `<li><a href="${source.url}" target="_blank" rel="noopener noreferrer">${source.label}</a></li>`)
    .join("");
}

function renderStrandAndOutcomeFilters() {
  const outcomes = getOutcomesForGrade();
  const strands = [...new Set(outcomes.map((outcome) => outcome.strand))].sort();
  if (state.selectedStrand !== "all" && !strands.includes(state.selectedStrand)) {
    state.selectedStrand = "all";
  }

  ui.strandFilter.innerHTML = [`<option value="all">All Strands</option>`, ...strands.map((strand) => `<option value="${strand}">${strand}</option>`)].join("");
  ui.strandFilter.value = state.selectedStrand;

  const outcomesForSelection =
    state.selectedStrand === "all" ? outcomes : outcomes.filter((outcome) => outcome.strand === state.selectedStrand);

  const grouped = {};
  for (const outcome of outcomesForSelection) {
    if (!grouped[outcome.strand]) grouped[outcome.strand] = [];
    grouped[outcome.strand].push(outcome);
  }

  const allOutcomeLabel = state.selectedStrand === "all" ? "All Outcomes" : `All Outcomes in ${state.selectedStrand}`;
  const outcomeOptions = [`<option value="all">${allOutcomeLabel}</option>`];
  for (const strand of Object.keys(grouped).sort()) {
    outcomeOptions.push(`<optgroup label="${strand}">`);
    for (const outcome of grouped[strand]) {
      outcomeOptions.push(`<option value="${outcome.id}">${escapeHtml(outcomeOptionLabel(outcome, 64))}</option>`);
    }
    outcomeOptions.push("</optgroup>");
  }

  if (state.selectedOutcome !== "all" && !outcomesForSelection.some((outcome) => outcome.id === state.selectedOutcome)) {
    state.selectedOutcome = "all";
  }

  ui.outcomeSelect.innerHTML = outcomeOptions.join("");
  ui.outcomeSelect.value = state.selectedOutcome;
}

function masteryForOutcome(outcomeId) {
  const stat = state.outcomeStats[outcomeId];
  if (!stat) return 1;
  const attempts = Number(stat.attempts || 0);
  const correct = Number(stat.correct || 0);
  const recent = Array.isArray(stat.recent) ? stat.recent : [];
  const accuracy = attempts > 0 ? correct / attempts : 0.5;
  const recentAccuracy = recent.length ? recent.reduce((sum, item) => sum + (item ? 1 : 0), 0) / recent.length : accuracy;
  const evidenceScore = accuracy * 0.65 + recentAccuracy * 0.35;

  if (attempts === 0) return 1;
  if (attempts >= 3 && evidenceScore < 0.35) return 0;
  if (evidenceScore < 0.5) return 1;
  if (evidenceScore < 0.65) return 2;
  if (evidenceScore < 0.78) return 3;
  if (evidenceScore < 0.9) return 4;
  return attempts >= 8 && recentAccuracy >= 0.9 ? 5 : 4;
}

function outcomeLevel(score) {
  const index = clamp(Math.round(Number(score) || 0), 0, achievementScale.length - 1);
  return achievementScale[index].label;
}

function outcomeDescriptor(score) {
  const index = clamp(Math.round(Number(score) || 0), 0, achievementScale.length - 1);
  return achievementScale[index].descriptor;
}

function outcomeProgressWidth(score) {
  const index = clamp(Math.round(Number(score) || 0), 0, achievementScale.length - 1);
  if (achievementScale.length <= 1) return 100;
  return Math.round((index / (achievementScale.length - 1)) * 100);
}

function outcomeChallengeDifficulty(outcomeId) {
  return clamp(masteryForOutcome(outcomeId) + 1, 1, achievementScale.length);
}

function outcomeEvidenceText(outcomeId) {
  const stat = state.outcomeStats[outcomeId];
  if (!stat || !stat.attempts) return "Evidence: starting baseline";
  return `Evidence: ${stat.correct} correct checks in ${stat.attempts} attempts`;
}

function buildQuestionTemplates() {
  const templates = [];
  for (const [gradeKey, outcomes] of Object.entries(curriculum)) {
    const grade = Number(gradeKey);
    outcomes.forEach((outcome) => {
      const conceptList = conceptsForOutcome(outcome, grade);
      for (const concept of conceptList) {
        for (const achievement of achievementScale) {
          templates.push({
            id: `${outcome.id}-${concept}-${achievement.id}`,
            grade,
            outcome: outcome.id,
            strand: outcome.strand,
            concept,
            difficulty: achievement.difficulty,
            achievementBand: achievement.label
          });
        }
      }
    });
  }
  return templates;
}

const questionTemplates = buildQuestionTemplates();

function questionKeyValue(value, field = "") {
  if (Array.isArray(value)) {
    const values = value.map((item) => questionKeyValue(item, field));
    if (field === "choices" || field === "accepted") values.sort();
    return `[${values.join(",")}]`;
  }
  if (value && typeof value === "object") {
    const keys = Object.keys(value).sort();
    return `{${keys.map((key) => `${key}:${questionKeyValue(value[key], key)}`).join(",")}}`;
  }
  if (value === null || value === undefined) return "";
  if (typeof value === "number") return Number.isFinite(value) ? String(value) : "";
  if (typeof value === "boolean") return value ? "1" : "0";
  return String(value).trim();
}

function questionKey(question) {
  if (!question || typeof question !== "object") return "";
  const ignored = new Set(["sessionId"]);
  const keys = Object.keys(question)
    .filter((key) => !ignored.has(key))
    .sort();
  return keys.map((key) => `${key}:${questionKeyValue(question[key], key)}`).join("|");
}

function unknownTokenForQuestion(question) {
  return Number(question && question.grade) <= 2 ? "?" : "x";
}

function padTwoDigits(value) {
  return String(Math.max(0, Math.floor(Number(value) || 0))).padStart(2, "0");
}

function clockLabelFromMinutes(totalMinutes) {
  const safe = Math.max(0, Math.floor(Number(totalMinutes) || 0));
  const minutesInDay = 24 * 60;
  const wrapped = ((safe % minutesInDay) + minutesInDay) % minutesInDay;
  const hour24 = Math.floor(wrapped / 60);
  const minute = wrapped % 60;
  const hour12 = ((hour24 + 11) % 12) + 1;
  return `${hour12}:${padTwoDigits(minute)}`;
}

function shapeClueForAnswer(answer) {
  const shape = normalize(answer);
  if (shape === "triangle") return "3 sides and 3 vertices";
  if (shape === "square") return "4 equal sides and 4 right angles";
  if (shape === "hexagon") return "6 equal sides";
  if (shape === "circle") return "one curved side and perfectly round (no corners)";
  if (shape === "oval") return "one curved side and stretched wider than tall";
  if (shape === "rectangle") return "2 long sides and 2 short sides with 4 right angles";
  return "Look at the sides and corners.";
}

function transformNarrativeForAnswer(question) {
  const answer = normalize((question && (question.answer || question.transformAnswer)) || "");
  if (answer === "slide" || answer === "translation") {
    return "The shape slides right with no turn.";
  }
  if (answer === "flip" || answer === "reflection") {
    return "The shape is mirrored across a vertical line.";
  }
  if (answer === "turn" || answer === "rotation") {
    return "The shape turns a quarter-turn around a point.";
  }
  return String((question && question.pictorial) || "").trim();
}

function canonicalPatternSequence(question) {
  if (!question || typeof question !== "object") return [];
  const fromField = Array.isArray(question.patternVisible)
    ? question.patternVisible.map((shape) => normalize(shape)).filter(Boolean)
    : [];
  if (fromField.length) return fromField.slice(0, 8);
  return String(question.pictorial || "")
    .split(",")
    .map((item) => normalize(item))
    .filter((item) => item && item !== "?")
    .slice(0, 8);
}

function canonicalPictorialText(question) {
  if (!question || typeof question !== "object") return "";
  const concept = String(question.concept || "");

  if (concept === "count") {
    return Number(question.grade) <= 2 ? "Count the objects in the visual model." : "Count the stars in the visual model.";
  }

  if (concept === "pattern") {
    const seq = canonicalPatternSequence(question);
    return seq.length ? `${seq.join(", ")}, ?` : "Look at the pattern. What comes next?";
  }

  if (concept === "shape_name") {
    const clue = String(question.shapeClue || "").trim() || shapeClueForAnswer(question.answer);
    return `Visual clue: ${clue}.`;
  }

  if (concept === "transform_2d") {
    return transformNarrativeForAnswer(question);
  }

  if (concept === "elapsed_time") {
    const startHour = Number(question.startHour);
    const startMinute = Number(question.startMinute);
    const endHour = Number(question.endHour);
    const endMinute = Number(question.endMinute);
    if (Number.isFinite(startHour) && Number.isFinite(startMinute) && Number.isFinite(endHour) && Number.isFinite(endMinute)) {
      const startTotal = startHour * 60 + startMinute;
      const endTotal = endHour * 60 + endMinute;
      return `Timeline from ${clockLabelFromMinutes(startTotal)} to ${clockLabelFromMinutes(endTotal)}`;
    }
  }

  return String(question.pictorial || "").trim();
}

function modelAlignedAnswer(question) {
  if (!question || typeof question !== "object") return null;
  const concept = String(question.concept || "");
  const numeric = (value) => Number(value);
  const finite = (value) => Number.isFinite(Number(value));
  const numericText = (value) => (Number.isFinite(Number(value)) ? formatNumber(Number(value)) : "");
  const wholeText = (value) => (Number.isFinite(Number(value)) ? String(Math.round(Number(value))) : "");

  if (concept === "count") {
    const count = Number(question.count);
    if (Number.isFinite(count)) return wholeText(count);
    return null;
  }

  if (concept === "addition" && finite(question.a) && finite(question.b)) {
    return wholeText(numeric(question.a) + numeric(question.b));
  }

  if (concept === "subtraction" && finite(question.a) && finite(question.b)) {
    return wholeText(numeric(question.a) - numeric(question.b));
  }

  if (concept === "place_value" && finite(question.hundreds) && finite(question.tens) && finite(question.ones)) {
    return wholeText(numeric(question.hundreds) * 100 + numeric(question.tens) * 10 + numeric(question.ones));
  }

  if (concept === "multiplication" && finite(question.groups) && finite(question.each)) {
    return wholeText(numeric(question.groups) * numeric(question.each));
  }

  if (concept === "division" && finite(question.divisor) && finite(question.quotient)) {
    return wholeText(numeric(question.quotient));
  }

  if (concept === "fractions") {
    const mode = String(question.fractionMode || "model");
    if (mode === "common_denom_op" && finite(question.n1) && finite(question.d1) && finite(question.n2)) {
      const denominator = Number(question.d1);
      const numerator =
        String(question.op || "+") === "-"
          ? Number(question.n1) - Number(question.n2)
          : Number(question.n1) + Number(question.n2);
      if (denominator !== 0) return simplifyFraction(numerator, denominator);
    }
    if (mode === "multiply_whole" && finite(question.whole) && finite(question.n1) && finite(question.d1) && Number(question.d1) !== 0) {
      return simplifyFraction(Number(question.whole) * Number(question.n1), Number(question.d1));
    }
    if (mode === "fraction_operation" && finite(question.n1) && finite(question.d1) && finite(question.n2) && finite(question.d2)) {
      const op = String(question.op || "x");
      const n1 = Number(question.n1);
      const d1 = Number(question.d1);
      const n2 = Number(question.n2);
      const d2 = Number(question.d2);
      if (!d1 || !d2 || (op === "÷" && !n2)) return null;
      const numerator = op === "÷" ? n1 * d2 : n1 * n2;
      const denominator = op === "÷" ? d1 * n2 : d1 * d2;
      if (!denominator) return null;
      return simplifyFraction(numerator, denominator);
    }
    if (finite(question.numerator) && finite(question.denominator) && Number(question.denominator) !== 0) {
      return simplifyFraction(Number(question.numerator), Number(question.denominator));
    }
    return null;
  }

  if (concept === "decimal_add" && finite(question.decA) && finite(question.decB)) {
    return Number(Number(question.decA) + Number(question.decB)).toFixed(2);
  }

  if (concept === "integers" && finite(question.a) && finite(question.b)) {
    return wholeText(numeric(question.a) + numeric(question.b));
  }

  if (concept === "order_ops" && finite(question.a) && finite(question.b) && finite(question.c)) {
    return wholeText(numeric(question.a) + numeric(question.b) * numeric(question.c));
  }

  if (concept === "equation_one_step" && finite(question.rhs) && finite(question.c)) {
    return wholeText(numeric(question.rhs) - numeric(question.c));
  }

  if (concept === "expression_substitute" && finite(question.m) && finite(question.x) && finite(question.b)) {
    return wholeText(numeric(question.m) * numeric(question.x) + numeric(question.b));
  }

  if (concept === "linear_equation" && finite(question.m) && finite(question.rhs) && finite(question.b) && Number(question.m) !== 0) {
    return numericText((Number(question.rhs) - Number(question.b)) / Number(question.m));
  }

  if (concept === "linear_relation_table") {
    const mode = String(question.relationMode || "table_value");
    if (mode === "rate" && finite(question.m)) return wholeText(question.m);
    if (finite(question.targetY)) return wholeText(question.targetY);
    if (finite(question.m) && finite(question.b) && finite(question.targetX)) {
      return wholeText(Number(question.m) * Number(question.targetX) + Number(question.b));
    }
    return null;
  }

  if (concept === "percent" && finite(question.pct) && finite(question.base)) {
    return numericText((Number(question.pct) * Number(question.base)) / 100);
  }

  if (concept === "ratio_rate" && finite(question.distance) && finite(question.time) && Number(question.time) !== 0) {
    return Number(Number(question.distance) / Number(question.time)).toFixed(1);
  }

  if (concept === "perimeter" && finite(question.length) && finite(question.width)) {
    return wholeText(2 * (Number(question.length) + Number(question.width)));
  }

  if (concept === "area" && finite(question.length) && finite(question.width)) {
    return wholeText(Number(question.length) * Number(question.width));
  }

  if (concept === "surface_area" && finite(question.l) && finite(question.w) && finite(question.h)) {
    return wholeText(2 * (Number(question.l) * Number(question.w) + Number(question.l) * Number(question.h) + Number(question.w) * Number(question.h)));
  }

  if (concept === "angles" && finite(question.known)) {
    return wholeText(180 - Number(question.known));
  }

  if (concept === "volume" && finite(question.l) && finite(question.w) && finite(question.h)) {
    return wholeText(Number(question.l) * Number(question.w) * Number(question.h));
  }

  if (concept === "elapsed_time") {
    if (finite(question.duration)) return wholeText(question.duration);
    if (finite(question.startHour) && finite(question.startMinute) && finite(question.endHour) && finite(question.endMinute)) {
      const start = Number(question.startHour) * 60 + Number(question.startMinute);
      let end = Number(question.endHour) * 60 + Number(question.endMinute);
      if (end < start) end += 12 * 60;
      return wholeText(end - start);
    }
    return null;
  }

  if (concept === "data_tally" && finite(question.apples) && finite(question.bananas) && finite(question.grapes)) {
    const values = [
      { key: "apples", value: Number(question.apples) },
      { key: "bananas", value: Number(question.bananas) },
      { key: "grapes", value: Number(question.grapes) }
    ];
    const mode = String(question.dataTallyMode || "most");
    if (mode === "difference") {
      const sorted = [...values].sort((a, b) => b.value - a.value);
      return wholeText(sorted[0].value - sorted[1].value);
    }
    if (mode === "total_two") {
      const pair = Array.isArray(question.totalPair) && question.totalPair.length >= 2 ? question.totalPair : ["apples", "bananas"];
      const first = values.find((item) => item.key === pair[0]);
      const second = values.find((item) => item.key === pair[1]);
      if (!first || !second) return null;
      return wholeText(first.value + second.value);
    }
    const max = [...values].sort((a, b) => b.value - a.value)[0];
    return max ? max.key : null;
  }

  if (concept === "data_mean" && Array.isArray(question.values) && question.values.length) {
    const values = question.values.map((value) => Number(value)).filter((value) => Number.isFinite(value));
    if (!values.length) return null;
    const sum = values.reduce((total, value) => total + value, 0);
    return Number(sum / values.length).toFixed(1);
  }

  if (concept === "two_way_table" && finite(question.a1) && finite(question.a2) && finite(question.b1) && finite(question.b2)) {
    const mode = String(question.twoWayMode || "row_total");
    if (mode === "row_total") return wholeText(Number(question.a1) + Number(question.a2));
    if (mode === "column_total") return wholeText(Number(question.a2) + Number(question.b2));
    return wholeText(Math.abs(Number(question.a1) - Number(question.b1)));
  }

  if (concept === "probability_simple" && finite(question.favorable) && finite(question.total) && Number(question.total) !== 0) {
    return simplifyFraction(Number(question.favorable), Number(question.total));
  }

  if (concept === "probability_compound" && finite(question.red) && finite(question.blue) && Number(question.red) > 0 && Number(question.blue) > 0) {
    const total = Number(question.red) + Number(question.blue);
    return simplifyFraction(Number(question.red) * Math.max(0, Number(question.blue) - 1), total * (total - 1));
  }

  if (concept === "pythagorean") {
    if (finite(question.c)) return wholeText(question.c);
    if (finite(question.a) && finite(question.b)) return numericText(Math.sqrt(Number(question.a) ** 2 + Number(question.b) ** 2));
    return null;
  }

  if (concept === "exponent" && finite(question.base) && finite(question.power)) {
    return wholeText(Number(question.base) ** Number(question.power));
  }

  if (concept === "scientific_notation" && finite(question.coefficient) && finite(question.exponent)) {
    return wholeText(Math.round(Number(question.coefficient) * 10 ** Number(question.exponent)));
  }

  return null;
}

function synchronizeQuestionModelIntegrity(question) {
  if (!question || typeof question !== "object") return question;
  const concept = String(question.concept || "");
  const alignedAnswer = modelAlignedAnswer(question);
  if (alignedAnswer !== null && alignedAnswer !== "") {
    question.answer = alignedAnswer;
  }

  if (concept === "division" && Number.isFinite(Number(question.divisor)) && Number.isFinite(Number(question.quotient))) {
    question.dividend = Number(question.divisor) * Number(question.quotient);
    question.symbolic = `${question.dividend} ÷ ${question.divisor} = ?`;
    question.answerFormat = "whole";
  }

  if (concept === "equation_one_step" && Number.isFinite(Number(question.c)) && Number.isFinite(Number(question.rhs))) {
    if (Number(question.grade) <= 2) {
      question.symbolic = `Find the missing number: ${question.c} + ? = ${question.rhs}`;
      question.pictorial = `Missing-number balance: ${question.c} + ? = ${question.rhs}`;
    } else {
      question.symbolic = `Solve for x: x + ${question.c} = ${question.rhs}`;
      question.pictorial = `Balance model: x + ${question.c} = ${question.rhs}`;
    }
    question.answerFormat = "whole";
  }

  if (concept === "data_tally") {
    const mode = String(question.dataTallyMode || "most");
    question.answerFormat = mode === "most" ? "word" : "whole";
  }

  const formatByConcept = {
    fractions: "fraction",
    decimal_add: "decimal_hundredths",
    ratio_rate: "decimal_tenths",
    data_mean: "decimal_tenths",
    pattern: "word",
    shape_name: "word",
    transform_2d: "word",
    compare_measure: "word",
    probability_simple: "fraction",
    probability_compound: "fraction"
  };
  if (formatByConcept[concept]) {
    question.answerFormat = formatByConcept[concept];
  } else if (!question.answerFormat) {
    question.answerFormat = "whole";
  }

  return question;
}

function synchronizePictorialQuestion(question) {
  if (!question || typeof question !== "object") return question;
  synchronizeQuestionModelIntegrity(question);
  if (String(question.concept || "") === "pattern") {
    const seq = canonicalPatternSequence(question);
    if (seq.length) question.patternVisible = seq;
  }
  if (String(question.concept || "") === "shape_name" && !String(question.shapeClue || "").trim()) {
    question.shapeClue = shapeClueForAnswer(question.answer);
  }
  const caption = canonicalPictorialText(question);
  if (caption) question.pictorial = caption;
  return question;
}

function makeVariant(template) {
  const q = {
    ...template,
    sessionId: `${template.id}-${state.questionSerial++}`,
    pictorial: "",
    symbolic: "",
    answer: "",
    accepted: [],
    choices: [],
    answerFormat: "whole"
  };
  const challenge = clamp(Number(q.difficulty) || 3, 1, achievementScale.length);
  const challengeMultiplier = 0.58 + challenge * 0.11;
  const scaledCap = (base, min = 2) => Math.max(min, Math.round(base * challengeMultiplier));
  const scaledSigned = (base, min = 4) => Math.max(min, Math.round(base * (0.7 + challenge * 0.14)));
  const outcomeId = String(q.outcome || "");
  const primaryGrade = Number(q.grade) <= 2;
  q.achievementBand = q.achievementBand || outcomeLevel(challenge - 1);

  if (q.concept === "count") {
    let count = randInt(2, Math.min(24, scaledCap(12, 4)));
    if (outcomeId === "K-N1") {
      count = randInt(1, Math.min(10, scaledCap(8, 4)));
    } else if (outcomeId === "K-N2") {
      count = randInt(1, Math.min(8, scaledCap(6, 3)));
    }
    q.pictorial = primaryGrade ? "Count the objects in the visual model." : "Count the stars in the visual model.";
    q.symbolic = primaryGrade ? "How many objects are there?" : "How many stars are there?";
    q.answer = String(count);
    q.answerFormat = "whole";
    q.count = count;
  } else if (q.concept === "pattern") {
    const shapePool = ["triangle", "circle", "square", "rectangle", "hexagon", "oval"];
    const patternFamily = pickOne(["AB", "AAB", "ABB"]);
    const a = pickOne(shapePool);
    const b = pickOne(shapePool.filter((shape) => shape !== a));
    const length = randInt(5, 8);
    const seq = [];

    while (seq.length < length) {
      if (patternFamily === "AAB") {
        seq.push(a, a, b);
      } else if (patternFamily === "ABB") {
        seq.push(a, b, b);
      } else {
        seq.push(a, b);
      }
    }

    const visible = seq.slice(0, length);
    const answer = seq[length];
    const distractors = shuffle(shapePool.filter((shape) => shape !== answer)).slice(0, 3);
    q.patternVisible = visible;
    q.symbolic = "Look at the pattern. What comes next?";
    q.answer = answer;
    q.answerFormat = "word";
    q.choices = [answer, ...distractors];
  } else if (q.concept === "addition") {
    let a = 0;
    let b = 0;
    if (outcomeId === "1-N2") {
      const total = randInt(4, 20);
      a = randInt(1, total - 1);
      b = total - a;
    } else if (outcomeId === "2-N2") {
      const total = randInt(8, 100);
      a = randInt(2, total - 2);
      b = total - a;
    } else if (outcomeId === "4-N2") {
      const max = randInt(1200, 10000);
      a = randInt(150, max - 100);
      b = randInt(50, max - a);
    } else if (outcomeId === "5-N1") {
      const max = randInt(120000, 1000000);
      a = randInt(1200, max - 800);
      b = randInt(600, max - a);
    } else if (outcomeId === "6-N1") {
      const max = randInt(5000, 120000);
      a = randInt(600, max - 450);
      b = randInt(300, max - a);
    } else if (outcomeId === "3-N1") {
      const total = randInt(120, 999);
      a = randInt(30, total - 20);
      b = total - a;
    } else {
      const baseMax = q.grade <= 1 ? 20 : q.grade <= 3 ? 120 : 400;
      const max = scaledCap(baseMax, 8);
      a = randInt(2, max);
      b = randInt(1, Math.max(2, Math.floor(max / 3)));
    }
    q.a = a;
    q.b = b;
    q.pictorial = `${a} counters and ${b} more counters`;
    q.symbolic = `${a} + ${b} = ?`;
    q.answer = String(a + b);
    q.answerFormat = "whole";
  } else if (q.concept === "subtraction") {
    let a = 0;
    let b = 0;
    if (outcomeId === "1-N2") {
      a = randInt(4, 20);
      b = randInt(1, a - 1);
    } else if (outcomeId === "2-N2") {
      a = randInt(10, 100);
      b = randInt(1, a - 1);
    } else if (outcomeId === "4-N2") {
      a = randInt(1500, 10000);
      b = randInt(100, a - 80);
    } else if (outcomeId === "5-N1") {
      a = randInt(18000, 1000000);
      b = randInt(700, a - 500);
    } else if (outcomeId === "6-N1") {
      a = randInt(2500, 120000);
      b = randInt(350, a - 200);
    } else if (outcomeId === "3-N1") {
      a = randInt(120, 999);
      b = randInt(20, a - 10);
    } else {
      const max = scaledCap(q.grade <= 2 ? 90 : 350, 10);
      a = randInt(10, max);
      b = randInt(2, Math.min(a - 1, Math.floor(max / 2)));
    }
    q.a = a;
    q.b = b;
    q.pictorial = `${a} counters, remove ${b}`;
    q.symbolic = `${a} - ${b} = ?`;
    q.answer = String(a - b);
    q.answerFormat = "whole";
  } else if (q.concept === "place_value") {
    let hundreds = 0;
    let tens = 0;
    let ones = 0;
    if (outcomeId === "1-N1") {
      const value = randInt(10, 99);
      hundreds = Math.floor(value / 100);
      tens = Math.floor((value % 100) / 10);
      ones = value % 10;
    } else if (outcomeId === "2-N1") {
      const value = randInt(10, 100);
      hundreds = Math.floor(value / 100);
      tens = Math.floor((value % 100) / 10);
      ones = value % 10;
    } else if (outcomeId === "3-N1") {
      const value = randInt(100, 999);
      hundreds = Math.floor(value / 100);
      tens = Math.floor((value % 100) / 10);
      ones = value % 10;
    } else {
      hundreds = q.grade >= 3 ? randInt(0, Math.min(9, Math.max(2, challenge + 2))) : 0;
      tens = randInt(1, Math.min(9, Math.max(3, challenge + 3)));
      ones = randInt(0, Math.min(9, Math.max(3, challenge + 2)));
    }
    q.hundreds = hundreds;
    q.tens = tens;
    q.ones = ones;
    const placeParts = [];
    if (hundreds > 0) placeParts.push(`${hundreds} hundreds`);
    placeParts.push(`${tens} tens`);
    placeParts.push(`${ones} ones`);
    q.pictorial = placeParts.join(", ");
    q.symbolic = `Write the number made by ${placeParts.join(", ")}.`;
    q.answer = String(hundreds * 100 + tens * 10 + ones);
    q.answerFormat = "whole";
  } else if (q.concept === "multiplication") {
    let groups = randInt(2, Math.min(16, scaledCap(q.grade <= 4 ? 10 : 12, 4)));
    let each = randInt(2, Math.min(18, scaledCap(q.grade <= 4 ? 10 : 15, 4)));
    if (outcomeId === "3-N2") {
      groups = randInt(2, 10);
      each = randInt(2, 10);
    } else if (outcomeId === "4-N1") {
      groups = randInt(2, 9);
      each = randInt(100, 999);
    } else if (outcomeId === "5-N2") {
      groups = randInt(10, 99);
      each = randInt(100, 999);
    } else if (outcomeId === "6-N1") {
      groups = randInt(10, 99);
      each = randInt(10, 999);
    }
    q.groups = groups;
    q.each = each;
    q.pictorial = `${groups} equal groups with ${each} in each group`;
    q.symbolic = `${groups} x ${each} = ?`;
    q.answer = String(groups * each);
    q.answerFormat = "whole";
  } else if (q.concept === "division") {
    let divisor = randInt(2, Math.min(16, scaledCap(12, 4)));
    let quotient = randInt(2, Math.min(16, scaledCap(12, 4)));
    if (outcomeId === "3-N2") {
      divisor = randInt(2, 10);
      quotient = randInt(2, 10);
    } else if (outcomeId === "4-N1") {
      divisor = randInt(2, 9);
      quotient = randInt(12, 110);
      while (divisor * quotient < 100 || divisor * quotient > 999) {
        divisor = randInt(2, 9);
        quotient = randInt(12, 110);
      }
    } else if (outcomeId === "6-N1") {
      divisor = randInt(2, 12);
      quotient = randInt(10, 180);
    }
    const dividend = divisor * quotient;
    q.divisor = divisor;
    q.quotient = quotient;
    q.dividend = dividend;
    q.pictorial = `${dividend} items split into ${divisor} equal groups`;
    q.symbolic = `${dividend} ÷ ${divisor} = ?`;
    q.answer = String(quotient);
    q.answerFormat = "whole";
  } else if (q.concept === "fractions") {
    if (outcomeId === "5-N2") {
      const denominator = pickOne([4, 5, 6, 8, 10, 12]);
      const op = Math.random() < 0.5 ? "+" : "-";
      let n1 = randInt(1, denominator - 1);
      let n2 = randInt(1, denominator - 1);
      if (op === "-" && n2 >= n1) {
        n1 = randInt(2, denominator - 1);
        n2 = randInt(1, n1 - 1);
      }
      const resultNumerator = op === "+" ? n1 + n2 : n1 - n2;
      q.fractionMode = "common_denom_op";
      q.op = op;
      q.n1 = n1;
      q.d1 = denominator;
      q.n2 = n2;
      q.d2 = denominator;
      q.numerator = n1;
      q.denominator = denominator;
      q.pictorial = `${n1}/${denominator} ${op} ${n2}/${denominator}`;
      q.symbolic = `${n1}/${denominator} ${op} ${n2}/${denominator} = ? Write in simplest form.`;
      q.answer = simplifyFraction(resultNumerator, denominator);
      q.answerFormat = "fraction";
    } else if (outcomeId === "6-N1") {
      const denominator = pickOne([2, 3, 4, 5, 6, 8, 10, 12]);
      const numerator = randInt(1, denominator - 1);
      const whole = randInt(2, 9);
      q.fractionMode = "multiply_whole";
      q.n1 = numerator;
      q.d1 = denominator;
      q.whole = whole;
      q.numerator = numerator;
      q.denominator = denominator;
      q.pictorial = `${whole} groups of ${numerator}/${denominator}`;
      q.symbolic = `${whole} x ${numerator}/${denominator} = ? Write in simplest form.`;
      q.answer = simplifyFraction(whole * numerator, denominator);
      q.answerFormat = "fraction";
    } else if (outcomeId === "7-N1") {
      const d1 = pickOne([2, 3, 4, 5, 6, 8, 10, 12]);
      const d2 = pickOne([2, 3, 4, 5, 6, 8, 10, 12]);
      const n1 = randInt(1, d1 - 1);
      const n2 = randInt(1, d2 - 1);
      const op = Math.random() < 0.5 ? "x" : "÷";
      const resultNumerator = op === "x" ? n1 * n2 : n1 * d2;
      const resultDenominator = op === "x" ? d1 * d2 : d1 * n2;
      q.fractionMode = "fraction_operation";
      q.op = op;
      q.n1 = n1;
      q.d1 = d1;
      q.n2 = n2;
      q.d2 = d2;
      q.numerator = n1;
      q.denominator = d1;
      q.pictorial = `${n1}/${d1} ${op} ${n2}/${d2}`;
      q.symbolic = `${n1}/${d1} ${op} ${n2}/${d2} = ? Write in simplest form.`;
      q.answer = simplifyFraction(resultNumerator, resultDenominator);
      q.answerFormat = "fraction";
    } else {
      const denominators = challenge <= 2
        ? [2, 3, 4, 5, 6, 8]
        : challenge <= 4
          ? q.grade >= 6 ? [4, 5, 6, 8, 10, 12] : [2, 3, 4, 5, 6, 8, 10, 12]
          : [4, 5, 6, 8, 10, 12, 16, 20];
      let denominator = pickOne(denominators);
      let numerator = randInt(1, denominator - 1);
      let safeguard = 0;
      while (safeguard < 22 && gcd(numerator, denominator) === 1) {
        safeguard += 1;
        denominator = pickOne(denominators);
        numerator = randInt(1, denominator - 1);
      }
      const simplified = simplifyFraction(numerator, denominator);
      q.numerator = numerator;
      q.denominator = denominator;
      q.fractionMode = "model";
      q.pictorial = `${numerator} of ${denominator} equal parts are shaded`;
      q.symbolic = "Write the shaded fraction in simplest form.";
      q.answer = simplified;
      q.answerFormat = "fraction";
    }
  } else if (q.concept === "decimal_add") {
    const decimalTop = Math.min(995, scaledCap(95, 40) * 5);
    const a = randInt(10, decimalTop) / 100;
    const b = randInt(10, decimalTop) / 100;
    q.decA = a;
    q.decB = b;
    q.pictorial = `Number line jump: ${formatNumber(a)} + ${formatNumber(b)} (round to hundredths)`;
    q.symbolic = `${formatNumber(a)} + ${formatNumber(b)} = ? Round to hundredths (2 decimals).`;
    q.answer = Number(a + b).toFixed(2);
    q.answerFormat = "decimal_hundredths";
  } else if (q.concept === "integers") {
    const span = Math.min(40, scaledSigned(20, 10));
    const a = randInt(-span, span);
    const b = randInt(-span, span);
    q.a = a;
    q.b = b;
    q.pictorial = `Start at ${a} on a number line and move ${b > 0 ? "right" : "left"} ${Math.abs(b)}.`;
    q.symbolic = `${a} + (${b}) = ?`;
    q.answer = String(a + b);
    q.answerFormat = "whole";
  } else if (q.concept === "order_ops") {
    const top = Math.min(20, scaledCap(12, 6));
    const a = randInt(2, top);
    const b = randInt(2, top);
    const c = randInt(2, top);
    q.a = a;
    q.b = b;
    q.c = c;
    q.pictorial = `${a} + ${b} x ${c}`;
    q.symbolic = `Evaluate using BEDMAS: ${a} + ${b} x ${c}`;
    q.answer = String(a + b * c);
    q.answerFormat = "whole";
  } else if (q.concept === "equation_one_step") {
    let unknown = 0;
    let c = 0;
    let rhs = 0;
    if (primaryGrade) {
      const maxTotal = q.grade <= 1 ? 20 : 100;
      rhs = randInt(q.grade <= 1 ? 6 : 12, maxTotal);
      c = randInt(1, Math.max(2, Math.min(rhs - 1, q.grade <= 1 ? 10 : 60)));
      unknown = rhs - c;
      q.pictorial = `Missing-number balance: ${c} + ? = ${rhs}`;
      q.symbolic = `Find the missing number: ${c} + ? = ${rhs}`;
    } else {
      unknown = randInt(2, Math.min(60, scaledCap(30, 8)));
      c = randInt(2, Math.min(24, scaledCap(14, 4)));
      rhs = unknown + c;
      q.pictorial = `Balance model: x + ${c} = ${rhs}`;
      q.symbolic = `Solve for x: x + ${c} = ${rhs}`;
    }
    q.x = unknown;
    q.c = c;
    q.rhs = rhs;
    q.answer = String(unknown);
    q.answerFormat = "whole";
  } else if (q.concept === "expression_substitute") {
    const x = randInt(2, Math.min(20, scaledCap(12, 6)));
    const m = randInt(2, Math.min(12, scaledCap(7, 3)));
    const b = randInt(1, Math.min(20, scaledCap(12, 4)));
    q.x = x;
    q.m = m;
    q.b = b;
    q.pictorial = `Evaluate ${m}x + ${b} when x = ${x}`;
    q.symbolic = `If x = ${x}, find ${m}x + ${b}.`;
    q.answer = String(m * x + b);
    q.answerFormat = "whole";
  } else if (q.concept === "linear_equation") {
    const x = randInt(2, Math.min(36, scaledCap(18, 6)));
    const m = randInt(2, Math.min(14, scaledCap(8, 3)));
    const b = randInt(1, Math.min(24, scaledCap(12, 4)));
    const rhs = m * x + b;
    q.x = x;
    q.m = m;
    q.b = b;
    q.rhs = rhs;
    q.pictorial = `Linear equation block model: ${m}x + ${b} = ${rhs}`;
    q.symbolic = `Solve: ${m}x + ${b} = ${rhs}`;
    q.answer = String(x);
    q.answerFormat = "whole";
  } else if (q.concept === "linear_relation_table") {
    const outcomeLinear = String(q.outcome || "");
    const useRatePrompt = outcomeLinear === "9-PR1" ? true : outcomeLinear === "8-A1" && Math.random() < 0.45;
    const allowNegative = outcomeLinear === "9-PR1";
    const slopePool = allowNegative ? [-4, -3, -2, -1, 1, 2, 3, 4] : [1, 2, 3, 4, 5];
    const m = pickOne(slopePool);
    const b =
      outcomeLinear === "5-PR1"
        ? randInt(0, 8)
        : allowNegative
          ? randInt(-8, 9)
          : randInt(0, 10);
    const xStart = outcomeLinear === "5-PR1" ? 1 : allowNegative ? randInt(-3, 1) : 0;
    const xValues = [xStart, xStart + 1, xStart + 2];
    const yValues = xValues.map((x) => m * x + b);
    q.m = m;
    q.b = b;
    q.xValues = xValues;
    q.yValues = yValues;
    q.relationMode = useRatePrompt ? "rate" : "table_value";
    q.targetX = xStart + 3;
    q.targetY = m * q.targetX + b;
    q.pictorial = `Table values: (${xValues[0]}, ${yValues[0]}), (${xValues[1]}, ${yValues[1]}), (${xValues[2]}, ${yValues[2]})`;
    if (useRatePrompt) {
      q.symbolic = "Use the table. What is the rate of change (change in y for each +1 in x)?";
      q.answer = String(m);
    } else {
      q.symbolic = `Use the table rule. What is y when x = ${q.targetX}?`;
      q.answer = String(q.targetY);
    }
    q.answerFormat = "whole";
  } else if (q.concept === "percent") {
    const pctPool =
      challenge <= 2
        ? [10, 20, 25, 50]
        : challenge <= 4
          ? [10, 20, 25, 40, 50, 75]
          : [10, 20, 25, 40, 50, 75];
    const pct = pickOne(pctPool);
    const baseScale = Math.min(80, scaledCap(50, 12));
    const base =
      pct === 25 || pct === 75
        ? randInt(4, Math.max(8, Math.round(baseScale * 0.8))) * 4
        : pct === 20
          ? randInt(3, Math.max(6, Math.round(baseScale * 0.6))) * 5
          : randInt(5, baseScale) * 10;
    q.pct = pct;
    q.base = base;
    q.pictorial = `${pct}% of a ${base} grid is highlighted`;
    q.symbolic = `${pct}% of ${base} = ?`;
    q.answer = String((pct * base) / 100);
    q.answerFormat = "whole";
  } else if (q.concept === "ratio_rate") {
    const distance = randInt(60, Math.min(640, scaledCap(360, 120)));
    const timePool = challenge <= 2 ? [2, 3, 4, 5] : challenge <= 4 ? [3, 4, 5, 6] : [3, 4, 5, 6, 7, 8];
    const time = pickOne(timePool);
    q.distance = distance;
    q.time = time;
    q.pictorial = `${distance} km in ${time} h`;
    q.symbolic = `What is the unit rate in km/h for ${distance} km in ${time} h? Round to tenths (1 decimal).`;
    q.answer = Number(distance / time).toFixed(1);
    q.answerFormat = "decimal_tenths";
  } else if (q.concept === "perimeter") {
    const length = randInt(3, Math.min(30, scaledCap(16, 8)));
    const width = randInt(2, Math.min(24, scaledCap(12, 6)));
    q.length = length;
    q.width = width;
    q.pictorial = `Rectangle with side lengths ${length} and ${width}`;
    q.symbolic = `Find the perimeter.`;
    q.answer = String(2 * (length + width));
    q.answerFormat = "whole";
  } else if (q.concept === "area") {
    const length = randInt(3, Math.min(36, scaledCap(20, 8)));
    const width = randInt(2, Math.min(30, scaledCap(16, 6)));
    q.length = length;
    q.width = width;
    q.pictorial = `${length} by ${width} array model`;
    q.symbolic = `Find the area of a rectangle with length ${length} and width ${width}.`;
    q.answer = String(length * width);
    q.answerFormat = "whole";
  } else if (q.concept === "surface_area") {
    const l = randInt(2, Math.min(16, scaledCap(9, 3)));
    const w = randInt(2, Math.min(15, scaledCap(8, 3)));
    const h = randInt(2, Math.min(14, scaledCap(7, 3)));
    q.l = l;
    q.w = w;
    q.h = h;
    q.pictorial = `Rectangular prism net dimensions: ${l}, ${w}, ${h}`;
    q.symbolic = "Find the surface area of the rectangular prism.";
    q.answer = String(2 * (l * w + l * h + w * h));
    q.answerFormat = "whole";
  } else if (q.concept === "angles") {
    const straight = 180;
    const minKnown = challenge <= 2 ? 40 : challenge <= 4 ? 25 : 10;
    const maxKnown = challenge <= 2 ? 140 : challenge <= 4 ? 160 : 170;
    const known = randInt(minKnown, maxKnown);
    q.known = known;
    q.pictorial = `A straight line is split into angles ${known} and x.`;
    q.symbolic = `Find x if ${known} + x = ${straight}.`;
    q.answer = String(straight - known);
    q.answerFormat = "whole";
  } else if (q.concept === "volume") {
    const l = randInt(2, Math.min(18, scaledCap(10, 4)));
    const w = randInt(2, Math.min(18, scaledCap(10, 4)));
    const h = randInt(2, Math.min(18, scaledCap(10, 4)));
    q.l = l;
    q.w = w;
    q.h = h;
    q.pictorial = `Prism dimensions ${l} by ${w} by ${h}`;
    q.symbolic = `Find volume of the rectangular prism.`;
    q.answer = String(l * w * h);
    q.answerFormat = "whole";
  } else if (q.concept === "shape_name") {
    const shapes = [
      { clue: "3 sides and 3 vertices", answer: "triangle", accepted: [] },
      { clue: "4 equal sides and 4 right angles", answer: "square", accepted: [] },
      { clue: "6 equal sides", answer: "hexagon", accepted: [] },
      { clue: "one curved side and perfectly round (no corners)", answer: "circle", accepted: [] },
      { clue: "one curved side and stretched wider than tall", answer: "oval", accepted: [] },
      { clue: "2 long sides and 2 short sides with 4 right angles", answer: "rectangle", accepted: [] }
    ];
    const shape = pickOne(shapes);
    q.shapeClue = shape.clue;
    q.symbolic = "Which shape matches the clue?";
    q.answer = shape.answer;
    q.accepted = shape.accepted;
    q.answerFormat = "word";
    const distractors = shuffle(shapes.filter((item) => item.answer !== shape.answer).map((item) => item.answer)).slice(0, 3);
    q.choices = [shape.answer, ...distractors];
  } else if (q.concept === "transform_2d") {
    const early = Number(q.grade) <= 2;
    const styles = early
      ? [
          { answer: "slide", synonyms: ["translation"], line: "The shape slides right with no turn." },
          { answer: "flip", synonyms: ["reflection"], line: "The shape is mirrored across a vertical line." },
          { answer: "turn", synonyms: ["rotation"], line: "The shape turns a quarter-turn around a point." }
        ]
      : [
          { answer: "translation", synonyms: ["slide"], line: "The shape slides right with no turn." },
          { answer: "reflection", synonyms: ["flip"], line: "The shape is mirrored across a vertical line." },
          { answer: "rotation", synonyms: ["turn"], line: "The shape turns a quarter-turn around a point." }
        ];
    const item = pickOne(styles);
    q.transformAnswer = item.answer;
    q.pictorial = item.line;
    q.symbolic = early ? "How did the shape move: slide, flip, or turn?" : "Which transformation is shown?";
    q.answer = item.answer;
    q.accepted = item.synonyms;
    q.answerFormat = "word";
    q.choices = early ? ["slide", "flip", "turn"] : ["translation", "reflection", "rotation"];
  } else if (q.concept === "compare_measure") {
    const top = q.grade <= 1 ? Math.min(24, scaledCap(14, 8)) : Math.min(160, scaledCap(90, 30));
    const minValue = q.grade <= 1 ? 3 : 10;
    const a = randInt(minValue, top);
    const b = randInt(minValue, top);
    const unit = q.grade === 0 ? "blocks" : q.grade === 1 ? "cubes" : "cm";
    q.a = a;
    q.b = b;
    q.measureUnit = unit;
    q.pictorial = `Length A = ${a} ${unit}, Length B = ${b} ${unit}`;
    q.symbolic = "Which one is longer? If they match, pick Same.";
    q.answer = a > b ? "a" : a < b ? "b" : "same";
    q.answerFormat = "word";
    q.accepted = q.answer === "same" ? ["equal"] : [];
    q.choices = ["A", "B", "same"];
  } else if (q.concept === "elapsed_time") {
    const early = Number(q.grade) <= 2;
    const startHour = randInt(1, 11);
    const minuteIncrements = early ? [0, 15, 30, 45] : [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
    const startMinute = pickOne(minuteIncrements);
    const startTotal = startHour * 60 + startMinute;
    const durationPool = early ? [15, 30, 45, 60, 75] : [20, 25, 30, 35, 40, 45, 50, 60, 75, 90, 105, 120];
    const duration = pickOne(durationPool);
    const endTotal = startTotal + duration;
    q.startHour = startHour;
    q.startMinute = startMinute;
    q.endHour = Math.floor((endTotal / 60) % 12) || 12;
    q.endMinute = endTotal % 60;
    q.duration = duration;
    q.pictorial = `Timeline from ${clockLabelFromMinutes(startTotal)} to ${clockLabelFromMinutes(endTotal)}`;
    q.symbolic = `How many minutes pass from ${clockLabelFromMinutes(startTotal)} to ${clockLabelFromMinutes(endTotal)}?`;
    q.answer = String(duration);
    q.answerFormat = "whole";
  } else if (q.concept === "data_tally") {
    let top = Math.min(20, scaledCap(9, 6));
    if (q.grade >= 5) top = Math.min(40, scaledCap(18, 10));
    if (q.grade >= 6) top = Math.min(60, scaledCap(24, 12));
    let apples = 0;
    let bananas = 0;
    let grapes = 0;
    let uniqueLeader = false;
    let guard = 0;
    while (!uniqueLeader && guard < 28) {
      guard += 1;
      apples = randInt(3, top);
      bananas = randInt(3, top);
      grapes = randInt(3, top);
      const maxValue = Math.max(apples, bananas, grapes);
      const leaderCount = [apples, bananas, grapes].filter((value) => value === maxValue).length;
      uniqueLeader = leaderCount === 1;
    }
    if (!uniqueLeader) {
      const values = [
        { key: "apples", value: apples },
        { key: "bananas", value: bananas },
        { key: "grapes", value: grapes }
      ].sort((a, b) => b.value - a.value);
      if (values[0].value < top) {
        values[0].value += 1;
      } else {
        values[1].value = Math.max(3, values[1].value - 1);
      }
      apples = values.find((item) => item.key === "apples").value;
      bananas = values.find((item) => item.key === "bananas").value;
      grapes = values.find((item) => item.key === "grapes").value;
    }
    q.apples = apples;
    q.bananas = bananas;
    q.grapes = grapes;
    const categories = [
      { key: "apples", value: apples },
      { key: "bananas", value: bananas },
      { key: "grapes", value: grapes }
    ];
    const sorted = [...categories].sort((a, b) => b.value - a.value);
    q.pictorial = `Class vote tally: apples ${apples}, bananas ${bananas}, grapes ${grapes}`;
    const style =
      q.grade <= 2
        ? "most"
        : q.grade <= 4
          ? pickOne(["most", "difference"])
          : pickOne(["difference", "total_two", "most"]);

    if (style === "most") {
      q.symbolic = "Which category has the most votes?";
      q.answer = sorted[0].key;
      q.answerFormat = "word";
      q.choices = ["apples", "bananas", "grapes"];
      q.dataTallyMode = "most";
    } else if (style === "difference") {
      q.dataTallyMode = "difference";
      q.topCategory = sorted[0].key;
      q.nextCategory = sorted[1].key;
      q.symbolic = `How many more votes did ${sorted[0].key} get than ${sorted[1].key}?`;
      q.answer = String(sorted[0].value - sorted[1].value);
      q.answerFormat = "whole";
      q.choices = [];
    } else {
      const pair = shuffle(categories).slice(0, 2);
      q.dataTallyMode = "total_two";
      q.totalPair = [pair[0].key, pair[1].key];
      q.symbolic = `How many votes are there in total for ${pair[0].key} and ${pair[1].key}?`;
      q.answer = String(pair[0].value + pair[1].value);
      q.answerFormat = "whole";
      q.choices = [];
    }
  } else if (q.concept === "data_mean") {
    const valueTop = Math.min(60, scaledCap(20, 12));
    const valueCount = challenge <= 2 ? 3 : challenge <= 4 ? 4 : 5;
    const values = Array.from({ length: valueCount }, () => randInt(4, valueTop));
    const sum = values.reduce((total, value) => total + value, 0);
    q.values = values;
    q.pictorial = `Data set: ${values.join(", ")}`;
    q.symbolic = `Find the mean. Round to tenths (1 decimal).`;
    q.answer = Number(sum / values.length).toFixed(1);
    q.answerFormat = "decimal_tenths";
  } else if (q.concept === "two_way_table") {
    const rowA = "Group A";
    const rowB = "Group B";
    const colA = "Choice 1";
    const colB = "Choice 2";
    const a1 = randInt(6, 28);
    const a2 = randInt(6, 28);
    const b1 = randInt(6, 28);
    const b2 = randInt(6, 28);
    const mode = pickOne(["row_total", "column_total", "cell_difference"]);
    q.tableRows = [rowA, rowB];
    q.tableCols = [colA, colB];
    q.a1 = a1;
    q.a2 = a2;
    q.b1 = b1;
    q.b2 = b2;
    q.twoWayMode = mode;
    q.pictorial = `${rowA} | ${colA}: ${a1}, ${colB}: ${a2}; ${rowB} | ${colA}: ${b1}, ${colB}: ${b2}`;
    if (mode === "row_total") {
      q.symbolic = `Using the table, what is the total for ${rowA}?`;
      q.answer = String(a1 + a2);
    } else if (mode === "column_total") {
      q.symbolic = `Using the table, what is the total for ${colB}?`;
      q.answer = String(a2 + b2);
    } else {
      q.symbolic = `How many more chose ${colA} in ${rowA} than in ${rowB}?`;
      q.answer = String(Math.abs(a1 - b1));
    }
    q.answerFormat = "whole";
  } else if (q.concept === "probability_simple") {
    const totalCap = Math.min(24, scaledCap(12, 6));
    let favorable = randInt(1, Math.max(2, Math.round(totalCap * 0.65)));
    let total = randInt(favorable + 1, totalCap);
    let safeguard = 0;
    while (safeguard < 24 && gcd(favorable, total) === 1) {
      safeguard += 1;
      favorable = randInt(1, Math.max(2, Math.round(totalCap * 0.65)));
      total = randInt(favorable + 1, totalCap);
    }
    q.favorable = favorable;
    q.total = total;
    q.pictorial = `${favorable} red counters and ${total - favorable} blue counters in a bag`;
    q.symbolic = "What is the probability of picking a red counter? Give simplest fraction.";
    q.answer = simplifyFraction(favorable, total);
    q.answerFormat = "fraction";
  } else if (q.concept === "probability_compound") {
    const red = randInt(2, 8);
    const blue = randInt(2, 8);
    const total = red + blue;
    const secondBlue = Math.max(0, blue - 1);
    q.red = red;
    q.blue = blue;
    q.total = total;
    q.secondBlue = secondBlue;
    q.pictorial = `Bag model: ${red} red and ${blue} blue counters`;
    q.symbolic = "Two counters are drawn without replacement. What is P(red then blue)? Give simplest fraction.";
    q.answer = simplifyFraction(red * secondBlue, total * (total - 1));
    q.answerFormat = "fraction";
  } else if (q.concept === "pythagorean") {
    const triples = [
      [3, 4, 5],
      [5, 12, 13],
      [6, 8, 10],
      [8, 15, 17],
      [7, 24, 25],
      [9, 12, 15],
      [12, 16, 20]
    ];
    const [a, b, c] = pickOne(challenge <= 3 ? triples.slice(0, 4) : triples);
    q.a = a;
    q.b = b;
    q.c = c;
    q.pictorial = `Right triangle with legs ${a} and ${b}`;
    q.symbolic = "Find the hypotenuse.";
    q.answer = String(c);
    q.answerFormat = "whole";
  } else if (q.concept === "exponent") {
    const base = randInt(2, Math.min(12, scaledCap(9, 4)));
    const power = randInt(2, challenge <= 2 ? 3 : challenge <= 4 ? 4 : 5);
    q.base = base;
    q.power = power;
    q.pictorial = `${base} multiplied by itself ${power} times`;
    q.symbolic = `${base}^${power} = ?`;
    q.answer = String(base ** power);
    q.answerFormat = "whole";
  } else if (q.concept === "scientific_notation") {
    const coefficient = randInt(11, Math.min(250, scaledCap(95, 50))) / 10;
    const exponent = randInt(2, challenge <= 2 ? 4 : challenge <= 4 ? 5 : 7);
    const value = Math.round(coefficient * 10 ** exponent);
    q.coefficient = coefficient;
    q.exponent = exponent;
    q.pictorial = `Scientific notation value ${coefficient} x 10^${exponent}`;
    q.symbolic = `Write ${coefficient} x 10^${exponent} as a standard number.`;
    q.answer = String(value);
    q.accepted.push(value.toLocaleString("en-US").replace(/,/g, ""));
    q.answerFormat = "whole";
  } else {
    const a = randInt(2, 15);
    const b = randInt(2, 15);
    q.pictorial = `Solve ${a} + ${b}`;
    q.symbolic = `${a} + ${b} = ?`;
    q.answer = String(a + b);
    q.concept = "addition";
    q.a = a;
    q.b = b;
    q.answerFormat = "whole";
  }

  return synchronizePictorialQuestion(q);
}

function questionOutcomeRecord(question) {
  const grade = Number(question && question.grade);
  const outcomeId = String((question && question.outcome) || "");
  if (!Number.isFinite(grade) || !outcomeId) return null;
  return getOutcomesForGrade(grade).find((outcome) => outcome.id === outcomeId) || null;
}

function escapeRegexLiteral(value) {
  return String(value || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasDirectAnswerLeak(text, answer, answerFormat = "whole") {
  if (!text || answer === undefined || answer === null) return false;
  if (answerFormat === "word") return false;
  const normalizedText = String(text).toLowerCase().replace(/\s+/g, " ").trim();
  const normalizedAnswer = String(answer).toLowerCase().replace(/\s+/g, " ").trim();
  if (!normalizedText || !normalizedAnswer) return false;
  const escaped = escapeRegexLiteral(normalizedAnswer);
  const patterns = [
    new RegExp(`\\banswer\\s*[:=]\\s*${escaped}\\b`, "i"),
    new RegExp(`\\bx\\s*=\\s*${escaped}\\b`, "i"),
    new RegExp(`\\bc\\s*=\\s*${escaped}\\b`, "i"),
    new RegExp(`\\b=\\s*${escaped}\\b`, "i")
  ];
  return patterns.some((pattern) => pattern.test(normalizedText));
}

function inRange(value, min, max) {
  const num = Number(value);
  return Number.isFinite(num) && num >= min && num <= max;
}

function validatePrimaryOutcomeAlignment(question) {
  const reasons = [];
  if (!question || typeof question !== "object") return reasons;
  const grade = Number(question.grade);
  if (!Number.isFinite(grade) || grade < 0 || grade > 9) return reasons;

  const outcomeId = String(question.outcome || "");
  const concept = String(question.concept || "");
  const answerValue = Number(question.answer);
  const text = `${question.symbolic || ""} ${question.pictorial || ""}`;
  const mentionsX = /\bsolve\s+for\s+x\b|(?:^|[^a-z])x(?:\s*[+\-=]|\s*$)|\bx\s*=\s*\d+/i.test(text);
  const allowedConcepts = Array.isArray(outcomeConceptsByOutcomeId[outcomeId]) ? outcomeConceptsByOutcomeId[outcomeId] : [];

  if (allowedConcepts.length && !allowedConcepts.includes(concept)) {
    reasons.push(`Outcome ${outcomeId} is not mapped to concept ${concept}.`);
  }

  if (grade <= 2 && concept === "equation_one_step") {
    if (!text.includes("?")) reasons.push("K-2 missing-number equations must use '?' as the unknown.");
    if (mentionsX) reasons.push("K-2 missing-number equations must not use x.");
  }

  switch (outcomeId) {
    case "K-N1":
    case "K-N2":
      if (concept !== "count") reasons.push("Kindergarten number outcomes must use counting/subitizing tasks.");
      if (!inRange(answerValue, 0, 10)) reasons.push("Kindergarten number answers must stay within 0 to 10.");
      break;
    case "K-PR1":
      if (concept !== "pattern") reasons.push("Kindergarten patterns should use repeating-pattern tasks.");
      break;
    case "K-M1":
      if (concept !== "compare_measure") reasons.push("Kindergarten measurement should use direct comparison tasks.");
      break;
    case "K-G1":
      if (concept !== "shape_name") reasons.push("Kindergarten geometry should use shape-identification tasks.");
      break;
    case "K-SP1":
      if (concept !== "data_tally") reasons.push("Kindergarten statistics should use simple tally tasks.");
      if (String(question.dataTallyMode || "most") !== "most") reasons.push("Kindergarten tally questions should focus on finding the most.");
      break;
    case "1-N1":
      if (concept !== "place_value") reasons.push("Grade 1 outcome 1-N1 must use place-value tasks.");
      if (!inRange(answerValue, 0, 100)) reasons.push("Grade 1 place-value tasks must stay within 0 to 100.");
      break;
    case "1-N2":
      if (!["addition", "subtraction"].includes(concept)) reasons.push("Grade 1 outcome 1-N2 must use addition or subtraction.");
      if (!inRange(question.a, 0, 20) || !inRange(question.b, 0, 20) || !inRange(answerValue, 0, 20)) {
        reasons.push("Grade 1 addition/subtraction values must stay within 20.");
      }
      break;
    case "1-PR1":
      if (!["pattern", "equation_one_step"].includes(concept)) reasons.push("Grade 1 outcome 1-PR1 must use pattern or missing-number equation tasks.");
      if (concept === "equation_one_step" && !inRange(question.rhs, 0, 20)) reasons.push("Grade 1 missing-number equations must stay within 20.");
      break;
    case "1-M1":
      if (!["compare_measure", "elapsed_time"].includes(concept)) reasons.push("Grade 1 measurement should use comparison or elapsed-time tasks.");
      if (concept === "elapsed_time" && !inRange(question.duration, 10, 90)) reasons.push("Grade 1 elapsed-time tasks should use classroom-friendly minute spans.");
      break;
    case "1-G1":
      if (!["shape_name", "transform_2d"].includes(concept)) reasons.push("Grade 1 geometry should use shape naming or movement tasks.");
      if (concept === "transform_2d" && !["slide", "flip", "turn"].includes(normalize(question.answer || ""))) {
        reasons.push("Grade 1 transformations should use child-friendly terms: slide, flip, or turn.");
      }
      break;
    case "1-SP1":
      if (concept !== "data_tally") reasons.push("Grade 1 statistics should use simple data tallies.");
      if (String(question.dataTallyMode || "most") !== "most") reasons.push("Grade 1 tallies should focus on identifying the most.");
      break;
    case "2-N1":
      if (concept !== "place_value") reasons.push("Grade 2 outcome 2-N1 must use place-value tasks.");
      if (!inRange(answerValue, 0, 100)) reasons.push("Grade 2 place-value tasks must stay within 0 to 100.");
      break;
    case "2-N2":
      if (!["addition", "subtraction"].includes(concept)) reasons.push("Grade 2 outcome 2-N2 must use addition or subtraction.");
      if (!inRange(question.a, 0, 100) || !inRange(question.b, 0, 100) || !inRange(answerValue, 0, 100)) {
        reasons.push("Grade 2 addition/subtraction values must stay within 100.");
      }
      break;
    case "2-PR1":
      if (!["pattern", "equation_one_step"].includes(concept)) reasons.push("Grade 2 outcome 2-PR1 must use pattern or missing-number equation tasks.");
      if (concept === "equation_one_step" && !inRange(question.rhs, 0, 100)) reasons.push("Grade 2 missing-number equations must stay within 100.");
      break;
    case "2-M1":
      if (!["compare_measure", "elapsed_time"].includes(concept)) reasons.push("Grade 2 measurement should use measurement comparison or elapsed-time tasks.");
      if (concept === "elapsed_time" && !inRange(question.duration, 10, 120)) reasons.push("Grade 2 elapsed-time tasks should stay within practical classroom intervals.");
      break;
    case "2-G1":
      if (!["shape_name", "transform_2d"].includes(concept)) reasons.push("Grade 2 geometry should use shape naming or simple transformation tasks.");
      break;
    case "2-SP1":
      if (concept !== "data_tally") reasons.push("Grade 2 statistics should use one-variable graph and tally interpretation.");
      if (String(question.dataTallyMode || "most") !== "most") reasons.push("Grade 2 graph tasks should prioritize reading category frequencies.");
      break;
    case "3-N1":
      if (concept === "place_value" && !inRange(answerValue, 100, 999)) reasons.push("Grade 3 place-value tasks should focus on 3-digit numbers.");
      if ((concept === "addition" || concept === "subtraction") && !inRange(answerValue, 0, 1000)) {
        reasons.push("Grade 3 number-operation tasks should stay within 1,000.");
      }
      break;
    case "3-N2":
      if (concept === "multiplication" && (!inRange(question.groups, 2, 10) || !inRange(question.each, 2, 10))) {
        reasons.push("Grade 3 multiplication questions should use facts up to 10 x 10.");
      }
      if (concept === "division" && (!inRange(question.divisor, 2, 10) || !inRange(question.quotient, 2, 10))) {
        reasons.push("Grade 3 division questions should use facts up to 10 x 10.");
      }
      break;
    case "3-PR1":
      if (concept === "equation_one_step" && !inRange(question.rhs, 0, 200)) reasons.push("Grade 3 equations should remain one-step with manageable values.");
      break;
    case "3-M1":
      if (concept === "perimeter" && (!inRange(question.length, 2, 30) || !inRange(question.width, 2, 30))) {
        reasons.push("Grade 3 perimeter tasks should use practical side lengths.");
      }
      if (concept === "elapsed_time" && !inRange(question.duration, 10, 180)) reasons.push("Grade 3 elapsed-time tasks should stay within 3 hours.");
      break;
    case "3-G1":
      if (concept === "angles" && !inRange(question.known, 10, 170)) reasons.push("Grade 3 angle tasks should use valid angle measures.");
      break;
    case "3-SP1":
      if (concept !== "data_tally") reasons.push("Grade 3 statistics should focus on reading and comparing data displays.");
      if (!["most", "difference"].includes(String(question.dataTallyMode || "most"))) {
        reasons.push("Grade 3 data tasks should focus on category comparison.");
      }
      break;
    case "4-N1":
      if (concept === "multiplication" && (!inRange(question.groups, 2, 9) || !inRange(question.each, 100, 999))) {
        reasons.push("Grade 4 multiplication should model 3-digit by 1-digit products.");
      }
      if (concept === "division" && (!inRange(question.divisor, 2, 9) || !inRange(question.dividend, 100, 999))) {
        reasons.push("Grade 4 division should model 3-digit by 1-digit quotients.");
      }
      break;
    case "4-N2":
      if ((concept === "addition" || concept === "subtraction") && !inRange(answerValue, 0, 10000)) {
        reasons.push("Grade 4 additive number work should stay within 10,000.");
      }
      if (concept === "decimal_add" && question.answerFormat !== "decimal_hundredths") {
        reasons.push("Grade 4 decimal tasks should specify hundredths precision.");
      }
      break;
    case "4-PR1":
      if (concept === "linear_relation_table" && !Array.isArray(question.xValues)) {
        reasons.push("Grade 4 pattern rules should include table evidence when linear tables are used.");
      }
      break;
    case "4-M1":
      if ((concept === "area" || concept === "perimeter") && (!inRange(question.length, 2, 50) || !inRange(question.width, 2, 50))) {
        reasons.push("Grade 4 measurement dimensions are outside expected ranges.");
      }
      break;
    case "4-G1":
      if (!["angles", "shape_name"].includes(concept)) reasons.push("Grade 4 geometry should focus on angle measure and shape classification.");
      break;
    case "4-SP1":
      if (concept !== "data_tally") reasons.push("Grade 4 statistics should focus on reading and comparing data displays.");
      break;
    case "5-N1":
      if ((concept === "addition" || concept === "subtraction") && !inRange(answerValue, 0, 1000000)) {
        reasons.push("Grade 5 additive number work should stay within 1,000,000.");
      }
      if (concept === "decimal_add" && question.answerFormat !== "decimal_hundredths") {
        reasons.push("Grade 5 decimal tasks should indicate precision to hundredths.");
      }
      break;
    case "5-N2":
      if (concept === "multiplication" && (!inRange(question.groups, 10, 99) || !inRange(question.each, 100, 999))) {
        reasons.push("Grade 5 multiplication should model 3-digit by 2-digit products.");
      }
      if (concept === "fractions" && String(question.fractionMode || "") !== "common_denom_op") {
        reasons.push("Grade 5 fractions should focus on adding/subtracting fractions with common denominators.");
      }
      break;
    case "5-PR1":
      if (concept === "linear_relation_table" && String(question.relationMode || "") !== "table_value") {
        reasons.push("Grade 5 relation tables should focus on extending pattern rules.");
      }
      break;
    case "5-M1":
      if ((concept === "area" || concept === "perimeter") && (!inRange(question.length, 2, 80) || !inRange(question.width, 2, 80))) {
        reasons.push("Grade 5 measurement values are outside expected ranges.");
      }
      break;
    case "5-G1":
      if (!["transform_2d", "angles", "shape_name"].includes(concept)) reasons.push("Grade 5 geometry should emphasize transformations and figure properties.");
      break;
    case "5-SP1":
      if (concept !== "data_tally") reasons.push("Grade 5 statistics should focus on reading, representing, and interpreting data displays.");
      break;
    case "6-N1":
      if (concept === "fractions" && String(question.fractionMode || "") !== "multiply_whole") {
        reasons.push("Grade 6 fractions should include multiplying fractions by natural numbers.");
      }
      break;
    case "6-A1":
      if (!["order_ops", "expression_substitute"].includes(concept)) reasons.push("Grade 6 algebra 6-A1 should use expression-evaluation tasks.");
      break;
    case "6-A2":
      if (concept !== "equation_one_step") reasons.push("Grade 6 algebra 6-A2 should use one-step equation solving.");
      break;
    case "6-M1":
      if (!["area", "volume"].includes(concept)) reasons.push("Grade 6 measurement should focus on area and volume.");
      break;
    case "6-G1":
      if (!["angles", "shape_name", "surface_area"].includes(concept)) reasons.push("Grade 6 geometry should use angle, polygon, or net/surface tasks.");
      break;
    case "6-SP1":
      if (!["data_tally", "data_mean", "probability_simple"].includes(concept)) reasons.push("Grade 6 statistics should use data analysis and simple probability.");
      break;
    case "7-N1":
      if (concept === "fractions" && String(question.fractionMode || "") !== "fraction_operation") {
        reasons.push("Grade 7 fractions should include multiplying/dividing fractions.");
      }
      if (concept === "integers" && (!inRange(question.a, -60, 60) || !inRange(question.b, -60, 60))) {
        reasons.push("Grade 7 integer tasks should use realistic signed-number ranges.");
      }
      break;
    case "7-A1":
      if (!["expression_substitute", "order_ops"].includes(concept)) reasons.push("Grade 7 algebra 7-A1 should use expression simplification/evaluation.");
      break;
    case "7-A2":
      if (!["linear_equation", "equation_one_step"].includes(concept)) reasons.push("Grade 7 algebra 7-A2 should use linear equation solving.");
      break;
    case "7-M1":
      if (!["volume", "area"].includes(concept)) reasons.push("Grade 7 measurement should focus on area and volume.");
      break;
    case "7-G1":
      if (!["area", "perimeter", "angles", "pythagorean", "surface_area"].includes(concept)) {
        reasons.push("Grade 7 geometry should focus on geometric relationships and right-triangle reasoning.");
      }
      break;
    case "7-SP1":
      if (!["data_mean", "probability_simple", "two_way_table"].includes(concept)) reasons.push("Grade 7 statistics should include data representation and probability comparison.");
      break;
    case "8-N1":
      if (!["percent", "ratio_rate", "integers"].includes(concept)) reasons.push("Grade 8 number should use proportional reasoning with rational numbers.");
      break;
    case "8-A1":
      if (!["linear_relation_table", "expression_substitute"].includes(concept)) reasons.push("Grade 8 algebra 8-A1 should model linear relations in tables/forms.");
      break;
    case "8-A2":
      if (concept !== "linear_equation") reasons.push("Grade 8 algebra 8-A2 should focus on one-variable equation solving.");
      break;
    case "8-M1":
      if (!["area", "volume", "surface_area"].includes(concept)) reasons.push("Grade 8 measurement should include area, surface area, and volume.");
      break;
    case "8-G1":
      if (!["pythagorean", "angles"].includes(concept)) reasons.push("Grade 8 geometry should focus on Pythagorean and angle properties.");
      break;
    case "8-SP1":
      if (!["data_mean", "probability_simple", "two_way_table"].includes(concept)) reasons.push("Grade 8 statistics should include table analysis and probability models.");
      break;
    case "9-N1":
      if (!["exponent", "integers"].includes(concept)) reasons.push("Grade 9 number 9-N1 should focus on powers/rational operations.");
      break;
    case "9-N2":
      if (concept !== "scientific_notation") reasons.push("Grade 9 outcome 9-N2 should use scientific notation tasks.");
      break;
    case "9-PR1":
      if (!["linear_relation_table", "linear_equation"].includes(concept)) reasons.push("Grade 9 PR1 should model linear relations using slope/intercept structures.");
      if (concept === "linear_relation_table" && String(question.relationMode || "") !== "rate") {
        reasons.push("Grade 9 linear-relation tables should emphasize rate/slope interpretation.");
      }
      break;
    case "9-PR2":
      if (concept !== "linear_equation") reasons.push("Grade 9 PR2 should focus on linear equation solving.");
      break;
    case "9-SS1":
      if (!["pythagorean", "area", "volume", "surface_area"].includes(concept)) reasons.push("Grade 9 shape and space should use geometric measurement/composite-figure tasks.");
      break;
    case "9-SP1":
      if (!["data_mean", "two_way_table", "probability_compound"].includes(concept)) reasons.push("Grade 9 statistics should include data analysis, sampling-style tables, and compound probability.");
      if (concept === "probability_compound" && question.answerFormat !== "fraction") reasons.push("Grade 9 compound probability should return a fractional probability.");
      break;
    default:
      break;
  }

  return reasons;
}

function hasPrecisionDirective(question) {
  if (!question) return true;
  const text = `${question.symbolic || ""} ${question.pictorial || ""}`.toLowerCase();
  const format = question.answerFormat || "whole";
  if (format === "decimal_tenths") return /(tenths|1 decimal|one decimal|nearest tenth|round to tenths)/i.test(text);
  if (format === "decimal_hundredths") return /(hundredths|2 decimal|two decimals|nearest hundredth|round to hundredths)/i.test(text);
  if (format === "fraction") return /(fraction|simplest|reduced|lowest terms)/i.test(text);
  if (format === "word") return true;
  return true;
}

function validatePictorialConsistency(question) {
  if (!question || typeof question !== "object") {
    return { ok: false, reasons: ["Question visual payload is missing."] };
  }
  const reasons = [];
  const concept = String(question.concept || "");

  if (concept === "count") {
    const count = Number(question.count || question.answer);
    if (!Number.isFinite(count) || count < 1) reasons.push("Count question has an invalid quantity.");
  }

  if (concept === "multiplication") {
    const groups = Number(question.groups);
    const each = Number(question.each);
    if (!Number.isFinite(groups) || groups < 1 || !Number.isFinite(each) || each < 1) {
      reasons.push("Multiplication visual values are invalid.");
    }
  }

  if (concept === "subtraction") {
    const a = Number(question.a);
    const b = Number(question.b);
    if (!Number.isFinite(a) || !Number.isFinite(b) || b < 0 || a < b) {
      reasons.push("Subtraction visual values are invalid.");
    }
  }

  if (concept === "division") {
    const divisor = Number(question.divisor);
    const quotient = Number(question.quotient);
    if (!Number.isFinite(divisor) || divisor < 2 || !Number.isFinite(quotient) || quotient < 1) {
      reasons.push("Division visual values are invalid.");
    }
  }

  if (concept === "area") {
    const length = Number(question.length);
    const width = Number(question.width);
    if (!Number.isFinite(length) || length < 1 || !Number.isFinite(width) || width < 1) {
      reasons.push("Area model dimensions are invalid.");
    }
  }

  if (concept === "surface_area") {
    const l = Number(question.l);
    const w = Number(question.w);
    const h = Number(question.h);
    if (!Number.isFinite(l) || l < 1 || !Number.isFinite(w) || w < 1 || !Number.isFinite(h) || h < 1) {
      reasons.push("Surface-area prism dimensions are invalid.");
    }
  }

  if (concept === "integers") {
    const a = Number(question.a);
    const b = Number(question.b);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      reasons.push("Integer number-line values are invalid.");
    }
  }

  if (concept === "percent") {
    const pct = Number(question.pct);
    if (!Number.isFinite(pct) || pct < 0 || pct > 100 || !Number.isInteger(pct)) {
      reasons.push("Percent visual requires a whole-number percent.");
    }
  }

  if (concept === "probability_simple") {
    const favorable = Number(question.favorable);
    const total = Number(question.total);
    if (!Number.isFinite(favorable) || !Number.isFinite(total) || favorable < 0 || total <= favorable) {
      reasons.push("Probability model values are invalid.");
    }
  }

  if (concept === "data_tally") {
    const values = [Number(question.apples), Number(question.bananas), Number(question.grapes)];
    const max = Math.max(...values);
    const leaders = values.filter((value) => Number.isFinite(value) && value === max).length;
    if (leaders !== 1) reasons.push("Data tally visual has a tie for the greatest value.");
  }

  if (concept === "two_way_table") {
    const values = [question.a1, question.a2, question.b1, question.b2].map((value) => Number(value));
    if (values.some((value) => !Number.isFinite(value) || value < 0)) {
      reasons.push("Two-way table values are invalid.");
    }
  }

  if (concept === "linear_relation_table") {
    const xValues = Array.isArray(question.xValues) ? question.xValues : [];
    const yValues = Array.isArray(question.yValues) ? question.yValues : [];
    if (!xValues.length || xValues.length !== yValues.length) {
      reasons.push("Linear relation table is missing aligned x/y values.");
    }
  }

  if (concept === "elapsed_time") {
    const duration = Number(question.duration);
    const startHour = Number(question.startHour);
    const startMinute = Number(question.startMinute);
    const endHour = Number(question.endHour);
    const endMinute = Number(question.endMinute);
    if (
      !Number.isFinite(duration) ||
      duration <= 0 ||
      !Number.isFinite(startHour) ||
      !Number.isFinite(startMinute) ||
      !Number.isFinite(endHour) ||
      !Number.isFinite(endMinute)
    ) {
      reasons.push("Elapsed-time values are invalid.");
    }
  }

  if (concept === "transform_2d") {
    const answer = normalize(question.answer || "");
    const allowed = ["slide", "flip", "turn", "translation", "reflection", "rotation"];
    if (!allowed.includes(answer)) {
      reasons.push("Transformation model answer is invalid.");
    }
  }

  if (concept === "probability_compound") {
    const red = Number(question.red);
    const blue = Number(question.blue);
    const total = Number(question.total);
    if (!Number.isFinite(red) || !Number.isFinite(blue) || !Number.isFinite(total) || red <= 0 || blue <= 0 || total <= 1) {
      reasons.push("Compound probability model values are invalid.");
    }
  }

  const alignedAnswer = modelAlignedAnswer(question);
  if (alignedAnswer !== null && alignedAnswer !== "" && !answersMatch(question.answer, alignedAnswer, question.accepted || [])) {
    reasons.push("Model values and answer key are out of sync.");
  }

  const expectedCaption = canonicalPictorialText(question);
  const actualCaption = String(question.pictorial || "").trim();
  if (expectedCaption && normalize(expectedCaption) !== normalize(actualCaption)) {
    reasons.push("Visual cue text is out of sync with the visual model.");
  }

  return { ok: !reasons.length, reasons };
}

function validateGeneratedQuestion(question, options = {}) {
  const opts = { strictLeakCheck: true, ...options };
  const reasons = [];
  if (!question) return { ok: false, reasons: ["Question was not generated."] };

  const grade = Number(question.grade);
  if (!Number.isFinite(grade) || grade < 0 || grade > 9) {
    reasons.push("Question grade is invalid.");
  }

  if (!question.outcome) reasons.push("Question outcome is missing.");
  if (!question.concept) reasons.push("Question concept is missing.");
  if (!question.symbolic || !String(question.symbolic).trim()) reasons.push("Question prompt text is missing.");
  if (!question.pictorial || !String(question.pictorial).trim()) reasons.push("Question visual cue text is missing.");
  if (!question.answer && question.answer !== 0) reasons.push("Question answer is missing.");

  const outcome = questionOutcomeRecord(question);
  if (!outcome) {
    reasons.push("Question outcome does not exist in the selected grade curriculum.");
  } else {
    if (String(outcome.strand) !== String(question.strand)) {
      reasons.push("Question strand does not match curriculum outcome strand.");
    }
    const allowedConcepts = conceptsForOutcome(outcome, grade);
    if (!allowedConcepts.includes(question.concept)) {
      reasons.push("Question concept is not mapped to this curriculum outcome.");
    }
  }

  if (!hasPrecisionDirective(question)) {
    reasons.push("Question does not include clear answer-format precision guidance.");
  }

  reasons.push(...validatePrimaryOutcomeAlignment(question));

  const pictorialCheck = validatePictorialConsistency(question);
  if (!pictorialCheck.ok) {
    reasons.push(...pictorialCheck.reasons);
  }

  const formatCheck = validateAnswerFormat(question, String(question.answer));
  if (!formatCheck.ok) {
    reasons.push(`Generated answer does not match expected format (${question.answerFormat || "whole"}).`);
  }

  if (opts.strictLeakCheck) {
    if (hasDirectAnswerLeak(question.pictorial, question.answer, question.answerFormat)) {
      reasons.push("Visual prompt text leaks the final answer.");
    }
    if (hasDirectAnswerLeak(question.symbolic, question.answer, question.answerFormat)) {
      reasons.push("Symbolic prompt text leaks the final answer.");
    }
  }

  if ((question.answerFormat || "") === "word" && grade <= 2) {
    if (!Array.isArray(question.choices) || question.choices.length < 2) {
      reasons.push("Primary question is missing grade-appropriate answer choices.");
    }
  }

  return { ok: !reasons.length, reasons };
}

function buildAlignedFallbackVariant(template) {
  const tunedTemplate = {
    ...template,
    difficulty: clamp(Number(template && template.difficulty) || 3, 2, 4),
    achievementBand: (template && template.achievementBand) || outcomeLevel(2)
  };
  const q = makeVariant(tunedTemplate);
  const outcomeId = String(q.outcome || "");
  const concept = String(q.concept || "");

  if ((outcomeId === "K-N1" || outcomeId === "K-N2") && concept === "count") {
    q.count = randInt(1, 10);
    q.pictorial = "Count the objects in the visual model.";
    q.symbolic = "How many objects are there?";
    q.answer = String(q.count);
    q.answerFormat = "whole";
    return q;
  }

  if (outcomeId === "1-N1" && concept === "place_value") {
    const value = randInt(10, 99);
    q.hundreds = 0;
    q.tens = Math.floor(value / 10);
    q.ones = value % 10;
    q.pictorial = `${q.tens} tens, ${q.ones} ones`;
    q.symbolic = `Write the number made by ${q.tens} tens, ${q.ones} ones.`;
    q.answer = String(value);
    q.answerFormat = "whole";
    return q;
  }

  if (outcomeId === "1-N2" && (concept === "addition" || concept === "subtraction")) {
    if (concept === "addition") {
      q.a = randInt(4, 12);
      q.b = randInt(1, 8);
      if (q.a + q.b > 20) q.b = Math.max(1, 20 - q.a);
      q.symbolic = `${q.a} + ${q.b} = ?`;
      q.pictorial = `${q.a} counters and ${q.b} more counters`;
      q.answer = String(q.a + q.b);
    } else {
      q.a = randInt(8, 20);
      q.b = randInt(1, q.a - 1);
      q.symbolic = `${q.a} - ${q.b} = ?`;
      q.pictorial = `${q.a} counters, remove ${q.b}`;
      q.answer = String(q.a - q.b);
    }
    q.answerFormat = "whole";
    return q;
  }

  if ((outcomeId === "1-PR1" || outcomeId === "2-PR1") && concept === "equation_one_step") {
    const maxTotal = outcomeId === "1-PR1" ? 20 : 100;
    q.rhs = randInt(outcomeId === "1-PR1" ? 6 : 12, maxTotal);
    q.c = randInt(1, Math.max(2, Math.min(q.rhs - 1, outcomeId === "1-PR1" ? 10 : 60)));
    q.x = q.rhs - q.c;
    q.pictorial = `Missing-number balance: ${q.c} + ? = ${q.rhs}`;
    q.symbolic = `Find the missing number: ${q.c} + ? = ${q.rhs}`;
    q.answer = String(q.x);
    q.answerFormat = "whole";
    return q;
  }

  if (outcomeId === "2-N1" && concept === "place_value") {
    const value = randInt(10, 100);
    q.hundreds = Math.floor(value / 100);
    q.tens = Math.floor((value % 100) / 10);
    q.ones = value % 10;
    q.pictorial = `${q.hundreds > 0 ? `${q.hundreds} hundreds, ` : ""}${q.tens} tens, ${q.ones} ones`;
    q.symbolic = `Write the number made by ${q.hundreds > 0 ? `${q.hundreds} hundreds, ` : ""}${q.tens} tens, ${q.ones} ones.`;
    q.answer = String(value);
    q.answerFormat = "whole";
    return q;
  }

  if (outcomeId === "2-N2" && (concept === "addition" || concept === "subtraction")) {
    if (concept === "addition") {
      const total = randInt(12, 100);
      q.a = randInt(5, total - 3);
      q.b = total - q.a;
      q.answer = String(total);
      q.symbolic = `${q.a} + ${q.b} = ?`;
      q.pictorial = `${q.a} counters and ${q.b} more counters`;
    } else {
      q.a = randInt(20, 100);
      q.b = randInt(1, q.a - 1);
      q.answer = String(q.a - q.b);
      q.symbolic = `${q.a} - ${q.b} = ?`;
      q.pictorial = `${q.a} counters, remove ${q.b}`;
    }
    q.answerFormat = "whole";
    return q;
  }

  if (outcomeId === "3-N2" && (concept === "multiplication" || concept === "division")) {
    if (concept === "multiplication") {
      q.groups = randInt(2, 10);
      q.each = randInt(2, 10);
      q.answer = String(q.groups * q.each);
      q.pictorial = `${q.groups} equal groups with ${q.each} in each group`;
      q.symbolic = `${q.groups} x ${q.each} = ?`;
    } else {
      q.divisor = randInt(2, 10);
      q.quotient = randInt(2, 10);
      q.dividend = q.divisor * q.quotient;
      q.answer = String(q.quotient);
      q.pictorial = `${q.dividend} items split into ${q.divisor} equal groups`;
      q.symbolic = `${q.dividend} ÷ ${q.divisor} = ?`;
    }
    q.answerFormat = "whole";
    return q;
  }

  if (outcomeId === "4-N1" && (concept === "multiplication" || concept === "division")) {
    if (concept === "multiplication") {
      q.groups = randInt(2, 9);
      q.each = randInt(100, 999);
      q.answer = String(q.groups * q.each);
      q.pictorial = `${q.groups} equal groups with ${q.each} in each group`;
      q.symbolic = `${q.groups} x ${q.each} = ?`;
    } else {
      q.divisor = randInt(2, 9);
      q.quotient = randInt(12, 110);
      while (q.divisor * q.quotient < 100 || q.divisor * q.quotient > 999) {
        q.divisor = randInt(2, 9);
        q.quotient = randInt(12, 110);
      }
      q.dividend = q.divisor * q.quotient;
      q.answer = String(q.quotient);
      q.pictorial = `${q.dividend} items split into ${q.divisor} equal groups`;
      q.symbolic = `${q.dividend} ÷ ${q.divisor} = ?`;
    }
    q.answerFormat = "whole";
    return q;
  }

  if (outcomeId === "4-N2" && (concept === "addition" || concept === "subtraction")) {
    if (concept === "addition") {
      const total = randInt(1200, 10000);
      q.a = randInt(100, total - 100);
      q.b = total - q.a;
      q.answer = String(total);
      q.symbolic = `${q.a} + ${q.b} = ?`;
      q.pictorial = `${q.a} counters and ${q.b} more counters`;
    } else {
      q.a = randInt(1500, 10000);
      q.b = randInt(100, q.a - 80);
      q.answer = String(q.a - q.b);
      q.symbolic = `${q.a} - ${q.b} = ?`;
      q.pictorial = `${q.a} counters, remove ${q.b}`;
    }
    q.answerFormat = "whole";
    return q;
  }

  if (outcomeId === "5-N1" && (concept === "addition" || concept === "subtraction")) {
    if (concept === "addition") {
      const total = randInt(120000, 1000000);
      q.a = randInt(1200, total - 800);
      q.b = total - q.a;
      q.answer = String(total);
      q.symbolic = `${q.a} + ${q.b} = ?`;
      q.pictorial = `${q.a} counters and ${q.b} more counters`;
    } else {
      q.a = randInt(18000, 1000000);
      q.b = randInt(700, q.a - 500);
      q.answer = String(q.a - q.b);
      q.symbolic = `${q.a} - ${q.b} = ?`;
      q.pictorial = `${q.a} counters, remove ${q.b}`;
    }
    q.answerFormat = "whole";
    return q;
  }

  if (outcomeId === "5-N2" && concept === "fractions") {
    const denominator = pickOne([4, 5, 6, 8, 10, 12]);
    const op = Math.random() < 0.5 ? "+" : "-";
    let n1 = randInt(1, denominator - 1);
    let n2 = randInt(1, denominator - 1);
    if (op === "-" && n2 >= n1) {
      n1 = randInt(2, denominator - 1);
      n2 = randInt(1, n1 - 1);
    }
    const resultNumerator = op === "+" ? n1 + n2 : n1 - n2;
    q.fractionMode = "common_denom_op";
    q.op = op;
    q.n1 = n1;
    q.d1 = denominator;
    q.n2 = n2;
    q.d2 = denominator;
    q.numerator = n1;
    q.denominator = denominator;
    q.pictorial = `${n1}/${denominator} ${op} ${n2}/${denominator}`;
    q.symbolic = `${n1}/${denominator} ${op} ${n2}/${denominator} = ? Write in simplest form.`;
    q.answer = simplifyFraction(resultNumerator, denominator);
    q.answerFormat = "fraction";
    return q;
  }

  if (outcomeId === "6-N1" && concept === "fractions") {
    const denominator = pickOne([2, 3, 4, 5, 6, 8, 10, 12]);
    const numerator = randInt(1, denominator - 1);
    const whole = randInt(2, 9);
    q.fractionMode = "multiply_whole";
    q.n1 = numerator;
    q.d1 = denominator;
    q.whole = whole;
    q.numerator = numerator;
    q.denominator = denominator;
    q.pictorial = `${whole} groups of ${numerator}/${denominator}`;
    q.symbolic = `${whole} x ${numerator}/${denominator} = ? Write in simplest form.`;
    q.answer = simplifyFraction(whole * numerator, denominator);
    q.answerFormat = "fraction";
    return q;
  }

  if (outcomeId === "7-N1" && concept === "fractions") {
    const d1 = pickOne([2, 3, 4, 5, 6, 8, 10, 12]);
    const d2 = pickOne([2, 3, 4, 5, 6, 8, 10, 12]);
    const n1 = randInt(1, d1 - 1);
    const n2 = randInt(1, d2 - 1);
    const op = Math.random() < 0.5 ? "x" : "÷";
    const resultNumerator = op === "x" ? n1 * n2 : n1 * d2;
    const resultDenominator = op === "x" ? d1 * d2 : d1 * n2;
    q.fractionMode = "fraction_operation";
    q.op = op;
    q.n1 = n1;
    q.d1 = d1;
    q.n2 = n2;
    q.d2 = d2;
    q.numerator = n1;
    q.denominator = d1;
    q.pictorial = `${n1}/${d1} ${op} ${n2}/${d2}`;
    q.symbolic = `${n1}/${d1} ${op} ${n2}/${d2} = ? Write in simplest form.`;
    q.answer = simplifyFraction(resultNumerator, resultDenominator);
    q.answerFormat = "fraction";
    return q;
  }

  if ((outcomeId === "1-M1" || outcomeId === "2-M1" || outcomeId === "3-M1") && concept === "elapsed_time") {
    const startHour = randInt(1, 11);
    const startMinute = pickOne([0, 15, 30, 45]);
    const startTotal = startHour * 60 + startMinute;
    const duration = outcomeId === "1-M1" ? pickOne([15, 30, 45, 60]) : outcomeId === "2-M1" ? pickOne([20, 30, 40, 50, 60, 75, 90]) : pickOne([30, 45, 60, 75, 90, 105, 120, 135, 150]);
    const endTotal = startTotal + duration;
    q.startHour = startHour;
    q.startMinute = startMinute;
    q.endHour = Math.floor((endTotal / 60) % 12) || 12;
    q.endMinute = endTotal % 60;
    q.duration = duration;
    q.pictorial = `Timeline from ${clockLabelFromMinutes(startTotal)} to ${clockLabelFromMinutes(endTotal)}`;
    q.symbolic = `How many minutes pass from ${clockLabelFromMinutes(startTotal)} to ${clockLabelFromMinutes(endTotal)}?`;
    q.answer = String(duration);
    q.answerFormat = "whole";
    return q;
  }

  if ((outcomeId === "1-G1" || outcomeId === "2-G1" || outcomeId === "5-G1") && concept === "transform_2d") {
    if (outcomeId === "1-G1" || outcomeId === "2-G1") {
      const answer = pickOne(["slide", "flip", "turn"]);
      const line =
        answer === "slide"
          ? "The shape slides right with no turn."
          : answer === "flip"
            ? "The shape is mirrored across a vertical line."
            : "The shape turns a quarter-turn around a point.";
      q.pictorial = line;
      q.symbolic = "How did the shape move: slide, flip, or turn?";
      q.answer = answer;
      q.accepted = answer === "slide" ? ["translation"] : answer === "flip" ? ["reflection"] : ["rotation"];
      q.choices = ["slide", "flip", "turn"];
    } else {
      const answer = pickOne(["translation", "reflection", "rotation"]);
      const line =
        answer === "translation"
          ? "The shape slides right with no turn."
          : answer === "reflection"
            ? "The shape is mirrored across a vertical line."
            : "The shape turns a quarter-turn around a point.";
      q.pictorial = line;
      q.symbolic = "Which transformation is shown?";
      q.answer = answer;
      q.accepted = answer === "translation" ? ["slide"] : answer === "reflection" ? ["flip"] : ["turn"];
      q.choices = ["translation", "reflection", "rotation"];
    }
    q.answerFormat = "word";
    return q;
  }

  if ((outcomeId === "4-PR1" || outcomeId === "5-PR1" || outcomeId === "8-A1" || outcomeId === "9-PR1") && concept === "linear_relation_table") {
    const m = outcomeId === "9-PR1" ? pickOne([-4, -3, -2, -1, 1, 2, 3, 4]) : pickOne([1, 2, 3, 4, 5]);
    const b = outcomeId === "9-PR1" ? randInt(-6, 8) : randInt(0, 9);
    const xStart = outcomeId === "9-PR1" ? randInt(-2, 1) : 0;
    q.m = m;
    q.b = b;
    q.xValues = [xStart, xStart + 1, xStart + 2];
    q.yValues = q.xValues.map((x) => m * x + b);
    q.relationMode = outcomeId === "9-PR1" ? "rate" : "table_value";
    if (q.relationMode === "rate") {
      q.symbolic = "Use the table. What is the rate of change (change in y for each +1 in x)?";
      q.answer = String(m);
    } else {
      q.targetX = xStart + 3;
      q.targetY = m * q.targetX + b;
      q.symbolic = `Use the table rule. What is y when x = ${q.targetX}?`;
      q.answer = String(q.targetY);
    }
    q.pictorial = `Table values: (${q.xValues[0]}, ${q.yValues[0]}), (${q.xValues[1]}, ${q.yValues[1]}), (${q.xValues[2]}, ${q.yValues[2]})`;
    q.answerFormat = "whole";
    return q;
  }

  if ((outcomeId === "6-G1" || outcomeId === "7-G1" || outcomeId === "8-M1" || outcomeId === "9-SS1") && concept === "surface_area") {
    q.l = randInt(2, 10);
    q.w = randInt(2, 10);
    q.h = randInt(2, 10);
    q.pictorial = `Rectangular prism net dimensions: ${q.l}, ${q.w}, ${q.h}`;
    q.symbolic = "Find the surface area of the rectangular prism.";
    q.answer = String(2 * (q.l * q.w + q.l * q.h + q.w * q.h));
    q.answerFormat = "whole";
    return q;
  }

  if ((outcomeId === "7-SP1" || outcomeId === "8-SP1" || outcomeId === "9-SP1") && concept === "two_way_table") {
    q.tableRows = ["Group A", "Group B"];
    q.tableCols = ["Choice 1", "Choice 2"];
    q.a1 = randInt(8, 20);
    q.a2 = randInt(8, 20);
    q.b1 = randInt(8, 20);
    q.b2 = randInt(8, 20);
    q.twoWayMode = pickOne(["row_total", "column_total", "cell_difference"]);
    q.pictorial = `Group A | Choice 1: ${q.a1}, Choice 2: ${q.a2}; Group B | Choice 1: ${q.b1}, Choice 2: ${q.b2}`;
    if (q.twoWayMode === "row_total") {
      q.symbolic = "Using the table, what is the total for Group A?";
      q.answer = String(q.a1 + q.a2);
    } else if (q.twoWayMode === "column_total") {
      q.symbolic = "Using the table, what is the total for Choice 2?";
      q.answer = String(q.a2 + q.b2);
    } else {
      q.symbolic = "How many more chose Choice 1 in Group A than in Group B?";
      q.answer = String(Math.abs(q.a1 - q.b1));
    }
    q.answerFormat = "whole";
    return q;
  }

  if (outcomeId === "9-SP1" && concept === "probability_compound") {
    q.red = randInt(2, 7);
    q.blue = randInt(2, 7);
    q.total = q.red + q.blue;
    q.secondBlue = q.blue - 1;
    q.pictorial = `Bag model: ${q.red} red and ${q.blue} blue counters`;
    q.symbolic = "Two counters are drawn without replacement. What is P(red then blue)? Give simplest fraction.";
    q.answer = simplifyFraction(q.red * q.secondBlue, q.total * (q.total - 1));
    q.answerFormat = "fraction";
    return q;
  }

  return q;
}

function buildReleaseReadyVariant(template, options = {}) {
  const maxAttempts = Number.isFinite(Number(options.maxAttempts)) ? Math.max(1, Number(options.maxAttempts)) : 64;
  let bestCandidate = null;
  let bestScore = Number.POSITIVE_INFINITY;

  for (let i = 0; i < maxAttempts; i += 1) {
    const candidate = synchronizePictorialQuestion(makeVariant(template));
    const validation = validateGeneratedQuestion(candidate, { strictLeakCheck: true });
    if (validation.ok) return candidate;
    if (validation.reasons.length < bestScore) {
      bestScore = validation.reasons.length;
      bestCandidate = candidate;
    }
  }

  const fallback = synchronizePictorialQuestion(buildAlignedFallbackVariant(template));
  const fallbackValidation = validateGeneratedQuestion(fallback, { strictLeakCheck: true });
  if (fallbackValidation.ok) return fallback;

  if (!bestCandidate) return fallback;
  return synchronizePictorialQuestion(bestCandidate);
}

function questionAuditSnapshot(question) {
  if (!question || typeof question !== "object") return null;
  return {
    grade: Number(question.grade),
    outcome: String(question.outcome || ""),
    strand: String(question.strand || ""),
    concept: String(question.concept || ""),
    difficulty: Number(question.difficulty),
    achievementBand: String(question.achievementBand || ""),
    answerFormat: String(question.answerFormat || ""),
    answer: toText(question.answer),
    symbolic: String(question.symbolic || ""),
    pictorial: String(question.pictorial || "")
  };
}

function normalizeAuditGradeList(values) {
  if (!Array.isArray(values)) return [];
  const cleaned = values
    .map((value) => Number(value))
    .filter((value) => Number.isFinite(value) && value >= 0 && value <= 9)
    .map((value) => Math.round(value));
  return [...new Set(cleaned)].sort((a, b) => a - b);
}

function normalizeAuditOutcomeList(values) {
  if (!Array.isArray(values)) return [];
  const cleaned = values
    .map((value) => String(value || "").trim())
    .filter(Boolean);
  return [...new Set(cleaned)];
}

function buildAuditTemplateSelection(templates, mode = "quick") {
  if (!Array.isArray(templates) || !templates.length) return [];
  const grouped = new Map();
  templates.forEach((template) => {
    const key = `${template.grade}|${template.outcome}|${template.concept}`;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(template);
  });

  const selected = [];
  grouped.forEach((group) => {
    const ordered = [...group].sort((a, b) => Number(a.difficulty || 0) - Number(b.difficulty || 0));
    if (mode === "full") {
      selected.push(...ordered);
      return;
    }
    const indexes = [Math.floor((ordered.length - 1) / 2)].filter((index) => index >= 0 && index < ordered.length);
    const seen = new Set();
    indexes.forEach((index) => {
      const row = ordered[index];
      if (!row || seen.has(row.id)) return;
      seen.add(row.id);
      selected.push(row);
    });
  });
  return selected;
}

function runQuestionBankAudit(options = {}) {
  const mode = String(options.mode || "quick").toLowerCase() === "full" ? "full" : "quick";
  const strictLeakCheck = options.strictLeakCheck !== false;
  const grades = normalizeAuditGradeList(options.grades);
  const outcomes = normalizeAuditOutcomeList(options.outcomes);
  const samplesPerTemplate = clamp(Number(options.samplesPerTemplate) || (mode === "full" ? 2 : 1), 1, 6);
  const maxIssues = clamp(Number(options.maxIssues) || (mode === "full" ? 500 : 120), 20, 4000);
  const maxAttempts = clamp(Number(options.maxAttempts) || (mode === "full" ? 24 : 12), 6, 96);

  const filteredTemplates = questionTemplates.filter((template) => {
    if (grades.length && !grades.includes(Number(template.grade))) return false;
    if (outcomes.length && !outcomes.includes(String(template.outcome || ""))) return false;
    return true;
  });

  const selectedTemplates = buildAuditTemplateSelection(filteredTemplates, mode);
  const expectedOutcomes = new Set();
  const gradeScope = grades.length ? grades : Array.from({ length: 10 }, (_, idx) => idx);
  gradeScope.forEach((grade) => {
    getOutcomesForGrade(grade).forEach((outcome) => {
      if (!outcomes.length || outcomes.includes(outcome.id)) expectedOutcomes.add(outcome.id);
    });
  });
  const coveredOutcomes = new Set(selectedTemplates.map((template) => String(template.outcome || "")));

  const issues = [];
  expectedOutcomes.forEach((outcomeId) => {
    if (coveredOutcomes.has(outcomeId)) return;
    if (issues.length >= maxIssues) return;
    issues.push({
      type: "coverage",
      outcome: outcomeId,
      reasons: ["No templates available for this outcome in the audit scope."]
    });
  });

  let generatedQuestions = 0;
  let passedQuestions = 0;
  let failedQuestions = 0;

  for (const template of selectedTemplates) {
    for (let i = 0; i < samplesPerTemplate; i += 1) {
      generatedQuestions += 1;
      const candidate = buildReleaseReadyVariant(template, { maxAttempts });
      const validation = validateGeneratedQuestion(candidate, { strictLeakCheck });
      if (validation.ok) {
        passedQuestions += 1;
      } else {
        failedQuestions += 1;
        if (issues.length < maxIssues) {
          issues.push({
            type: "question",
            template: {
              id: template.id,
              grade: template.grade,
              outcome: template.outcome,
              strand: template.strand,
              concept: template.concept,
              difficulty: template.difficulty
            },
            question: questionAuditSnapshot(candidate),
            reasons: [...validation.reasons]
          });
        }
      }
    }
  }

  const coverageRatio = expectedOutcomes.size ? coveredOutcomes.size / expectedOutcomes.size : 1;
  const passRate = generatedQuestions ? passedQuestions / generatedQuestions : 1;
  return {
    summary: {
      mode,
      strictLeakCheck,
      grades: gradeScope,
      outcomesFilterCount: outcomes.length,
      selectedTemplates: selectedTemplates.length,
      generatedQuestions,
      passedQuestions,
      failedQuestions,
      passRate: Number(passRate.toFixed(4)),
      expectedOutcomes: expectedOutcomes.size,
      coveredOutcomes: coveredOutcomes.size,
      coverageRatio: Number(coverageRatio.toFixed(4)),
      issueCount: issues.length
    },
    issues
  };
}

function sampleQuestionVariants(options = {}) {
  const parsedGrade = Number(options.grade);
  const grade = Number.isFinite(parsedGrade) ? clamp(Math.round(parsedGrade), 0, 9) : clamp(Number(state.grade) || 0, 0, 9);
  const outcome = String(options.outcome || "").trim();
  const count = clamp(Number(options.count) || 5, 1, 30);
  const maxAttempts = clamp(Number(options.maxAttempts) || 16, 6, 96);
  const pool = questionTemplates.filter((template) => {
    if (Number(template.grade) !== grade) return false;
    if (outcome && String(template.outcome || "") !== outcome) return false;
    return true;
  });
  if (!pool.length) return [];
  const rows = [];
  for (let i = 0; i < count; i += 1) {
    const template = pool[i % pool.length];
    const candidate = buildReleaseReadyVariant(template, { maxAttempts });
    const validation = validateGeneratedQuestion(candidate, { strictLeakCheck: true });
    rows.push({
      template: {
        id: template.id,
        grade: template.grade,
        outcome: template.outcome,
        strand: template.strand,
        concept: template.concept,
        difficulty: template.difficulty
      },
      question: questionAuditSnapshot(candidate),
      validation
    });
  }
  return rows;
}

function pickQuestion() {
  const gradeTemplates = questionTemplates.filter((template) => template.grade === state.grade);
  if (!gradeTemplates.length) return null;

  let pool = gradeTemplates;
  let targetDifficulty = state.targetDifficulty;
  let conceptFocusForDifficulty = [];
  const strandScoped = state.selectedStrand !== "all" ? pool.filter((template) => template.strand === state.selectedStrand) : [];
  if (!state.remediationOutcome && state.selectedStrand !== "all" && strandScoped.length) {
    pool = strandScoped;
  }

  if (state.remediationOutcome) {
    pool = pool.filter((template) => template.outcome === state.remediationOutcome);
    if (state.remediationConcept) {
      const byConcept = pool.filter((template) => template.concept === state.remediationConcept);
      if (byConcept.length) {
        pool = byConcept;
        conceptFocusForDifficulty = [state.remediationConcept];
      }
    }
    targetDifficulty = Math.max(1, outcomeChallengeDifficulty(state.remediationOutcome) - 1);
    if (state.remediationConcept) {
      targetDifficulty = Math.min(targetDifficulty, conceptChallengeDifficulty(state.remediationConcept));
    }
  } else if (state.selectedOutcome !== "all") {
    pool = pool.filter((template) => template.outcome === state.selectedOutcome);
    targetDifficulty = outcomeChallengeDifficulty(state.selectedOutcome);
  } else {
    const outcomes = getOutcomesForGrade();
    const scopedOutcomes = state.selectedStrand === "all" ? outcomes : outcomes.filter((outcome) => outcome.strand === state.selectedStrand);
    const outcomePool = scopedOutcomes.length ? scopedOutcomes : outcomes;
    const sorted = [...outcomePool].sort((a, b) => masteryForOutcome(a.id) - masteryForOutcome(b.id));
    const weakest = sorted.slice(0, Math.max(2, Math.ceil(sorted.length / 2))).map((item) => item.id);
    pool = pool.filter((template) => weakest.includes(template.outcome));
    if (weakest.length) {
      const challengeAverage =
        weakest.reduce((sum, outcomeId) => sum + outcomeChallengeDifficulty(outcomeId), 0) / weakest.length;
      targetDifficulty = Math.round(challengeAverage);
    }

    const scopedConceptPool = uniqueValues(outcomePool.flatMap((outcome) => conceptsForOutcome(outcome, state.grade)));
    const weakConceptLimit = Math.max(2, Math.ceil(Math.max(1, scopedConceptPool.length) / 3));
    const weakConcepts =
      state.selectedStrand === "all"
        ? weakestConceptsForGrade(weakConceptLimit)
        : [...scopedConceptPool].sort((a, b) => conceptNeedScore(b) - conceptNeedScore(a)).slice(0, weakConceptLimit);
    if (weakConcepts.length) {
      const byConcept = pool.filter((template) => weakConcepts.includes(template.concept));
      if (byConcept.length) {
        pool = byConcept;
        conceptFocusForDifficulty = weakConcepts;
      }
    }
  }

  if (!pool.length) {
    if (state.selectedStrand !== "all" && strandScoped.length) {
      pool = strandScoped;
    } else {
      pool = gradeTemplates;
    }
  }

  const conceptTarget = conceptFocusForDifficulty.length
    ? Math.round(
        conceptFocusForDifficulty.reduce((sum, concept) => sum + conceptChallengeDifficulty(concept), 0) /
          conceptFocusForDifficulty.length
      )
    : targetDifficulty;
  const blendedTarget = clamp(
    Math.round((targetDifficulty + state.targetDifficulty + conceptTarget) / 3),
    1,
    achievementScale.length
  );
  let byDifficulty = pool.filter((template) => Math.abs(template.difficulty - blendedTarget) <= 1);
  if (!byDifficulty.length) byDifficulty = pool;

  const pickCandidate = (limit, shouldSkip) => {
    for (let i = 0; i < limit; i += 1) {
      const base = pickOne(byDifficulty);
      const variant = buildReleaseReadyVariant(base, { maxAttempts: 20 });
      const key = questionKey(variant);
      if (!key) continue;
      if (shouldSkip(key)) continue;
      rememberQuestionKey(key);
      return variant;
    }
    return null;
  };

  const strictCandidate = pickCandidate(
    320,
    (key) => state.askedQuestionKeys.has(key) || state.persistentQuestionKeys.has(key) || isQuestionRecentlyUsed(key)
  );
  if (strictCandidate) return strictCandidate;

  const sessionUniqueCandidate = pickCandidate(320, (key) => state.askedQuestionKeys.has(key) || isQuestionRecentlyUsed(key));
  if (sessionUniqueCandidate) return sessionUniqueCandidate;

  const cooldownCandidate = pickCandidate(320, (key) => isQuestionRecentlyUsed(key));
  if (cooldownCandidate) return cooldownCandidate;

  const fallback = buildReleaseReadyVariant(pickOne(byDifficulty), { maxAttempts: 40 });
  rememberQuestionKey(questionKey(fallback));
  return fallback;
}

function encodeSvg(svg) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function currentVoiceAvatarProfile() {
  return voiceAvatarProfiles[state.avatarStyle] || voiceAvatarProfiles.mentor;
}

function avatarAccessorySvg(key, profile) {
  if (key === "mentor") {
    return "<rect x='37' y='48' width='11' height='8' rx='4' fill='none' stroke='#d8f0ff' stroke-width='1.7'/><rect x='51' y='48' width='11' height='8' rx='4' fill='none' stroke='#d8f0ff' stroke-width='1.7'/><line x1='48' y1='52' x2='51' y2='52' stroke='#d8f0ff' stroke-width='1.4'/>";
  }
  if (key === "explorer") {
    return "<circle cx='30' cy='53' r='4' fill='#2b2f52'/><circle cx='66' cy='53' r='4' fill='#2b2f52'/><path d='M30 53 C38 42,58 42,66 53' fill='none' stroke='#2b2f52' stroke-width='2'/> ";
  }
  if (key === "spark") {
    return "<path d='M69 23 L72 29 L78 30 L74 34 L75 40 L69 37 L63 40 L64 34 L60 30 L66 29 Z' fill='#ffd869' stroke='#8b5a00' stroke-width='1.3'/>";
  }
  if (key === "guide") {
    return `<rect x='59' y='76' width='14' height='10' rx='2' fill='${profile.glow}' opacity='0.9'/><line x1='66' y1='78' x2='66' y2='84' stroke='#2d5872' stroke-width='1.2'/>`;
  }
  return "";
}

function buildVoiceAvatarSvg(talking = false, avatarKey = state.avatarStyle) {
  const profile = voiceAvatarProfiles[avatarKey] || voiceAvatarProfiles.mentor;
  const mouth = talking
    ? `<ellipse cx='50' cy='74' rx='8' ry='5' fill='${profile.mouth}'/>`
    : `<path d='M41 73 Q50 80 59 73' fill='none' stroke='${profile.mouth}' stroke-width='2.6' stroke-linecap='round'/>`;
  const accessory = avatarAccessorySvg(avatarKey, profile);
  return encodeSvg(`
    <svg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'>
      <defs>
        <linearGradient id='bg' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stop-color='${profile.bg1}'/>
          <stop offset='100%' stop-color='${profile.bg2}'/>
        </linearGradient>
      </defs>
      <rect x='1.5' y='1.5' width='93' height='93' rx='20' fill='url(#bg)' stroke='${profile.frame}' stroke-width='2'/>
      <circle cx='48' cy='48' r='34' fill='${profile.aura}' opacity='0.32'/>
      <path d='M56 25 C70 24,76 34,76 44 C76 49,71 52,66 48 C65 39,61 32,52 29 Z' fill='${profile.hair}'/>
      <ellipse cx='48' cy='50' rx='20' ry='23' fill='${profile.skin}'/>
      <path d='M28 47 C28 33,39 24,52 24 C61 24,69 28,72 37 C67 34,63 34,59 33 C48 30,39 36,33 45 Z' fill='${profile.hair}'/>
      <circle cx='43' cy='51' r='2.7' fill='${profile.eye}'/>
      <circle cx='57' cy='51' r='2.7' fill='${profile.eye}'/>
      <ellipse cx='50' cy='61' rx='4' ry='3.2' fill='${profile.nose}'/>
      ${mouth}
      ${accessory}
      <path d='M34 82 C40 73,56 73,63 82' fill='${profile.shirt}'/>
      <path d='M32 84 C40 70,57 70,64 84' fill='none' stroke='${profile.glow}' stroke-width='2.3' opacity='0.7'/>
    </svg>
  `);
}

function renderVoiceAvatar(talking = false) {
  const profile = currentVoiceAvatarProfile();
  if (ui.voiceAvatarImage) {
    ui.voiceAvatarImage.src = buildVoiceAvatarSvg(talking, state.avatarStyle);
    ui.voiceAvatarImage.alt = `${profile.label} voice avatar`;
  }
  if (ui.voiceAvatarPreview) {
    ui.voiceAvatarPreview.src = buildVoiceAvatarSvg(false, state.avatarStyle);
    ui.voiceAvatarPreview.alt = `${profile.label} preview`;
  }
  if (ui.voiceAvatarLabel) {
    ui.voiceAvatarLabel.textContent = `Active avatar: ${profile.label}`;
  }
}

function applyAvatarStyle(style) {
  const key = String(style || "");
  state.avatarStyle = voiceAvatarProfiles[key] ? key : "mentor";
  savePreference("numera_avatar_style", state.avatarStyle);
  if (ui.voiceAvatarSelect) ui.voiceAvatarSelect.value = state.avatarStyle;
  renderVoiceAvatar(state.avatarSpeaking);
}

function setAvatarSpeaking(speaking) {
  const active = Boolean(speaking);
  state.avatarSpeaking = active;
  if (ui.feedbackVisual) {
    ui.feedbackVisual.classList.toggle("speaking", active);
  }
  if (avatarTalkIntervalId) {
    window.clearInterval(avatarTalkIntervalId);
    avatarTalkIntervalId = null;
  }
  if (!active) {
    renderVoiceAvatar(false);
    return;
  }
  let mouthOpen = true;
  renderVoiceAvatar(mouthOpen);
  avatarTalkIntervalId = window.setInterval(() => {
    mouthOpen = !mouthOpen;
    renderVoiceAvatar(mouthOpen);
  }, 170);
}

function normalizeStrandKey(strand) {
  const value = String(strand || "").toLowerCase();
  if (value.includes("number")) return "number";
  if (value.includes("algebra")) return "algebra";
  if (value.includes("pattern")) return "patterns";
  if (value.includes("statistics") || value.includes("probability")) return "stats";
  if (value.includes("shape") || value.includes("geometry")) return "geometry";
  if (value.includes("measurement")) return "measurement";
  return "general";
}

function strandVisual(strand) {
  return strandVisualProfiles[normalizeStrandKey(strand)] || strandVisualProfiles.general;
}

function setFeedbackVisual(mode, badgeText) {
  if (!ui.feedbackVisual) return;
  const visualMode = ["success", "warn", "error", "idle"].includes(mode) ? mode : "idle";
  ui.feedbackVisual.className = `feedback-visual ${visualMode}${state.avatarSpeaking ? " speaking" : ""}`;
  if (ui.feedbackBadgeText) {
    ui.feedbackBadgeText.textContent = badgeText || (visualMode === "idle" ? "Ready" : visualMode);
  }
}

function buildStrandIconSvg(strand) {
  const visual = strandVisual(strand);
  return encodeSvg(`
    <svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'>
      <rect x='1' y='1' width='26' height='26' rx='7' fill='${visual.accent}' stroke='${visual.primary}' />
      <rect x='4' y='4' width='20' height='20' rx='5' fill='${visual.primary}' opacity='0.2' />
      <text x='14' y='18' text-anchor='middle' font-family='Verdana' font-size='8' font-weight='700' fill='${visual.secondary}'>${visual.glyph}</text>
    </svg>
  `);
}

function buildMascotSvg(strand) {
  const visual = strandVisual(strand);
  return encodeSvg(`
    <svg xmlns='http://www.w3.org/2000/svg' width='300' height='170' viewBox='0 0 300 170'>
      <rect x='1' y='1' width='298' height='168' rx='14' fill='#0f1b47' stroke='${visual.primary}' />
      <rect x='16' y='24' width='108' height='108' rx='18' fill='${visual.primary}' opacity='0.24' />
      <rect x='40' y='44' width='60' height='68' rx='10' fill='${visual.secondary}' />
      <rect x='47' y='55' width='46' height='20' rx='6' fill='#ffffff' opacity='0.82' />
      <circle cx='59' cy='65' r='4' fill='${visual.accent}' />
      <circle cx='81' cy='65' r='4' fill='${visual.accent}' />
      <rect x='56' y='84' width='28' height='7' rx='3' fill='${visual.accent}' />
      <rect x='140' y='28' width='145' height='42' rx='9' fill='${visual.accent}' />
      <text x='214' y='54' text-anchor='middle' font-family='Verdana' font-size='15' font-weight='700' fill='${visual.secondary}'>${visual.mascot}</text>
      <rect x='140' y='79' width='145' height='50' rx='10' fill='${visual.primary}' opacity='0.18' />
      <text x='214' y='103' text-anchor='middle' font-family='Verdana' font-size='11' fill='#edf3ff'>${visual.label}</text>
      <text x='214' y='121' text-anchor='middle' font-family='Verdana' font-size='13' font-weight='700' fill='${visual.secondary}'>${visual.glyph}</text>
    </svg>
  `);
}

function equippedAvatarItem(profile, slot) {
  if (!profile || !profile.equippedItems) return null;
  const itemId = String(profile.equippedItems[slot] || "none");
  return avatarShopItemById[itemId] || null;
}

function avatarLoadoutText(profile) {
  if (!profile) return "Equipped: Starter set";
  ensureLearnerEconomy(profile);
  const parts = avatarShopSlots
    .map((slot) => {
      const item = equippedAvatarItem(profile, slot);
      return item ? `${slot}: ${item.name}` : "";
    })
    .filter(Boolean);
  return parts.length ? `Equipped: ${parts.join(" | ")}` : "Equipped: Starter set";
}

function avatarShopSlotLabel(slot) {
  const labels = { hat: "Hat", eyewear: "Eyewear", outfit: "Outfit", aura: "Aura" };
  return labels[String(slot || "").trim()] || "Style";
}

function avatarShopItemArtSvg(item) {
  const color = escapeSvgValue(item && item.color ? item.color : "#8fd8ff");
  const trim = escapeSvgValue(item && item.trim ? item.trim : "#1f4062");
  const slot = String(item && item.slot ? item.slot : "");
  if (slot === "hat") {
    return `<rect x='34' y='40' width='88' height='24' rx='12' fill='${color}' stroke='${trim}' stroke-width='4'/><rect x='20' y='64' width='116' height='14' rx='7' fill='${trim}'/><circle cx='78' cy='55' r='6' fill='#f4fbff' opacity='0.74'/>`;
  }
  if (slot === "eyewear") {
    return `<rect x='30' y='52' width='42' height='28' rx='8' fill='${color}' stroke='${trim}' stroke-width='4'/><rect x='84' y='52' width='42' height='28' rx='8' fill='${color}' stroke='${trim}' stroke-width='4'/><rect x='72' y='62' width='12' height='8' rx='4' fill='${trim}'/>`;
  }
  if (slot === "outfit") {
    return `<rect x='32' y='32' width='92' height='78' rx='18' fill='${color}' stroke='${trim}' stroke-width='4'/><rect x='18' y='40' width='20' height='48' rx='10' fill='${trim}'/><rect x='118' y='40' width='20' height='48' rx='10' fill='${trim}'/><rect x='62' y='46' width='32' height='12' rx='6' fill='#f5fbff' opacity='0.74'/>`;
  }
  if (slot === "aura") {
    return `<circle cx='78' cy='70' r='42' fill='${color}' opacity='0.24'/><circle cx='78' cy='70' r='34' fill='none' stroke='${trim}' stroke-width='6'/><circle cx='78' cy='70' r='15' fill='${color}' opacity='0.46'/>`;
  }
  return `<rect x='30' y='36' width='96' height='68' rx='16' fill='${color}' stroke='${trim}' stroke-width='4'/>`;
}

function buildAvatarShopItemPreviewSvg(item, options = {}) {
  const owned = Boolean(options.owned);
  const equipped = Boolean(options.equipped);
  const frame = equipped ? "#74f3bc" : owned ? "#90d8ff" : "#92a7ff";
  const label = escapeSvgValue(truncateSvgText(item && item.name ? item.name : "Item", 18));
  const slotLabel = escapeSvgValue(avatarShopSlotLabel(item && item.slot));
  const badge = equipped ? "EQUIPPED" : owned ? "OWNED" : "SHOP";
  const art = avatarShopItemArtSvg(item);
  return encodeSvg(`
    <svg xmlns='http://www.w3.org/2000/svg' width='280' height='184' viewBox='0 0 280 184'>
      <defs>
        <linearGradient id='cardBg' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stop-color='#111b4a'/>
          <stop offset='100%' stop-color='#1d2b6a'/>
        </linearGradient>
        <clipPath id='itemArtClip'>
          <rect x='16' y='54' width='248' height='82' rx='14'/>
        </clipPath>
      </defs>
      <rect x='4' y='4' width='272' height='176' rx='20' fill='url(#cardBg)' stroke='${frame}' stroke-width='4'/>
      <rect x='16' y='16' width='92' height='30' rx='12' fill='${frame}' opacity='0.22'/>
      <text x='62' y='36' text-anchor='middle' font-family='Verdana' font-size='12' font-weight='700' fill='${frame}'>${badge}</text>
      <rect x='16' y='54' width='248' height='82' rx='14' fill='#0d173f' stroke='${frame}' stroke-opacity='0.4'/>
      <g clip-path='url(#itemArtClip)'>
        <g transform='translate(70 34) scale(0.87)'>
          ${art}
        </g>
      </g>
      <text x='20' y='154' font-family='Verdana' font-size='16' font-weight='700' fill='#eff5ff'>${label}</text>
      <text x='20' y='170' font-family='Verdana' font-size='11' fill='#c5d5ff'>${slotLabel}</text>
    </svg>
  `);
}

function renderAvatarShop(profile) {
  const activeProfile = profile && typeof profile === "object" ? profile : createEmptyLearnerProfile(state.studentName, state.grade);
  ensureLearnerEconomy(activeProfile);
  const coins = Number(activeProfile.coins || 0);

  if (ui.coinBalance) ui.coinBalance.textContent = `Coins: ${coins}`;
  if (ui.avatarLoadout) ui.avatarLoadout.textContent = avatarLoadoutText(activeProfile);
  if (ui.avatarShopCoinTotal) ui.avatarShopCoinTotal.textContent = `Coins: ${coins}`;
  if (!ui.avatarShopGrid) return;

  const owned = new Set(activeProfile.ownedItems || []);
  const equipped = activeProfile.equippedItems || defaultAvatarEquip;

  ui.avatarShopGrid.innerHTML = avatarShopCatalog
    .map((item) => {
      const isOwned = owned.has(item.id);
      const isEquipped = equipped[item.slot] === item.id;
      const canAfford = coins >= item.cost;
      const action = isOwned ? "equip" : "buy";
      const disabled = isEquipped || (!isOwned && !canAfford);
      const buttonLabel = isEquipped ? "Equipped" : isOwned ? "Equip" : "Buy";
      const priceText = `${item.cost} coins`;
      const ownershipText = isEquipped ? "Equipped" : isOwned ? "Owned" : "Available";
      const statusClass = isEquipped ? "equipped" : !canAfford && !isOwned ? "locked" : "";
      const preview = buildAvatarShopItemPreviewSvg(item, { owned: isOwned, equipped: isEquipped });
      return `
        <article class="avatar-shop-item ${statusClass}" role="listitem">
          <img class="avatar-shop-item-image" src="${preview}" alt="${escapeHtml(item.name)} preview" />
          <div class="avatar-shop-item-meta-wrap">
            <p class="avatar-shop-item-name">${escapeHtml(item.name)}</p>
            <p class="avatar-shop-item-meta">${avatarShopSlotLabel(item.slot)} | ${ownershipText}</p>
          </div>
          <p class="avatar-shop-item-cost">${priceText}</p>
          <button class="avatar-shop-item-btn" type="button" data-shop-action="${action}" data-item-id="${item.id}" ${disabled ? "disabled" : ""}>
            ${buttonLabel}
          </button>
        </article>
      `;
    })
    .join("");
}

function buildAvatarSvg(overallMastery, profile = state.learnerProfile) {
  const overall = Number.isFinite(overallMastery) ? overallMastery : 0;
  const tier = overall >= 85 ? 4 : overall >= 65 ? 3 : overall >= 40 ? 2 : 1;
  const colorByTier = ["#7fa7ff", "#2bf2ff", "#66fbb0", "#ffd264", "#ff7ca3"];
  const primary = colorByTier[tier];
  const activeProfile = profile && typeof profile === "object" ? profile : null;
  if (activeProfile) ensureLearnerEconomy(activeProfile);

  const hat = equippedAvatarItem(activeProfile, "hat");
  const eyewear = equippedAvatarItem(activeProfile, "eyewear");
  const outfit = equippedAvatarItem(activeProfile, "outfit");
  const aura = equippedAvatarItem(activeProfile, "aura");
  const outfitFill = outfit ? outfit.color : "#6f89ff";
  const outfitTrim = outfit ? outfit.trim : "#2bf2ff";
  const auraLayer = aura
    ? `<circle cx='60' cy='58' r='44' fill='${aura.color}' opacity='0.18'/><circle cx='60' cy='58' r='41' fill='none' stroke='${aura.trim}' stroke-width='2' opacity='0.5'/>`
    : "";
  const hatLayer = hat
    ? `<rect x='31' y='18' width='58' height='16' rx='8' fill='${hat.color}' stroke='${hat.trim}'/><rect x='24' y='30' width='72' height='8' rx='4' fill='${hat.trim}'/>`
    : "";
  const eyewearLayer = eyewear
    ? `<rect x='34' y='45' width='22' height='13' rx='4' fill='${eyewear.color}' stroke='${eyewear.trim}'/><rect x='64' y='45' width='22' height='13' rx='4' fill='${eyewear.color}' stroke='${eyewear.trim}'/><rect x='56' y='49' width='8' height='4' rx='2' fill='${eyewear.trim}'/>`
    : "";

  return encodeSvg(`
    <svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'>
      <rect x='4' y='4' width='112' height='112' rx='20' fill='#0f173e' stroke='${primary}' />
      ${auraLayer}
      <circle cx='60' cy='52' r='24' fill='#ffd8be' stroke='${primary}' stroke-width='1.4' />
      ${hatLayer}
      <circle cx='52' cy='52' r='3' fill='#2b3156'/>
      <circle cx='68' cy='52' r='3' fill='#2b3156'/>
      <path d='M52 64 Q60 70 68 64' fill='none' stroke='#8f2a42' stroke-width='2.2' stroke-linecap='round'/>
      ${eyewearLayer}
      <rect x='32' y='76' width='56' height='28' rx='12' fill='${outfitFill}' stroke='${outfitTrim}' stroke-width='2' />
      <rect x='44' y='84' width='32' height='6' rx='3' fill='#f2f7ff' opacity='0.75'/>
      <rect x='18' y='103' width='84' height='8' rx='4' fill='${primary}' opacity='0.28'/>
    </svg>
  `);
}

function renderHeroStage(question) {
  const activeQuestion = question || state.currentQuestion;
  const visual = strandVisual(activeQuestion ? activeQuestion.strand : "general");
  if (ui.heroHeading) {
    ui.heroHeading.textContent = activeQuestion
      ? `${visual.label} Focus`
      : "High-Impact Math Learning for Every Learner";
  }
  if (ui.heroSubline) {
    ui.heroSubline.textContent = activeQuestion
      ? `${visual.mascot} is your strand guide. Solve this challenge with clear models, precise feedback, and strong reasoning.`
      : "Numera unites visual reasoning, targeted feedback, and personalized scaffolding to drive measurable growth.";
  }
  if (ui.strandMascot) {
    ui.strandMascot.src = buildMascotSvg(activeQuestion ? activeQuestion.strand : "general");
    ui.strandMascot.alt = `${visual.mascot} mascot for ${visual.label}`;
  }
  if (ui.mascotLine) {
    ui.mascotLine.textContent = visual.line;
  }
}

function renderLearnerAvatar(overallMastery) {
  if (!ui.avatarImage || !ui.avatarTitle) return;
  const overall = Number.isFinite(overallMastery) ? overallMastery : 0;
  if (state.learnerProfile) ensureLearnerEconomy(state.learnerProfile);
  let title = "Explorer";
  if (overall >= 85) {
    title = "Math Vanguard";
  } else if (overall >= 65) {
    title = "Strategy Builder";
  } else if (overall >= 40) {
    title = "Momentum Learner";
  }
  ui.avatarTitle.textContent = title;
  ui.avatarImage.src = buildAvatarSvg(overall, state.learnerProfile);
  renderAvatarShop(state.learnerProfile);
}

function setAvatarShopFeedback(message, mode = "idle") {
  setAvatarShopStatus(message, mode === "idle" ? "" : mode);
  if (!state.started || !ui.feedbackBox) return;
  ui.feedbackBox.textContent = message;
  ui.feedbackBox.className = `feedback ${mode}`;
}

function openAvatarShopRunner() {
  if (isAssessmentRunnerOpen()) {
    closeAssessmentRunner();
  }
  if (!state.learnerProfile) {
    loadLearnerProfile(state.studentName, state.grade);
  }
  renderAvatarShop(state.learnerProfile);
  setAvatarShopStatus("Choose an item to buy or equip.", "warn");
  setAvatarShopRunnerVisible(true);
  window.requestAnimationFrame(() => {
    if (ui.avatarShopExitBtn) ui.avatarShopExitBtn.focus();
  });
}

function closeAvatarShopRunner() {
  setAvatarShopRunnerVisible(false);
  if (ui.openAvatarShopBtn && ui.openAvatarShopBtn.offsetParent !== null) ui.openAvatarShopBtn.focus();
}

function purchaseAvatarItem(itemId) {
  if (!state.learnerProfile) return;
  const item = avatarShopItemById[String(itemId || "").trim()];
  if (!item) return;
  const profile = state.learnerProfile;
  ensureLearnerEconomy(profile);

  if ((profile.ownedItems || []).includes(item.id)) {
    profile.equippedItems[item.slot] = item.id;
    saveLearnerProfile();
    renderProgress();
    setAvatarShopFeedback(`${item.name} is now equipped.`, "success");
    return;
  }

  if (Number(profile.coins || 0) < item.cost) {
    const missing = Math.max(0, item.cost - Number(profile.coins || 0));
    setAvatarShopFeedback(`Keep going. You need ${missing} more coin${missing === 1 ? "" : "s"} to unlock ${item.name}.`, "warn");
    renderProgress();
    return;
  }

  profile.coins = Math.max(0, Number(profile.coins || 0) - item.cost);
  profile.ownedItems = uniqueValues([...(profile.ownedItems || []), item.id]);
  profile.equippedItems[item.slot] = item.id;
  saveLearnerProfile();
  renderProgress();
  setAvatarShopFeedback(`Nice unlock. ${item.name} is now equipped.`, "success");
}

function equipAvatarItem(itemId) {
  if (!state.learnerProfile) return;
  const item = avatarShopItemById[String(itemId || "").trim()];
  if (!item) return;
  const profile = state.learnerProfile;
  ensureLearnerEconomy(profile);
  if (!(profile.ownedItems || []).includes(item.id)) return;
  profile.equippedItems[item.slot] = item.id;
  saveLearnerProfile();
  renderProgress();
  setAvatarShopFeedback(`${item.name} is now active on your avatar.`, "success");
}

function escapeSvgValue(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function truncateSvgText(value, maxLength = 72) {
  const text = String(value || "").replace(/\s+/g, " ").trim();
  if (!text) return "";
  const limit = Math.max(8, Number(maxLength) || 72);
  return text.length > limit ? `${text.slice(0, Math.max(0, limit - 1)).trimEnd()}…` : text;
}

function pictorialFrameSvg(question, title, subtitle, body) {
  const visual = strandVisual(question ? question.strand : "general");
  const safeTitle = escapeSvgValue(truncateSvgText(title || "Math visual", 40));
  const safeSubtitle = escapeSvgValue(truncateSvgText(subtitle || "", 96));
  const subtitleText = safeSubtitle
    ? `<text x='42' y='76' font-size='16' font-family='Verdana' fill='#d4e1ff'>${safeSubtitle}</text>`
    : "";
  return encodeSvg(
    `<svg xmlns='http://www.w3.org/2000/svg' width='840' height='320' viewBox='0 0 840 320'>
      <defs>
        <linearGradient id='bg' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stop-color='#131d4f'/>
          <stop offset='100%' stop-color='#0b1233'/>
        </linearGradient>
        <linearGradient id='card' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stop-color='#111b48'/>
          <stop offset='100%' stop-color='#0f173e'/>
        </linearGradient>
        <clipPath id='content-clip'>
          <rect x='22' y='82' width='796' height='214' rx='12'/>
        </clipPath>
      </defs>
      <rect width='840' height='320' rx='16' fill='url(#bg)'/>
      <rect x='12' y='12' width='816' height='296' rx='14' fill='url(#card)' stroke='${visual.primary}' stroke-width='2.2'/>
      <rect x='32' y='28' width='318' height='34' rx='12' fill='${visual.accent}' opacity='0.75'/>
      <text x='42' y='52' font-size='20' font-family='Verdana' font-weight='700' fill='${visual.secondary}'>${safeTitle}</text>
      ${subtitleText}
      <g clip-path='url(#content-clip)'>
        ${body}
      </g>
    </svg>`
  );
}

function counterCloudSvg(count, startX, startY, columns, spacing, radius, fill, stroke = "#1f2352") {
  const capped = Math.max(0, Math.floor(Number(count) || 0));
  const pieces = [];
  for (let i = 0; i < capped; i += 1) {
    const x = startX + (i % columns) * spacing;
    const y = startY + Math.floor(i / columns) * spacing;
    pieces.push(`<circle cx='${x}' cy='${y}' r='${radius}' fill='${fill}' stroke='${stroke}' stroke-width='2'/>`);
  }
  return pieces.join("");
}

function pictorialFractionBarSvg(x, y, width, height, numerator, denominator, fill = "#ffb44f") {
  const totalParts = Math.max(1, Math.floor(Number(denominator) || 1));
  const shaded = Math.max(0, Math.min(totalParts, Math.floor(Number(numerator) || 0)));
  const partWidth = width / totalParts;
  const parts = [];
  for (let i = 0; i < totalParts; i += 1) {
    const px = x + i * partWidth;
    parts.push(
      `<rect x='${px}' y='${y}' width='${partWidth}' height='${height}' fill='${i < shaded ? fill : "#1b2459"}' stroke='#d1dcff' stroke-width='1.2'/>`
    );
  }
  return parts.join("");
}

function drawNumberLineSvg(x, y, width, min, max, step = 1) {
  const line = [`<line x1='${x}' y1='${y}' x2='${x + width}' y2='${y}' stroke='#d9e5ff' stroke-width='3'/>`];
  for (let value = min; value <= max; value += step) {
    const ratio = (value - min) / (max - min || 1);
    const px = x + ratio * width;
    const bigTick = Math.abs(value % (step * 2)) < 1e-9;
    line.push(`<line x1='${px}' y1='${y - (bigTick ? 12 : 8)}' x2='${px}' y2='${y + 10}' stroke='#d9e5ff' stroke-width='2'/>`);
    if (bigTick) {
      line.push(`<text x='${px}' y='${y + 30}' text-anchor='middle' font-size='13' font-family='Verdana' fill='#d4dfff'>${value}</text>`);
    }
  }
  return line.join("");
}

function buildPictorialSvg(question) {
  const concept = question && question.concept ? question.concept : "generic";
  const bank = {
    count: (q) => {
      const count = Math.max(1, Math.floor(Number(q.count || q.answer) || 1));
      const shownCount = Math.min(12, count);
      const stars = [];
      for (let i = 0; i < shownCount; i += 1) {
        const cx = 78 + (i % 6) * 118;
        const cy = 126 + Math.floor(i / 6) * 90;
        stars.push(`<circle cx='${cx}' cy='${cy}' r='22' fill='#ff7c68' stroke='#ffe2c7' stroke-width='2'/><text x='${cx}' y='${cy + 8}' text-anchor='middle' font-size='26' font-family='Verdana' fill='#fff6e8'>*</text>`);
      }
      const extraLabel =
        count > shownCount
          ? `<text x='420' y='288' text-anchor='middle' font-size='17' font-family='Verdana' fill='#cfe1ff'>+${escapeSvgValue(
              count - shownCount
            )} more objects</text>`
          : "";
      return pictorialFrameSvg(q, "Count Model", "Count each object one time.", `${stars.join("")}${extraLabel}`);
    },
    pattern: (q) => {
      const sequence = canonicalPatternSequence(q);
      if (!sequence.length) sequence.push("circle", "square", "triangle", "circle");
      const count = sequence.length;
      const startX = 86;
      const endX = 666;
      const step = count > 1 ? (endX - startX) / (count - 1) : 0;
      const size = count >= 8 ? 23 : count >= 7 ? 26 : count >= 6 ? 30 : 34;
      const colors = ["#6b8dff", "#ff8a6f", "#58f1c0", "#ffc95a", "#b08bff"];
      const objects = sequence
        .map((shape, index) => shapeMarkup(shape, startX + index * step, 176, size, colors[index % colors.length], "#edf4ff"))
        .join("");
      return pictorialFrameSvg(
        q,
        "Pattern Model",
        "Find the shape that comes next.",
        `${objects}<circle cx='748' cy='176' r='36' fill='#221f56' stroke='#a2b9ff' stroke-width='2.4'/><text x='748' y='188' text-anchor='middle' font-size='46' font-family='Verdana' fill='#e8f1ff'>?</text>`
      );
    },
    addition: (q) => {
      const a = Math.max(0, Number(q.a) || 0);
      const b = Math.max(0, Number(q.b) || 0);
      const shownA = Math.min(a, 18);
      const shownB = Math.min(b, 18);
      const noteA = a > shownA ? `<text x='244' y='246' text-anchor='middle' font-size='14' font-family='Verdana' fill='#cfe1ff'>+${a - shownA} more</text>` : "";
      const noteB = b > shownB ? `<text x='594' y='246' text-anchor='middle' font-size='14' font-family='Verdana' fill='#cfe1ff'>+${b - shownB} more</text>` : "";
      return pictorialFrameSvg(
        q,
        "Addition Counters",
        "Join both groups, then count.",
        `<rect x='44' y='102' width='280' height='162' rx='14' fill='#101e4f' stroke='#70e8ff' stroke-width='2'/>
         <rect x='394' y='102' width='280' height='162' rx='14' fill='#101e4f' stroke='#ff98bc' stroke-width='2'/>
         <text x='184' y='128' text-anchor='middle' font-size='18' font-family='Verdana' fill='#9feeff'>Group A</text>
         <text x='534' y='128' text-anchor='middle' font-size='18' font-family='Verdana' fill='#ffc8dd'>Group B</text>
         ${counterCloudSvg(shownA, 90, 152, 6, 34, 10, "#54d8ff")}
         ${counterCloudSvg(shownB, 440, 152, 6, 34, 10, "#ff7ea3")}
         <text x='359' y='190' text-anchor='middle' font-size='60' font-family='Verdana' fill='#eaf2ff'>+</text>
         ${noteA}
         ${noteB}`
      );
    },
    subtraction: (q) => {
      const total = Math.max(0, Number(q.a) || 0);
      const remove = Math.max(0, Number(q.b) || 0);
      const shown = Math.min(total, 36);
      const removedShown = Math.min(remove, shown);
      const hiddenTotal = Math.max(0, total - shown);
      const hiddenRemoved = Math.max(0, remove - removedShown);
      const removedMarks = [];
      for (let i = 0; i < removedShown; i += 1) {
        const x = 88 + (i % 9) * 38;
        const y = 142 + Math.floor(i / 9) * 38;
        removedMarks.push(`<line x1='${x - 11}' y1='${y - 11}' x2='${x + 11}' y2='${y + 11}' stroke='#ff9ea8' stroke-width='3'/>`);
        removedMarks.push(`<line x1='${x + 11}' y1='${y - 11}' x2='${x - 11}' y2='${y + 11}' stroke='#ff9ea8' stroke-width='3'/>`);
      }
      const overflowStartNote =
        hiddenTotal > 0
          ? `<text x='226' y='264' text-anchor='middle' font-size='13' font-family='Verdana' fill='#cfe1ff'>+${escapeSvgValue(
              hiddenTotal
            )} more starting counters</text>`
          : "";
      const overflowRemoveNote =
        hiddenRemoved > 0
          ? `<text x='673' y='244' text-anchor='middle' font-size='13' font-family='Verdana' fill='#ffd2dc'>+${escapeSvgValue(
              hiddenRemoved
            )} more removed</text>`
          : "";
      return pictorialFrameSvg(
        q,
        "Subtraction Model",
        "Cross out what is taken away.",
        `<rect x='44' y='98' width='364' height='170' rx='14' fill='#111f52' stroke='#89d6ff' stroke-width='2'/>
         ${counterCloudSvg(shown, 88, 142, 9, 38, 12, "#53cbff")}
         ${removedMarks.join("")}
         <text x='226' y='124' text-anchor='middle' font-size='18' font-family='Verdana' fill='#cce7ff'>Start with ${escapeSvgValue(total)}</text>
         ${overflowStartNote}
         <text x='492' y='178' text-anchor='middle' font-size='58' font-family='Verdana' fill='#e9f2ff'>=</text>
         <rect x='560' y='126' width='226' height='114' rx='12' fill='#1a245c' stroke='#9de9c4' stroke-width='2'/>
         <text x='673' y='170' text-anchor='middle' font-size='21' font-family='Verdana' fill='#c7f8dd'>Left over</text>
         ${overflowRemoveNote}
         <text x='673' y='210' text-anchor='middle' font-size='44' font-family='Verdana' fill='#7dffcf'>?</text>`
      );
    },
    place_value: (q) => {
      const hundreds = Math.max(0, Math.min(9, Number(q.hundreds) || 0));
      const tens = Math.max(0, Math.min(9, Number(q.tens) || 0));
      const ones = Math.max(0, Math.min(9, Number(q.ones) || 0));
      const flats = [];
      for (let i = 0; i < hundreds; i += 1) {
        const x = 58 + i * 54;
        flats.push(`<rect x='${x}' y='118' width='44' height='44' rx='7' fill='#7f8bff' stroke='#dbe3ff' stroke-width='2'/>`);
      }
      const rods = [];
      for (let i = 0; i < tens; i += 1) {
        rods.push(`<rect x='${402 + i * 22}' y='104' width='15' height='126' rx='5' fill='#58d9ff' stroke='#d4f4ff' stroke-width='1.5'/>`);
      }
      const cubes = [];
      for (let i = 0; i < ones; i += 1) {
        cubes.push(`<rect x='${626 + (i % 3) * 36}' y='${120 + Math.floor(i / 3) * 36}' width='26' height='26' rx='6' fill='#ff87b7' stroke='#ffe0ef' stroke-width='1.5'/>`);
      }
      return pictorialFrameSvg(
        q,
        "Place Value Blocks",
        "Hundreds, tens, and ones.",
        `<text x='72' y='94' font-size='16' font-family='Verdana' fill='#d8e4ff'>Hundreds</text>
         <text x='404' y='94' font-size='16' font-family='Verdana' fill='#d8e4ff'>Tens</text>
         <text x='626' y='94' font-size='16' font-family='Verdana' fill='#d8e4ff'>Ones</text>
         ${flats.join("")}
         ${rods.join("")}
         ${cubes.join("")}
         <text x='406' y='274' font-size='24' font-family='Verdana' fill='#f2f6ff'>${escapeSvgValue(q.hundreds || 0)} hundreds, ${escapeSvgValue(
          q.tens || 0
        )} tens, ${escapeSvgValue(q.ones || 0)} ones</text>`
      );
    },
    multiplication: (q) => {
      const groups = Math.max(1, Math.floor(Number(q.groups) || 1));
      const each = Math.max(1, Math.floor(Number(q.each) || 1));
      const shownGroups = Math.min(groups, 12);
      const shownEach = Math.min(each, 12);
      const boxes = [];
      for (let i = 0; i < shownGroups; i += 1) {
        const x = 40 + (i % 6) * 128;
        const y = 110 + Math.floor(i / 6) * 102;
        boxes.push(`<rect x='${x}' y='${y}' width='112' height='86' rx='12' fill='#13245d' stroke='#85dbff' stroke-width='2'/>`);
        for (let j = 0; j < shownEach; j += 1) {
          const cx = x + 24 + (j % 4) * 22;
          const cy = y + 28 + Math.floor(j / 4) * 22;
          boxes.push(`<circle cx='${cx}' cy='${cy}' r='7.5' fill='#60f1c0'/>`);
        }
        if (each > shownEach) {
          boxes.push(
            `<text x='${x + 56}' y='${y + 78}' text-anchor='middle' font-size='12' font-family='Verdana' fill='#d6e6ff'>+${escapeSvgValue(
              each - shownEach
            )} more</text>`
          );
        }
      }
      const overflowGroupNote =
        groups > shownGroups
          ? `<text x='420' y='272' text-anchor='middle' font-size='15' font-family='Verdana' fill='#d5e3ff'>+${escapeSvgValue(
              groups - shownGroups
            )} more groups not shown</text>`
          : "";
      return pictorialFrameSvg(
        q,
        "Equal Groups Model",
        "Multiply groups by each group size.",
        `${boxes.join("")}${overflowGroupNote}<text x='420' y='286' text-anchor='middle' font-size='18' font-family='Verdana' fill='#d8e4ff'>${escapeSvgValue(
          groups
        )} groups of ${escapeSvgValue(each)}</text>`
      );
    },
    division: (q) => {
      const groups = Math.max(2, Math.floor(Number(q.divisor) || 2));
      const each = Math.max(1, Math.floor(Number(q.quotient) || 1));
      const shownGroups = Math.min(groups, 10);
      const shownEach = Math.min(each, 12);
      const bowls = [];
      for (let i = 0; i < shownGroups; i += 1) {
        const x = 44 + (i % 5) * 154;
        const y = 112 + Math.floor(i / 5) * 108;
        bowls.push(`<rect x='${x}' y='${y}' width='132' height='90' rx='40' fill='#17255f' stroke='#a9b9ff' stroke-width='2'/>`);
        for (let j = 0; j < shownEach; j += 1) {
          const cx = x + 26 + (j % 4) * 26;
          const cy = y + 28 + Math.floor(j / 4) * 24;
          bowls.push(`<circle cx='${cx}' cy='${cy}' r='8' fill='#ffcf69'/>`);
        }
        if (each > shownEach) {
          bowls.push(
            `<text x='${x + 66}' y='${y + 84}' text-anchor='middle' font-size='12' font-family='Verdana' fill='#d6e6ff'>+${escapeSvgValue(
              each - shownEach
            )} more</text>`
          );
        }
      }
      const overflowGroupNote =
        groups > shownGroups
          ? `<text x='420' y='286' text-anchor='middle' font-size='15' font-family='Verdana' fill='#d5e3ff'>+${escapeSvgValue(
              groups - shownGroups
            )} more groups not shown</text>`
          : "";
      return pictorialFrameSvg(
        q,
        "Equal Sharing Model",
        "Share counters equally into groups.",
        `${bowls.join("")}${overflowGroupNote}`
      );
    },
    fractions: (q) => {
      const mode = String(q.fractionMode || "model");
      if (mode === "common_denom_op") {
        const n1 = Math.max(0, Number(q.n1) || 0);
        const d1 = Math.max(1, Number(q.d1) || 1);
        const n2 = Math.max(0, Number(q.n2) || 0);
        const op = String(q.op || "+");
        return pictorialFrameSvg(
          q,
          "Fraction Operation",
          "Add or subtract fractions with the same denominator.",
          `<rect x='86' y='110' width='668' height='86' rx='12' fill='#0f1842' stroke='#aebeff' stroke-width='2'/>
           ${pictorialFractionBarSvg(110, 136, 200, 34, n1, d1, "#ffbf58")}
           ${pictorialFractionBarSvg(350, 136, 200, 34, n2, d1, "#73dcff")}
           <text x='420' y='246' text-anchor='middle' font-size='34' font-family='Verdana' fill='#f3f7ff'>${escapeSvgValue(n1)}/${escapeSvgValue(d1)} ${escapeSvgValue(op)} ${escapeSvgValue(n2)}/${escapeSvgValue(d1)} = ?</text>`
        );
      }

      if (mode === "multiply_whole") {
        const whole = Math.max(1, Number(q.whole) || 1);
        const n = Math.max(0, Number(q.n1) || 0);
        const d = Math.max(1, Number(q.d1) || 1);
        return pictorialFrameSvg(
          q,
          "Fraction x Whole Number",
          "Repeat the same fraction group.",
          `<rect x='76' y='112' width='688' height='84' rx='12' fill='#0f1842' stroke='#aebeff' stroke-width='2'/>
           ${pictorialFractionBarSvg(96, 136, 240, 36, n, d, "#ffbf58")}
           <text x='420' y='252' text-anchor='middle' font-size='34' font-family='Verdana' fill='#f3f7ff'>${escapeSvgValue(whole)} x ${escapeSvgValue(n)}/${escapeSvgValue(d)} = ?</text>`
        );
      }

      if (mode === "fraction_operation") {
        const n1 = Math.max(0, Number(q.n1) || 0);
        const d1 = Math.max(1, Number(q.d1) || 1);
        const n2 = Math.max(0, Number(q.n2) || 0);
        const d2 = Math.max(1, Number(q.d2) || 1);
        const op = String(q.op || "x");
        return pictorialFrameSvg(
          q,
          "Fraction Multiplication/Division",
          "Use multiply or reciprocal strategy.",
          `<rect x='86' y='110' width='668' height='86' rx='12' fill='#0f1842' stroke='#aebeff' stroke-width='2'/>
           ${pictorialFractionBarSvg(104, 136, 190, 34, n1, d1, "#ffbf58")}
           ${pictorialFractionBarSvg(340, 136, 190, 34, n2, d2, "#73dcff")}
           <text x='420' y='246' text-anchor='middle' font-size='34' font-family='Verdana' fill='#f3f7ff'>${escapeSvgValue(n1)}/${escapeSvgValue(d1)} ${escapeSvgValue(op)} ${escapeSvgValue(n2)}/${escapeSvgValue(d2)} = ?</text>`
        );
      }

      const n = Math.max(0, Number(q.numerator) || 0);
      const d = Math.max(1, Number(q.denominator) || 1);
      return pictorialFrameSvg(
        q,
        "Fraction Bar Model",
        "Shaded parts over total equal parts.",
        `<rect x='72' y='136' width='696' height='68' rx='10' fill='#0f1842' stroke='#aebeff' stroke-width='2'/>
         ${pictorialFractionBarSvg(72, 136, 696, 68, n, d, "#ffbf58")}
         <text x='420' y='256' text-anchor='middle' font-size='34' font-family='Verdana' fill='#f3f7ff'>${escapeSvgValue(n)}/${escapeSvgValue(d)}</text>`
      );
    },
    decimal_add: (q) => {
      const a = Number(q.decA) || 0;
      const b = Number(q.decB) || 0;
      const sum = Number(a + b);
      const max = Math.max(1, Math.ceil(sum * 10) / 10 + 0.2);
      const px = (value) => 84 + (value / max) * 650;
      return pictorialFrameSvg(
        q,
        "Decimal Number Line",
        "Jump right by the second decimal.",
        `<line x1='84' y1='196' x2='734' y2='196' stroke='#d9e5ff' stroke-width='3'/>
         <line x1='${px(0)}' y1='183' x2='${px(0)}' y2='208' stroke='#d9e5ff' stroke-width='2'/>
         <line x1='${px(max)}' y1='183' x2='${px(max)}' y2='208' stroke='#d9e5ff' stroke-width='2'/>
         <text x='${px(0)}' y='228' text-anchor='middle' font-size='14' font-family='Verdana' fill='#cfdcff'>0</text>
         <text x='${px(max)}' y='228' text-anchor='middle' font-size='14' font-family='Verdana' fill='#cfdcff'>${escapeSvgValue(formatNumber(max))}</text>
         <circle cx='${px(a)}' cy='196' r='8' fill='#55d8ff'/>
         <circle cx='${px(sum)}' cy='196' r='8' fill='#ff8ea8'/>
         <path d='M ${px(a)} 176 Q ${(px(a) + px(sum)) / 2} 128 ${px(sum)} 176' fill='none' stroke='#ffbe58' stroke-width='3'/>
         <polygon points='${px(sum) - 8},172 ${px(sum)},180 ${px(sum) + 8},172' fill='#ffbe58'/>
         <text x='${px(a)}' y='165' text-anchor='middle' font-size='14' font-family='Verdana' fill='#9beeff'>${escapeSvgValue(formatNumber(a))}</text>
         <text x='${px(sum)}' y='165' text-anchor='middle' font-size='14' font-family='Verdana' fill='#ffc7d8'>?</text>`
      );
    },
    integers: (q) => {
      const start = Number(q.a) || 0;
      const move = Number(q.b) || 0;
      const end = start + move;
      const minPoint = Math.min(start, end);
      const maxPoint = Math.max(start, end);
      const padding = Math.max(4, Math.ceil((maxPoint - minPoint) * 0.3));
      let min = minPoint - padding;
      let max = maxPoint + padding;
      if (min === max) {
        min -= 4;
        max += 4;
      }
      const roughStep = Math.max(1, Math.ceil((max - min) / 10));
      const step = roughStep <= 2 ? 2 : roughStep <= 4 ? 4 : 5;
      min = Math.floor(min / step) * step;
      max = Math.ceil(max / step) * step;
      const map = (value) => 86 + ((value - min) / (max - min)) * 650;
      return pictorialFrameSvg(
        q,
        "Integer Number Line",
        "Move left for negative, right for positive.",
        `${drawNumberLineSvg(86, 194, 650, min, max, step)}
         <circle cx='${map(start)}' cy='194' r='7.5' fill='#63d6ff'/>
         <circle cx='${map(end)}' cy='194' r='7.5' fill='#ff89a8'/>
         <line x1='${map(start)}' y1='160' x2='${map(end)}' y2='160' stroke='#ffd167' stroke-width='3'/>
         <polygon points='${map(end)},154 ${map(end) + (move >= 0 ? -10 : 10)},150 ${map(end) + (move >= 0 ? -10 : 10)},158' fill='#ffd167'/>`
      );
    },
    order_ops: (q) => {
      return pictorialFrameSvg(
        q,
        "BEDMAS Visual",
        "Multiply first, then add.",
        `<rect x='82' y='126' width='162' height='72' rx='12' fill='#1b2864' stroke='#b8c6ff' stroke-width='2'/>
         <text x='163' y='171' text-anchor='middle' font-size='34' font-family='Verdana' fill='#f0f4ff'>${escapeSvgValue(q.a)}</text>
         <text x='272' y='171' text-anchor='middle' font-size='44' font-family='Verdana' fill='#f0f4ff'>+</text>
         <rect x='318' y='126' width='216' height='72' rx='12' fill='#23326f' stroke='#ffe58d' stroke-width='3'/>
         <text x='426' y='171' text-anchor='middle' font-size='34' font-family='Verdana' fill='#fff5d6'>${escapeSvgValue(q.b)} x ${escapeSvgValue(q.c)}</text>
         <text x='596' y='172' text-anchor='middle' font-size='44' font-family='Verdana' fill='#f0f4ff'>=</text>
         <rect x='644' y='126' width='112' height='72' rx='12' fill='#132054' stroke='#8ee6c0' stroke-width='2'/>
         <text x='700' y='171' text-anchor='middle' font-size='32' font-family='Verdana' fill='#89f4c7'>?</text>`
      );
    },
    equation_one_step: (q) => {
      const unknown = unknownTokenForQuestion(q);
      const expression = unknown === "?" ? `${escapeSvgValue(q.c)} + ?` : `x + ${escapeSvgValue(q.c)}`;
      return pictorialFrameSvg(
        q,
        "Balance Equation",
        "Keep both sides balanced.",
        `<line x1='420' y1='122' x2='420' y2='226' stroke='#dce6ff' stroke-width='4'/>
         <rect x='268' y='214' width='304' height='14' rx='6' fill='#dce6ff'/>
         <rect x='132' y='150' width='180' height='42' rx='10' fill='#173068' stroke='#7ee0ff' stroke-width='2'/>
         <text x='222' y='178' text-anchor='middle' font-size='22' font-family='Verdana' fill='#9befff'>${expression}</text>
         <rect x='528' y='150' width='180' height='42' rx='10' fill='#251f67' stroke='#ffb7d0' stroke-width='2'/>
         <text x='618' y='178' text-anchor='middle' font-size='22' font-family='Verdana' fill='#ffd6e8'>${escapeSvgValue(q.rhs)}</text>`
      );
    },
    expression_substitute: (q) => {
      return pictorialFrameSvg(
        q,
        "Substitution Table",
        "Plug in x, then compute.",
        `<rect x='128' y='118' width='584' height='124' rx='12' fill='#101f53' stroke='#87dfff' stroke-width='2'/>
         <line x1='286' y1='118' x2='286' y2='242' stroke='#87dfff' stroke-width='2'/>
         <line x1='492' y1='118' x2='492' y2='242' stroke='#87dfff' stroke-width='2'/>
         <text x='207' y='150' text-anchor='middle' font-size='20' font-family='Verdana' fill='#d8e5ff'>x value</text>
         <text x='389' y='150' text-anchor='middle' font-size='20' font-family='Verdana' fill='#d8e5ff'>Expression</text>
         <text x='602' y='150' text-anchor='middle' font-size='20' font-family='Verdana' fill='#d8e5ff'>Result</text>
         <text x='207' y='206' text-anchor='middle' font-size='34' font-family='Verdana' fill='#95f0ff'>${escapeSvgValue(q.x)}</text>
         <text x='389' y='206' text-anchor='middle' font-size='30' font-family='Verdana' fill='#ffd69f'>${escapeSvgValue(q.m)}x + ${escapeSvgValue(q.b)}</text>
         <text x='602' y='206' text-anchor='middle' font-size='34' font-family='Verdana' fill='#9cf4c7'>?</text>`
      );
    },
    linear_equation: (q) => {
      const totalTiles = Math.max(1, Math.floor(Number(q.m) || 1));
      const tileCount = Math.min(5, totalTiles);
      const tiles = [];
      for (let i = 0; i < tileCount; i += 1) {
        tiles.push(`<rect x='${84 + i * 64}' y='146' width='52' height='52' rx='9' fill='#62e1ff' stroke='#dff7ff' stroke-width='2'/><text x='${110 + i * 64}' y='177' text-anchor='middle' font-size='24' font-family='Verdana' fill='#12394f'>x</text>`);
      }
      const overflowTileNote =
        totalTiles > tileCount
          ? `<text x='244' y='138' text-anchor='middle' font-size='14' font-family='Verdana' fill='#d7e6ff'>+${escapeSvgValue(
              totalTiles - tileCount
            )} more x-tiles</text>`
          : "";
      return pictorialFrameSvg(
        q,
        "Algebra Tiles",
        "Match both sides, then isolate x.",
        `${tiles.join("")}
         ${overflowTileNote}
         <text x='244' y='222' text-anchor='middle' font-size='16' font-family='Verdana' fill='#d8e5ff'>${escapeSvgValue(totalTiles)}x + ${escapeSvgValue(
           q.b
         )}</text>
         <text x='${88 + tileCount * 64}' y='178' font-size='34' font-family='Verdana' fill='#f0f4ff'>+ ${escapeSvgValue(q.b)}</text>
         <text x='470' y='178' font-size='46' font-family='Verdana' fill='#f0f4ff'>=</text>
         <rect x='524' y='134' width='204' height='78' rx='12' fill='#291f67' stroke='#ffb6ce' stroke-width='2'/>
         <text x='626' y='182' text-anchor='middle' font-size='34' font-family='Verdana' fill='#ffd9e7'>${escapeSvgValue(q.rhs)}</text>`
      );
    },
    linear_relation_table: (q) => {
      const xValues = Array.isArray(q.xValues) ? q.xValues : [0, 1, 2];
      const yValues = Array.isArray(q.yValues) ? q.yValues : [0, 0, 0];
      const rows = xValues
        .map((x, idx) => {
          const y = yValues[idx];
          const yPos = 150 + idx * 36;
          return `<text x='238' y='${yPos}' text-anchor='middle' font-size='22' font-family='Verdana' fill='#9fefff'>${escapeSvgValue(
            x
          )}</text>
            <text x='432' y='${yPos}' text-anchor='middle' font-size='22' font-family='Verdana' fill='#ffd3a8'>${escapeSvgValue(y)}</text>`;
        })
        .join("");
      const modeLabel = String(q.relationMode || "table_value") === "rate" ? "Find the rate of change." : `Find y when x = ${escapeSvgValue(q.targetX)}.`;
      return pictorialFrameSvg(
        q,
        "Table of Values",
        "Use the constant rate pattern in the table.",
        `<rect x='132' y='106' width='576' height='168' rx='12' fill='#111f53' stroke='#89dcff' stroke-width='2'/>
         <line x1='324' y1='106' x2='324' y2='274' stroke='#89dcff' stroke-width='2'/>
         <line x1='516' y1='106' x2='516' y2='274' stroke='#89dcff' stroke-width='2'/>
         <text x='228' y='132' text-anchor='middle' font-size='21' font-family='Verdana' fill='#d8e5ff'>x</text>
         <text x='420' y='132' text-anchor='middle' font-size='21' font-family='Verdana' fill='#d8e5ff'>y</text>
         <text x='612' y='132' text-anchor='middle' font-size='21' font-family='Verdana' fill='#d8e5ff'>Rule</text>
         ${rows}
         <text x='612' y='176' text-anchor='middle' font-size='20' font-family='Verdana' fill='#9cf4c7'>y = ${escapeSvgValue(q.m)}x + ${escapeSvgValue(
          q.b
        )}</text>
         <text x='612' y='216' text-anchor='middle' font-size='17' font-family='Verdana' fill='#d8e5ff'>${modeLabel}</text>`
      );
    },
    percent: (q) => {
      const pct = Math.max(0, Math.min(100, Number(q.pct) || 0));
      const shaded = Math.round(pct);
      const cells = [];
      for (let row = 0; row < 10; row += 1) {
        for (let col = 0; col < 10; col += 1) {
          const index = row * 10 + col;
          cells.push(
            `<rect x='${130 + col * 20}' y='${92 + row * 20}' width='17' height='17' rx='3' fill='${index < shaded ? "#ffb85b" : "#1a2457"}' stroke='#b7c7ff' stroke-width='1'/>`
          );
        }
      }
      return pictorialFrameSvg(
        q,
        "Percent Grid",
        "Shade out of 100 squares.",
        `${cells.join("")}<text x='460' y='170' font-size='44' font-family='Verdana' fill='#fff1d8'>${escapeSvgValue(pct)}%</text><text x='460' y='206' font-size='20' font-family='Verdana' fill='#d8e4ff'>of ${escapeSvgValue(q.base)}</text>`
      );
    },
    ratio_rate: (q) => {
      const distance = Number(q.distance) || 0;
      const time = Number(q.time) || 1;
      return pictorialFrameSvg(
        q,
        "Rate Model",
        "Find distance per 1 hour.",
        `<rect x='86' y='120' width='250' height='58' rx='12' fill='#1a285e' stroke='#8be5ff' stroke-width='2'/>
         <text x='211' y='157' text-anchor='middle' font-size='27' font-family='Verdana' fill='#a6f3ff'>${escapeSvgValue(distance)} km</text>
         <rect x='86' y='198' width='250' height='58' rx='12' fill='#271f63' stroke='#ffc786' stroke-width='2'/>
         <text x='211' y='235' text-anchor='middle' font-size='27' font-family='Verdana' fill='#ffd9a9'>${escapeSvgValue(time)} h</text>
         <text x='394' y='193' font-size='58' font-family='Verdana' fill='#ebf1ff'>=</text>
         <rect x='470' y='146' width='260' height='90' rx='14' fill='#11214f' stroke='#8ef0bf' stroke-width='2.2'/>
         <text x='600' y='179' text-anchor='middle' font-size='22' font-family='Verdana' fill='#dbf7ea'>Unit rate</text>
         <text x='600' y='213' text-anchor='middle' font-size='36' font-family='Verdana' fill='#8df2c2'>? km/h</text>`
      );
    },
    perimeter: (q) => {
      return pictorialFrameSvg(
        q,
        "Perimeter Path",
        "Add all side lengths.",
        `<rect x='200' y='90' width='440' height='170' rx='12' fill='#152660' stroke='#90dcff' stroke-width='2.2'/>
         <rect x='217' y='107' width='406' height='136' rx='8' fill='none' stroke='#ffe07f' stroke-width='5' stroke-dasharray='8 7'/>
         <text x='420' y='82' text-anchor='middle' font-size='22' font-family='Verdana' fill='#d7e3ff'>${escapeSvgValue(q.length)} units</text>
         <text x='420' y='284' text-anchor='middle' font-size='22' font-family='Verdana' fill='#d7e3ff'>${escapeSvgValue(q.length)} units</text>
         <text x='176' y='181' text-anchor='middle' font-size='22' font-family='Verdana' fill='#d7e3ff'>${escapeSvgValue(q.width)}</text>
         <text x='662' y='181' text-anchor='middle' font-size='22' font-family='Verdana' fill='#d7e3ff'>${escapeSvgValue(q.width)}</text>`
      );
    },
    area: (q) => {
      const length = Math.max(1, Number(q.length) || 1);
      const width = Math.max(1, Number(q.width) || 1);
      const maxDrawW = 460;
      const maxDrawH = 160;
      const scale = Math.min(maxDrawW / length, maxDrawH / width);
      const rectW = Math.max(150, Math.round(length * scale));
      const rectH = Math.max(72, Math.round(width * scale));
      const x = Math.round(420 - rectW / 2);
      const y = Math.round(176 - rectH / 2);
      const gridCols = Math.min(12, Math.max(1, Math.round(length)));
      const gridRows = Math.min(8, Math.max(1, Math.round(width)));
      const gridLines = [];
      for (let col = 1; col < gridCols; col += 1) {
        const gx = x + (col / gridCols) * rectW;
        gridLines.push(`<line x1='${gx}' y1='${y}' x2='${gx}' y2='${y + rectH}' stroke='#d6ecff' stroke-width='0.8' opacity='0.55'/>`);
      }
      for (let row = 1; row < gridRows; row += 1) {
        const gy = y + (row / gridRows) * rectH;
        gridLines.push(`<line x1='${x}' y1='${gy}' x2='${x + rectW}' y2='${gy}' stroke='#d6ecff' stroke-width='0.8' opacity='0.55'/>`);
      }
      return pictorialFrameSvg(
        q,
        "Area Array",
        "Use length multiplied by width.",
        `<rect x='${x}' y='${y}' width='${rectW}' height='${rectH}' rx='10' fill='#60c9ff' opacity='0.78' stroke='#e8f4ff' stroke-width='2'/>
         ${gridLines.join("")}
         <text x='420' y='${y - 14}' text-anchor='middle' font-size='21' font-family='Verdana' fill='#d8e4ff'>length = ${escapeSvgValue(length)} units</text>
         <text x='${x - 12}' y='${y + rectH / 2}' text-anchor='end' font-size='21' font-family='Verdana' fill='#d8e4ff'>width = ${escapeSvgValue(
           width
         )} units</text>
         <text x='420' y='286' text-anchor='middle' font-size='19' font-family='Verdana' fill='#d8e4ff'>Area = length x width</text>`
      );
    },
    surface_area: (q) => {
      return pictorialFrameSvg(
        q,
        "Prism Net",
        "Surface area is the sum of all face areas.",
        `<rect x='308' y='78' width='104' height='66' rx='8' fill='#66d4ff' opacity='0.82' stroke='#e4f5ff' stroke-width='2'/>
         <rect x='204' y='144' width='104' height='92' rx='8' fill='#ffbf74' opacity='0.85' stroke='#fff0d7' stroke-width='2'/>
         <rect x='308' y='144' width='104' height='92' rx='8' fill='#77e8c0' opacity='0.82' stroke='#e6fff6' stroke-width='2'/>
         <rect x='412' y='144' width='104' height='92' rx='8' fill='#ff95ba' opacity='0.84' stroke='#ffe6f1' stroke-width='2'/>
         <rect x='516' y='144' width='104' height='92' rx='8' fill='#77e8c0' opacity='0.82' stroke='#e6fff6' stroke-width='2'/>
         <rect x='308' y='236' width='104' height='66' rx='8' fill='#66d4ff' opacity='0.82' stroke='#e4f5ff' stroke-width='2'/>
         <text x='420' y='62' text-anchor='middle' font-size='20' font-family='Verdana' fill='#d8e4ff'>l=${escapeSvgValue(q.l)}, w=${escapeSvgValue(
          q.w
        )}, h=${escapeSvgValue(q.h)}</text>
         <text x='420' y='286' text-anchor='middle' font-size='18' font-family='Verdana' fill='#d8e4ff'>SA = 2(lw + lh + wh)</text>`
      );
    },
    angles: (q) => {
      const known = Math.max(1, Math.min(179, Number(q.known) || 90));
      return pictorialFrameSvg(
        q,
        "Straight Angle Split",
        "Angles on a straight line total 180.",
        `<line x1='120' y1='208' x2='708' y2='208' stroke='#d9e6ff' stroke-width='4'/>
         <line x1='414' y1='208' x2='414' y2='104' stroke='#7fe4ff' stroke-width='4'/>
         <path d='M414 208 L532 208 A118 118 0 0 0 414 90 Z' fill='#ffb566' opacity='0.85'/>
         <path d='M414 208 L296 208 A118 118 0 0 1 414 90 Z' fill='#80ddff' opacity='0.85'/>
         <text x='540' y='178' font-size='24' font-family='Verdana' fill='#2f244d'>${escapeSvgValue(known)} degrees</text>
         <text x='254' y='178' font-size='24' font-family='Verdana' fill='#1a3056'>x = ?</text>`
      );
    },
    volume: (q) => {
      return pictorialFrameSvg(
        q,
        "Prism Model",
        "Volume = length x width x height.",
        `<polygon points='220,210 400,210 522,146 342,146' fill='#56c8ff' opacity='0.78' stroke='#def2ff' stroke-width='2'/>
         <polygon points='220,210 220,96 342,34 342,146' fill='#2f86c2' opacity='0.92' stroke='#def2ff' stroke-width='2'/>
         <polygon points='342,146 522,146 522,32 342,34' fill='#7de0ff' opacity='0.72' stroke='#def2ff' stroke-width='2'/>
         <text x='276' y='226' font-size='18' font-family='Verdana' fill='#d7e3ff'>l=${escapeSvgValue(q.l)}</text>
         <text x='424' y='226' font-size='18' font-family='Verdana' fill='#d7e3ff'>w=${escapeSvgValue(q.w)}</text>
         <text x='536' y='92' font-size='18' font-family='Verdana' fill='#d7e3ff'>h=${escapeSvgValue(q.h)}</text>`
      );
    },
    shape_name: (q) => {
      const shape = normalize(q.answer || "circle");
      return pictorialFrameSvg(
        q,
        "Shape Model",
        "Look at sides and corners.",
        `${shapeMarkup(shape, 248, 170, 86, "#7d8cff", "#e3ebff")}
         <rect x='394' y='114' width='386' height='112' rx='14' fill='#132358' stroke='#9ac6ff' stroke-width='2'/>
         <text x='414' y='154' font-size='22' font-family='Verdana' fill='#dce7ff'>What shape is this?</text>
         <text x='414' y='192' font-size='18' font-family='Verdana' fill='#bdd0ff'>Tap a choice box to answer.</text>`
      );
    },
    transform_2d: (q) => {
      const answer = normalize(q.answer || "translation");
      const leftShape = "<polygon points='210,214 278,192 248,138' fill='#7da6ff' stroke='#d9e6ff' stroke-width='3'/>";
      let rightShape = "<polygon points='536,214 604,192 574,138' fill='#ff9cc6' stroke='#ffe8f2' stroke-width='3'/>";
      let marker = "<line x1='300' y1='182' x2='520' y2='182' stroke='#ffd67f' stroke-width='3'/><polygon points='520,182 504,174 504,190' fill='#ffd67f'/>";
      if (answer === "reflection" || answer === "flip") {
        rightShape = "<polygon points='604,214 536,192 566,138' fill='#ff9cc6' stroke='#ffe8f2' stroke-width='3'/>";
        marker = "<line x1='420' y1='104' x2='420' y2='258' stroke='#a8b9ff' stroke-width='3' stroke-dasharray='8 6'/>";
      } else if (answer === "rotation" || answer === "turn") {
        rightShape = "<polygon points='566,128 612,198 542,184' fill='#ff9cc6' stroke='#ffe8f2' stroke-width='3'/>";
        marker =
          "<path d='M430 150 C500 114,556 120,596 150' fill='none' stroke='#ffd67f' stroke-width='3'/><polygon points='596,150 582,146 586,161' fill='#ffd67f'/>";
      }
      return pictorialFrameSvg(
        q,
        "Transformation Model",
        "Identify how the shape moves.",
        `${leftShape}${rightShape}${marker}<text x='246' y='252' text-anchor='middle' font-size='16' font-family='Verdana' fill='#d8e4ff'>Original</text><text x='572' y='252' text-anchor='middle' font-size='16' font-family='Verdana' fill='#d8e4ff'>Image</text>`
      );
    },
    compare_measure: (q) => {
      const a = Math.max(1, Number(q.a) || 1);
      const b = Math.max(1, Number(q.b) || 1);
      const scale = 180 / Math.max(a, b, 1);
      return pictorialFrameSvg(
        q,
        "Compare Lengths",
        "Pick A, B, or Same.",
        `<rect x='132' y='114' width='130' height='170' rx='12' fill='#132359' stroke='#8fe3ff' stroke-width='2'/>
         <rect x='412' y='114' width='130' height='170' rx='12' fill='#1f1f63' stroke='#ffb8d0' stroke-width='2'/>
         <rect x='178' y='${266 - a * scale}' width='38' height='${a * scale}' rx='8' fill='#60d4ff'/>
         <rect x='458' y='${266 - b * scale}' width='38' height='${b * scale}' rx='8' fill='#ff88b0'/>
         <text x='197' y='98' text-anchor='middle' font-size='24' font-family='Verdana' fill='#d8e5ff'>A</text>
         <text x='477' y='98' text-anchor='middle' font-size='24' font-family='Verdana' fill='#d8e5ff'>B</text>`
      );
    },
    elapsed_time: (q) => {
      const startLabel = `${escapeSvgValue(q.startHour)}:${escapeSvgValue(padTwoDigits(q.startMinute))}`;
      const endLabel = `${escapeSvgValue(q.endHour)}:${escapeSvgValue(padTwoDigits(q.endMinute))}`;
      return pictorialFrameSvg(
        q,
        "Elapsed Time Timeline",
        "Count the minutes from start to end.",
        `<line x1='126' y1='190' x2='704' y2='190' stroke='#d7e4ff' stroke-width='4'/>
         <circle cx='126' cy='190' r='9' fill='#67d8ff'/>
         <circle cx='704' cy='190' r='9' fill='#ff9cc6'/>
         <text x='126' y='156' text-anchor='middle' font-size='24' font-family='Verdana' fill='#9eefff'>${startLabel}</text>
         <text x='704' y='156' text-anchor='middle' font-size='24' font-family='Verdana' fill='#ffd7e6'>${endLabel}</text>
         <path d='M 154 166 Q 420 92 676 166' fill='none' stroke='#ffd67f' stroke-width='4'/>
         <polygon points='676,166 660,160 664,176' fill='#ffd67f'/>
         <text x='420' y='248' text-anchor='middle' font-size='24' font-family='Verdana' fill='#d8e4ff'>Elapsed minutes = ?</text>`
      );
    },
    data_tally: (q) => {
      const values = [
        { key: "Apples", value: Number(q.apples) || 0, color: "#ff6f86" },
        { key: "Bananas", value: Number(q.bananas) || 0, color: "#ffd764" },
        { key: "Grapes", value: Number(q.grapes) || 0, color: "#9c87ff" }
      ];
      const mode = String(q.dataTallyMode || "most");
      const supportLine =
        mode === "difference"
          ? "Compare two bars and subtract the counts."
          : mode === "total_two"
            ? "Add the two selected bar heights."
            : "Find the category with the tallest bar.";
      const maxValue = Math.max(1, ...values.map((item) => item.value));
      const bars = values
        .map((item, index) => {
          const h = (item.value / maxValue) * 130;
          const x = 148 + index * 190;
          return `<rect x='${x}' y='${238 - h}' width='112' height='${h}' rx='10' fill='${item.color}'/><text x='${x + 56}' y='257' text-anchor='middle' font-size='18' font-family='Verdana' fill='#d8e4ff'>${item.key}</text><text x='${x + 56}' y='${230 - h}' text-anchor='middle' font-size='16' font-family='Verdana' fill='#d8e4ff'>${item.value}</text>`;
        })
        .join("");
      return pictorialFrameSvg(
        q,
        "Bar Graph Model",
        supportLine,
        `<line x1='114' y1='238' x2='724' y2='238' stroke='#d7e4ff' stroke-width='3'/>${bars}`
      );
    },
    data_mean: (q) => {
      const values = (q.values || []).map((value) => Number(value) || 0);
      const maxValue = Math.max(10, ...values);
      const mapX = (value) => 120 + (value / maxValue) * 580;
      const dots = values
        .map(
          (value, index) =>
            `<circle cx='${mapX(value)}' cy='${154 + index * 34}' r='11' fill='#7fddff' stroke='#e4f5ff' stroke-width='2'/><text x='${mapX(value)}' y='${160 + index * 34}' text-anchor='middle' font-size='12' font-family='Verdana' fill='#0e2b45'>${value}</text>`
        )
        .join("");
      return pictorialFrameSvg(
        q,
        "Line Plot Model",
        "Mean is total divided by number of data points.",
        `<line x1='120' y1='274' x2='700' y2='274' stroke='#d7e4ff' stroke-width='3'/>
         ${dots}`
      );
    },
    two_way_table: (q) => {
      const rowA = q.tableRows && q.tableRows[0] ? q.tableRows[0] : "Group A";
      const rowB = q.tableRows && q.tableRows[1] ? q.tableRows[1] : "Group B";
      const colA = q.tableCols && q.tableCols[0] ? q.tableCols[0] : "Choice 1";
      const colB = q.tableCols && q.tableCols[1] ? q.tableCols[1] : "Choice 2";
      return pictorialFrameSvg(
        q,
        "Two-Way Table",
        "Read row totals, column totals, or compare cells.",
        `<rect x='126' y='94' width='588' height='196' rx='12' fill='#101f53' stroke='#87dfff' stroke-width='2'/>
         <line x1='286' y1='94' x2='286' y2='290' stroke='#87dfff' stroke-width='2'/>
         <line x1='486' y1='94' x2='486' y2='290' stroke='#87dfff' stroke-width='2'/>
         <line x1='126' y1='154' x2='714' y2='154' stroke='#87dfff' stroke-width='2'/>
         <line x1='126' y1='222' x2='714' y2='222' stroke='#87dfff' stroke-width='2'/>
         <text x='206' y='132' text-anchor='middle' font-size='17' font-family='Verdana' fill='#d8e5ff'>Group</text>
         <text x='386' y='132' text-anchor='middle' font-size='17' font-family='Verdana' fill='#d8e5ff'>${escapeSvgValue(colA)}</text>
         <text x='600' y='132' text-anchor='middle' font-size='17' font-family='Verdana' fill='#d8e5ff'>${escapeSvgValue(colB)}</text>
         <text x='206' y='194' text-anchor='middle' font-size='18' font-family='Verdana' fill='#9fefff'>${escapeSvgValue(rowA)}</text>
         <text x='206' y='262' text-anchor='middle' font-size='18' font-family='Verdana' fill='#ffd2a5'>${escapeSvgValue(rowB)}</text>
         <text x='386' y='194' text-anchor='middle' font-size='22' font-family='Verdana' fill='#9fefff'>${escapeSvgValue(q.a1)}</text>
         <text x='600' y='194' text-anchor='middle' font-size='22' font-family='Verdana' fill='#9fefff'>${escapeSvgValue(q.a2)}</text>
         <text x='386' y='262' text-anchor='middle' font-size='22' font-family='Verdana' fill='#ffd2a5'>${escapeSvgValue(q.b1)}</text>
         <text x='600' y='262' text-anchor='middle' font-size='22' font-family='Verdana' fill='#ffd2a5'>${escapeSvgValue(q.b2)}</text>`
      );
    },
    probability_simple: (q) => {
      const red = Math.max(0, Number(q.favorable) || 0);
      const total = Math.max(red + 1, Number(q.total) || red + 1);
      const blue = Math.max(0, total - red);
      const shownRed = Math.min(red, 15);
      const shownBlue = Math.min(blue, 15);
      const redOverflow =
        red > shownRed
          ? `<text x='262' y='118' text-anchor='middle' font-size='13' font-family='Verdana' fill='#ffd7df'>+${escapeSvgValue(
              red - shownRed
            )} more red</text>`
          : "";
      const blueOverflow =
        blue > shownBlue
          ? `<text x='262' y='286' text-anchor='middle' font-size='13' font-family='Verdana' fill='#cfe9ff'>+${escapeSvgValue(
              blue - shownBlue
            )} more blue</text>`
          : "";
      return pictorialFrameSvg(
        q,
        "Probability Counters",
        "Favorable outcomes over total outcomes.",
        `<rect x='84' y='106' width='316' height='164' rx='22' fill='#0f1b4a' stroke='#a6b7ff' stroke-width='2'/>
         ${counterCloudSvg(shownRed, 124, 146, 5, 40, 13, "#ff6686")}
         ${counterCloudSvg(shownBlue, 124, 226, 5, 40, 13, "#5fc9ff")}
         ${redOverflow}
         ${blueOverflow}
         <text x='454' y='154' font-size='34' font-family='Verdana' fill='#f3f7ff'>P(red)</text>
         <text x='454' y='198' font-size='28' font-family='Verdana' fill='#f3f7ff'>= favorable / total</text>`
      );
    },
    probability_compound: (q) => {
      const red = Math.max(0, Number(q.red) || 0);
      const blue = Math.max(0, Number(q.blue) || 0);
      return pictorialFrameSvg(
        q,
        "Compound Probability",
        "Multiply event probabilities for ordered draws.",
        `<rect x='84' y='108' width='316' height='164' rx='22' fill='#0f1b4a' stroke='#a6b7ff' stroke-width='2'/>
         ${counterCloudSvg(Math.min(red, 15), 124, 146, 5, 40, 13, "#ff6686")}
         ${counterCloudSvg(Math.min(blue, 15), 124, 226, 5, 40, 13, "#5fc9ff")}
         <text x='454' y='152' font-size='24' font-family='Verdana' fill='#f3f7ff'>P(red then blue)</text>
         <text x='454' y='192' font-size='24' font-family='Verdana' fill='#f3f7ff'>= (red/total) x (blue-1)/(total-1)</text>
         <text x='454' y='232' font-size='24' font-family='Verdana' fill='#f3f7ff'>Give simplest fraction</text>`
      );
    },
    pythagorean: (q) => {
      const a = Number(q.a) || 0;
      const b = Number(q.b) || 0;
      return pictorialFrameSvg(
        q,
        "Right Triangle Model",
        "Use a squared + b squared = c squared.",
        `<polygon points='144,242 144,100 372,242' fill='#7ad4ff' opacity='0.85' stroke='#e2f3ff' stroke-width='3'/>
         <rect x='144' y='242' width='228' height='12' fill='#e2f3ff' opacity='0.35'/>
         <text x='160' y='174' font-size='24' font-family='Verdana' fill='#153455'>${escapeSvgValue(a)}</text>
         <text x='248' y='262' font-size='24' font-family='Verdana' fill='#153455'>${escapeSvgValue(b)}</text>
         <text x='270' y='152' font-size='24' font-family='Verdana' fill='#153455'>c</text>
         <rect x='454' y='118' width='290' height='112' rx='12' fill='#17285f' stroke='#8de8c1' stroke-width='2'/>
         <text x='600' y='164' text-anchor='middle' font-size='24' font-family='Verdana' fill='#d9f8ea'>c = ?</text>`
      );
    },
    exponent: (q) => {
      const base = Number(q.base) || 2;
      const power = Number(q.power) || 2;
      const blocks = [];
      for (let i = 0; i < power; i += 1) {
        blocks.push(`<rect x='${154 + i * 118}' y='132' width='96' height='74' rx='12' fill='#182a65' stroke='#8eddff' stroke-width='2'/>
          <text x='${202 + i * 118}' y='178' text-anchor='middle' font-size='38' font-family='Verdana' fill='#9fefff'>${escapeSvgValue(base)}</text>`);
        if (i < power - 1) {
          blocks.push(`<text x='${262 + i * 118}' y='176' font-size='40' font-family='Verdana' fill='#eaf2ff'>x</text>`);
        }
      }
      return pictorialFrameSvg(
        q,
        "Exponent as Repeated Factors",
        "Multiply the base by itself.",
        `${blocks.join("")}<text x='420' y='264' text-anchor='middle' font-size='20' font-family='Verdana' fill='#d8e4ff'>${escapeSvgValue(
          base
        )} raised to ${escapeSvgValue(power)} = ?</text>`
      );
    },
    scientific_notation: (q) => {
      const coefficient = formatNumber(q.coefficient);
      const exponent = Number(q.exponent) || 0;
      return pictorialFrameSvg(
        q,
        "Scientific Notation Model",
        "Move the decimal to make a standard number.",
        `<rect x='126' y='122' width='588' height='122' rx='14' fill='#13225a' stroke='#8ee1ff' stroke-width='2'/>
         <text x='420' y='172' text-anchor='middle' font-size='34' font-family='Verdana' fill='#f2f6ff'>${escapeSvgValue(
          coefficient
        )} x 10^${escapeSvgValue(exponent)}</text>
         <line x1='222' y1='202' x2='620' y2='202' stroke='#ffd27a' stroke-width='3'/>
         <polygon points='620,202 606,194 606,210' fill='#ffd27a'/>
         <text x='420' y='226' text-anchor='middle' font-size='17' font-family='Verdana' fill='#d8e4ff'>Shift decimal ${escapeSvgValue(
          exponent
        )} place${exponent === 1 ? "" : "s"} right</text>`
      );
    }
  };

  if (bank[concept]) return bank[concept](question);

  return pictorialFrameSvg(
    question,
    "Concept Model",
    "Picture + symbols together.",
    `<rect x='48' y='112' width='744' height='164' rx='14' fill='#13235a' stroke='#8eb8ff' stroke-width='2'/>
     <text x='72' y='164' font-size='22' font-family='Verdana' fill='#dfe8ff'>${escapeSvgValue(question.pictorial || "Visual representation")}</text>
     <text x='72' y='210' font-size='21' font-family='Verdana' fill='#cce0ff'>${escapeSvgValue(question.symbolic || "")}</text>`
  );
}

function buildSolutionSvg(question) {
  const top = `<svg xmlns='http://www.w3.org/2000/svg' width='840' height='320' viewBox='0 0 840 320'><defs><clipPath id='work-clip'><rect x='24' y='82' width='792' height='214' rx='12'/></clipPath></defs><rect width='840' height='320' rx='16' fill='#fff8f0'/><rect x='12' y='12' width='816' height='296' rx='14' fill='#fffef9' stroke='#e9b27f' stroke-width='3'/><text x='28' y='52' font-size='28' font-family='Verdana' fill='#98401f'>Worked Solution</text><g clip-path='url(#work-clip)'>`;
  const end = `</g></svg>`;

  if (question.concept === "addition" && Number.isFinite(question.a) && Number.isFinite(question.b)) {
    return encodeSvg(`${top}<text x='60' y='120' font-size='34' font-family='Verdana' fill='#6a341d'>${question.a} + ${question.b} = ${question.answer}</text><text x='60' y='184' font-size='24' font-family='Verdana' fill='#6a341d'>Combine both groups, then count once.</text>${end}`);
  }

  if (question.concept === "linear_equation") {
    return encodeSvg(`${top}<text x='60' y='108' font-size='32' font-family='Verdana' fill='#6a341d'>${question.m}x + ${question.b} = ${question.rhs}</text><text x='60' y='156' font-size='26' font-family='Verdana' fill='#6a341d'>Subtract ${question.b} from both sides.</text><text x='60' y='198' font-size='26' font-family='Verdana' fill='#6a341d'>Divide by ${question.m}. So x = ${question.answer}</text>${end}`);
  }

  if (question.concept === "pythagorean") {
    return encodeSvg(`${top}<polygon points='120,240 120,100 340,240' fill='#ffe3cd' stroke='#b85a2f' stroke-width='4'/><text x='136' y='170' font-size='24' font-family='Verdana' fill='#6a341d'>${question.a}</text><text x='220' y='258' font-size='24' font-family='Verdana' fill='#6a341d'>${question.b}</text><text x='245' y='152' font-size='24' font-family='Verdana' fill='#6a341d'>c</text><text x='430' y='175' font-size='28' font-family='Verdana' fill='#6a341d'>c = ${question.answer}</text>${end}`);
  }

  const safePrompt = escapeSvgValue(truncateSvgText(question.symbolic || "", 88));
  const safeAnswer = escapeSvgValue(toText(question.answer));
  return encodeSvg(`${top}<rect x='50' y='88' width='740' height='190' rx='12' fill='#ffe8d2' stroke='#f0b585'/><text x='74' y='148' font-size='26' font-family='Verdana' fill='#6a341d'>${safePrompt}</text><text x='74' y='208' font-size='31' font-family='Verdana' fill='#6a341d'>Answer: ${safeAnswer}</text>${end}`);
}

function renderPictorial(question) {
  const activeQuestion = synchronizePictorialQuestion(question);
  ui.pictorialImage.src = buildPictorialSvg(activeQuestion);
  ui.pictorialImage.alt = `${activeQuestion.concept} pictorial model`;
  ui.pictorialImage.classList.remove("hidden");
  ui.pictorialText.textContent = activeQuestion.pictorial;
}

function setLearningEnabled(enabled) {
  const ids = [
    "answerInput",
    "submitBtn",
    "hintBtn",
    "nextBtn",
    "clearKey",
    "penBtn",
    "eraserBtn",
    "clearCanvasBtn",
    "prevStepBtn",
    "nextStepBtn",
    "tryAgainBtn",
    "speakFeedbackBtn"
  ];

  ids.forEach((id) => {
    const node = document.getElementById(id);
    if (node) node.disabled = !enabled;
  });

  document.querySelectorAll(".num-key").forEach((key) => {
    key.disabled = !enabled;
  });

  document.querySelectorAll(".choice-option").forEach((button) => {
    button.disabled = !enabled;
  });
}

function clearPendingAdvance() {
  if (!state.pendingAdvanceTimer) return;
  window.clearTimeout(state.pendingAdvanceTimer);
  state.pendingAdvanceTimer = null;
}

function setInputLocked(locked) {
  state.inputLocked = Boolean(locked);
  const targets = [ui.answerInput, ui.submitBtn, ui.hintBtn, ui.nextBtn, ui.speakFeedbackBtn];
  targets.forEach((node) => {
    if (node) node.disabled = state.inputLocked;
  });
  document.querySelectorAll(".num-key, .choice-option").forEach((node) => {
    node.disabled = state.inputLocked;
  });
}

function setLearningView(view) {
  const allowed = ["onboarding", "question", "coaching"];
  const nextView = allowed.includes(view) ? view : "question";
  if (nextView !== "question") clearQueuedQuestionReadAloud();
  state.learningView = nextView;
  if (ui.learningPanel) {
    ui.learningPanel.classList.remove("view-onboarding", "view-question", "view-coaching");
    ui.learningPanel.classList.add(`view-${nextView}`);
  }
}

function maybeAutoSubmitCorrectAnswer() {
  if (!state.started || !state.currentQuestion || state.inputLocked) return false;
  if (state.learningView !== "question") return false;
  const raw = String(ui.answerInput.value || "").trim();
  if (!raw) return false;
  const question = state.currentQuestion;
  const formatCheck = validateAnswerFormat(question, raw);
  if (!formatCheck.ok) return false;
  const isCorrect = answersMatch(raw, question.answer, question.accepted || []);
  if (!isCorrect) return false;
  window.setTimeout(() => {
    if (!state.inputLocked && state.currentQuestion === question) checkAnswer();
  }, 35);
  return true;
}

function celebrationProfileForGrade(grade) {
  const parsed = Number(grade);
  const fallback = Number(state.grade);
  const normalized = Number.isFinite(parsed)
    ? clamp(Math.round(parsed), 0, gradeLabels.length - 1)
    : Number.isFinite(fallback)
      ? clamp(Math.round(fallback), 0, gradeLabels.length - 1)
      : 0;
  return gradeCelebrationProfiles[normalized] || gradeCelebrationProfiles[0];
}

function pickCelebrationAffirmation(grade) {
  const profile = celebrationProfileForGrade(grade);
  return pickOne(profile.affirmations || ["Great work!"]);
}

function pickRetryPromptForGrade(grade) {
  const profile = celebrationProfileForGrade(grade);
  return pickOne(profile.retryPrompts || ["Nice try. Let us solve this together."]);
}

function learnerCoinTotal() {
  if (!state.learnerProfile) return 0;
  ensureLearnerEconomy(state.learnerProfile);
  return Math.max(0, Math.floor(Number(state.learnerProfile.coins || 0)));
}

function buildCoinRewardMessage(rewardCoins = coinRewardPerCorrect, totalCoins = learnerCoinTotal()) {
  const reward = Math.max(0, Math.floor(Number(rewardCoins || 0)));
  const total = Math.max(0, Math.floor(Number(totalCoins || 0)));
  const rewardWord = reward === 1 ? "coin" : "coins";
  const totalWord = total === 1 ? "coin" : "coins";
  return `+${reward} ${rewardWord}\nTotal: ${total} ${totalWord}`;
}

function celebrationMotifSvg(motif, accent) {
  const color = escapeSvgValue(accent || "#8ef1ff");
  if (motif === "stars") {
    return `<path d='M172 120 L180 138 L200 140 L185 154 L190 174 L172 162 L154 174 L159 154 L144 140 L164 138 Z' fill='${color}' opacity='0.72'/><path d='M1094 124 L1102 142 L1122 144 L1107 158 L1112 178 L1094 166 L1076 178 L1081 158 L1066 144 L1086 142 Z' fill='${color}' opacity='0.7'/>`;
  }
  if (motif === "dots") {
    return `<circle cx='160' cy='150' r='14' fill='${color}' opacity='0.54'/><circle cx='1120' cy='146' r='12' fill='${color}' opacity='0.54'/><circle cx='1066' cy='226' r='10' fill='${color}' opacity='0.4'/>`;
  }
  if (motif === "blocks") {
    return `<rect x='132' y='116' width='42' height='42' rx='8' fill='${color}' opacity='0.5'/><rect x='1080' y='126' width='38' height='38' rx='8' fill='${color}' opacity='0.46'/><rect x='1124' y='174' width='26' height='26' rx='6' fill='${color}' opacity='0.36'/>`;
  }
  if (motif === "chevrons") {
    return `<path d='M146 164 L184 134 L198 148 L160 178 Z' fill='${color}' opacity='0.56'/><path d='M1088 168 L1126 138 L1140 152 L1102 182 Z' fill='${color}' opacity='0.56'/>`;
  }
  if (motif === "bands") {
    return `<rect x='126' y='122' width='90' height='14' rx='7' fill='${color}' opacity='0.48'/><rect x='1066' y='128' width='90' height='14' rx='7' fill='${color}' opacity='0.46'/>`;
  }
  if (motif === "grid") {
    return `<path d='M120 118 h104 M120 150 h104 M120 182 h104 M154 102 v104 M188 102 v104' stroke='${color}' stroke-width='6' stroke-linecap='round' opacity='0.34'/><path d='M1060 118 h104 M1060 150 h104 M1060 182 h104 M1094 102 v104 M1128 102 v104' stroke='${color}' stroke-width='6' stroke-linecap='round' opacity='0.32'/>`;
  }
  if (motif === "rings") {
    return `<circle cx='168' cy='152' r='36' fill='none' stroke='${color}' stroke-width='8' opacity='0.44'/><circle cx='1110' cy='152' r='34' fill='none' stroke='${color}' stroke-width='8' opacity='0.38'/>`;
  }
  if (motif === "slashes") {
    return `<path d='M128 188 L210 106 M1068 190 L1150 108' stroke='${color}' stroke-width='12' stroke-linecap='round' opacity='0.42'/>`;
  }
  if (motif === "bars") {
    return `<rect x='126' y='136' width='24' height='70' rx='10' fill='${color}' opacity='0.44'/><rect x='160' y='116' width='24' height='90' rx='10' fill='${color}' opacity='0.54'/><rect x='194' y='156' width='24' height='50' rx='10' fill='${color}' opacity='0.4'/><rect x='1068' y='136' width='24' height='70' rx='10' fill='${color}' opacity='0.44'/><rect x='1102' y='116' width='24' height='90' rx='10' fill='${color}' opacity='0.54'/><rect x='1136' y='156' width='24' height='50' rx='10' fill='${color}' opacity='0.4'/>`;
  }
  if (motif === "triangles") {
    return `<polygon points='166,110 208,184 124,184' fill='${color}' opacity='0.5'/><polygon points='1108,110 1150,184 1066,184' fill='${color}' opacity='0.5'/>`;
  }
  return "";
}

function buildJuniorCelebrationMascotSvg(profile, visual, motif) {
  const mascotName = escapeSvgValue(profile.mascot);
  const vibe = escapeSvgValue(profile.vibe);
  const strandLabel = escapeSvgValue(visual.label);
  const tigerMode = /tiger/i.test(String(profile.mascot || ""));
  const classicTiger = tigerMode && String(profile.tigerStyle || "").toLowerCase() === "classic";
  const enhancedTiger = tigerMode && !classicTiger;
  const primary = escapeSvgValue(profile.primary);
  const secondary = escapeSvgValue(profile.secondary);
  const accent = escapeSvgValue(profile.accent);
  const shade = escapeSvgValue(profile.shade);
  const outfit = escapeSvgValue(profile.outfit);
  const outline = escapeSvgValue(visual.primary);
  const sparkle = escapeSvgValue(visual.secondary);
  const bodyFill = enhancedTiger ? "#f39a2f" : primary;
  const headFill = enhancedTiger ? "#ffb451" : secondary;
  const earFill = enhancedTiger ? "#ffb451" : secondary;
  const bellyFill = enhancedTiger ? "#ffe8c4" : "#fff1d3";
  const stripeColor = enhancedTiger ? "#2a1a12" : shade;
  const tigerExtras = enhancedTiger
    ? `<polygon points='210,18 244,82 176,82' fill='${earFill}' stroke='${shade}' stroke-width='8'/>
       <polygon points='374,18 408,82 340,82' fill='${earFill}' stroke='${shade}' stroke-width='8'/>
       <polygon points='210,34 232,78 188,78' fill='#ffd9a6' opacity='0.9'/>
       <polygon points='374,34 396,78 352,78' fill='#ffd9a6' opacity='0.9'/>
       <path d='M292 118 L278 146 L306 146 Z' fill='${stripeColor}' opacity='0.95'/>
       <path d='M248 126 L232 154 L264 154 Z' fill='${stripeColor}' opacity='0.95'/>
       <path d='M336 126 L320 154 L352 154 Z' fill='${stripeColor}' opacity='0.95'/>
       <path d='M206 214 L170 230 L206 246' fill='none' stroke='${stripeColor}' stroke-width='8' stroke-linecap='round'/>
       <path d='M378 214 L414 230 L378 246' fill='none' stroke='${stripeColor}' stroke-width='8' stroke-linecap='round'/>
       <path d='M248 314 Q292 284 336 314' fill='none' stroke='${stripeColor}' stroke-width='8' stroke-linecap='round'/>
       <path d='M248 368 Q292 338 336 368' fill='none' stroke='${stripeColor}' stroke-width='8' stroke-linecap='round'/>
       <path d='M170 300 C114 302,88 354,122 390 C92 404,84 442,118 454' fill='none' stroke='${stripeColor}' stroke-width='10' stroke-linecap='round'/>`
    : "";
  const tigerWhiskers = enhancedTiger
    ? `<path d='M214 246 L162 238 M214 256 L156 256 M214 266 L162 274 M370 246 L422 238 M370 256 L428 256 M370 266 L422 274' stroke='${stripeColor}' stroke-width='5' stroke-linecap='round' opacity='0.9'/>`
    : "";

  return encodeSvg(`
    <svg xmlns='http://www.w3.org/2000/svg' width='1260' height='860' viewBox='0 0 1260 860'>
      <defs>
        <linearGradient id='bg' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stop-color='#0a1033'/>
          <stop offset='100%' stop-color='#1f1650'/>
        </linearGradient>
        <radialGradient id='haloA' cx='0.28' cy='0.22' r='0.68'>
          <stop offset='0%' stop-color='${primary}' stop-opacity='0.46'/>
          <stop offset='100%' stop-color='${primary}' stop-opacity='0'/>
        </radialGradient>
        <radialGradient id='haloB' cx='0.76' cy='0.78' r='0.62'>
          <stop offset='0%' stop-color='${accent}' stop-opacity='0.38'/>
          <stop offset='100%' stop-color='${accent}' stop-opacity='0'/>
        </radialGradient>
      </defs>
      <rect width='1260' height='860' rx='56' fill='url(#bg)'/>
      <rect width='1260' height='860' rx='56' fill='url(#haloA)'/>
      <rect width='1260' height='860' rx='56' fill='url(#haloB)'/>
      <rect x='44' y='44' width='1172' height='772' rx='48' fill='none' stroke='${outline}' stroke-opacity='0.66' stroke-width='3'/>
      <rect x='68' y='68' width='1124' height='724' rx='40' fill='#0c1540' fill-opacity='0.44' stroke='${accent}' stroke-opacity='0.42'/>
      ${motif}

      <ellipse cx='630' cy='705' rx='220' ry='52' fill='#080b1d' opacity='0.6'/>
      <g transform='translate(338 154)'>
        <ellipse cx='292' cy='328' rx='190' ry='210' fill='${bodyFill}' stroke='${shade}' stroke-width='10'/>
        <ellipse cx='292' cy='470' rx='126' ry='86' fill='${outfit}' stroke='${shade}' stroke-width='8'/>
        <circle cx='208' cy='70' r='68' fill='${earFill}' stroke='${shade}' stroke-width='9'/>
        <circle cx='374' cy='70' r='68' fill='${earFill}' stroke='${shade}' stroke-width='9'/>
        <circle cx='292' cy='214' r='168' fill='${headFill}' stroke='${shade}' stroke-width='11'/>
        <ellipse cx='292' cy='245' rx='98' ry='76' fill='${bellyFill}'/>
        <circle cx='238' cy='210' r='13' fill='${shade}'/>
        <circle cx='346' cy='210' r='13' fill='${shade}'/>
        <ellipse cx='292' cy='236' rx='14' ry='10' fill='${shade}'/>
        <path d='M244 284 Q292 326 340 284' fill='none' stroke='${shade}' stroke-width='11' stroke-linecap='round'/>
        <path d='M224 174 Q292 132 360 174' fill='none' stroke='${shade}' stroke-width='8' stroke-linecap='round' opacity='0.7'/>
        <circle cx='176' cy='338' r='42' fill='${primary}' stroke='${shade}' stroke-width='7'/>
        <circle cx='408' cy='338' r='42' fill='${primary}' stroke='${shade}' stroke-width='7'/>
        ${tigerExtras}
        ${tigerWhiskers}
      </g>

      <g transform='translate(174 80)'>
        <rect x='0' y='0' width='312' height='88' rx='44' fill='${outline}' opacity='0.24'/>
        <text x='156' y='56' text-anchor='middle' font-family='Verdana' font-size='38' font-weight='700' fill='${sparkle}'>${mascotName}</text>
      </g>
      <g transform='translate(798 82)'>
        <rect x='0' y='0' width='290' height='78' rx='39' fill='${accent}' opacity='0.22'/>
        <text x='145' y='50' text-anchor='middle' font-family='Verdana' font-size='30' font-weight='700' fill='${accent}'>${vibe}</text>
      </g>
      <g transform='translate(870 664)'>
        <rect x='0' y='0' width='274' height='120' rx='26' fill='${outline}' opacity='0.16' stroke='${outline}' stroke-opacity='0.7'/>
        <text x='137' y='52' text-anchor='middle' font-family='Verdana' font-size='25' fill='#eaf0ff'>Strand Focus</text>
        <text x='137' y='88' text-anchor='middle' font-family='Verdana' font-size='28' font-weight='700' fill='${sparkle}'>${strandLabel}</text>
      </g>
    </svg>
  `);
}

function buildSeniorCelebrationMascotSvg(profile, visual, motif) {
  const mascotName = escapeSvgValue(profile.mascot);
  const vibe = escapeSvgValue(profile.vibe);
  const strandLabel = escapeSvgValue(visual.label);
  const primary = escapeSvgValue(profile.primary);
  const secondary = escapeSvgValue(profile.secondary);
  const accent = escapeSvgValue(profile.accent);
  const shade = escapeSvgValue(profile.shade);
  const outfit = escapeSvgValue(profile.outfit);
  const outline = escapeSvgValue(visual.primary);
  const sparkle = escapeSvgValue(visual.secondary);

  return encodeSvg(`
    <svg xmlns='http://www.w3.org/2000/svg' width='1260' height='860' viewBox='0 0 1260 860'>
      <defs>
        <linearGradient id='bg' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stop-color='#060d2c'/>
          <stop offset='100%' stop-color='#281759'/>
        </linearGradient>
        <radialGradient id='haloA' cx='0.22' cy='0.2' r='0.68'>
          <stop offset='0%' stop-color='${primary}' stop-opacity='0.42'/>
          <stop offset='100%' stop-color='${primary}' stop-opacity='0'/>
        </radialGradient>
        <radialGradient id='haloB' cx='0.83' cy='0.74' r='0.58'>
          <stop offset='0%' stop-color='${accent}' stop-opacity='0.36'/>
          <stop offset='100%' stop-color='${accent}' stop-opacity='0'/>
        </radialGradient>
        <linearGradient id='board' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stop-color='${outline}'/>
          <stop offset='100%' stop-color='${accent}'/>
        </linearGradient>
      </defs>
      <rect width='1260' height='860' rx='56' fill='url(#bg)'/>
      <rect width='1260' height='860' rx='56' fill='url(#haloA)'/>
      <rect width='1260' height='860' rx='56' fill='url(#haloB)'/>
      <rect x='44' y='44' width='1172' height='772' rx='48' fill='none' stroke='${outline}' stroke-opacity='0.72' stroke-width='3'/>
      <rect x='72' y='72' width='1116' height='716' rx='42' fill='#09133b' fill-opacity='0.48' stroke='${accent}' stroke-opacity='0.44'/>
      ${motif}

      <ellipse cx='632' cy='714' rx='264' ry='56' fill='#070b1e' opacity='0.68'/>
      <g transform='translate(214 136)'>
        <path d='M372 122 C418 56,530 34,618 84 C652 104,664 154,638 188 C608 226,544 236,502 208 C472 188,440 190,420 212 C394 240,338 240,306 212 C274 184,264 140,290 106 C316 72,350 82,372 122 Z' fill='${shade}' opacity='0.94'/>
        <path d='M362 166 L390 130 L418 165 L446 126 L474 164 L502 124 L530 164 L558 128 L586 166' fill='none' stroke='${shade}' stroke-width='10' stroke-linecap='round' stroke-linejoin='round'/>
        <path d='M362 170 C404 102,560 92,626 166 C640 182,636 206,618 214 C604 222,584 220,570 208 C546 188,520 182,486 182 C452 182,428 188,402 208 C386 220,368 224,352 214 C336 204,334 184,348 170 Z' fill='${accent}' stroke='${shade}' stroke-width='9'/>
        <rect x='560' y='150' width='112' height='28' rx='14' fill='${accent}' stroke='${shade}' stroke-width='8'/>
        <rect x='594' y='154' width='36' height='8' rx='4' fill='${secondary}' opacity='0.78'/>
        <circle cx='486' cy='230' r='118' fill='#ffe5d1' stroke='${shade}' stroke-width='9'/>
        <rect x='422' y='210' width='60' height='34' rx='9' fill='#171c32' stroke='${sparkle}' stroke-width='4'/>
        <rect x='490' y='210' width='60' height='34' rx='9' fill='#171c32' stroke='${sparkle}' stroke-width='4'/>
        <rect x='480' y='220' width='16' height='9' rx='4' fill='#171c32'/>
        <path d='M430 219 L472 219 M498 219 L540 219' stroke='#9edcff' stroke-width='2' opacity='0.62'/>
        <path d='M446 286 Q486 320 526 286' fill='none' stroke='#b43666' stroke-width='8' stroke-linecap='round'/>
        <ellipse cx='486' cy='258' rx='12' ry='8' fill='#f0c3af'/>
        <path d='M360 402 C396 334,470 314,552 336 C600 350,642 378,664 424 C678 454,672 494,640 510 C606 528,556 510,528 484 C508 466,482 466,462 484 C434 510,384 528,350 510 C318 494,314 456,330 424 C338 408,348 398,360 402 Z' fill='${outfit}' stroke='${shade}' stroke-width='9'/>
        <rect x='438' y='370' width='96' height='60' rx='14' fill='${secondary}' stroke='${shade}' stroke-width='6'/>
        <path d='M322 412 L258 452 L282 492 L350 452 Z' fill='${primary}' stroke='${shade}' stroke-width='8'/>
        <path d='M648 412 L714 446 L696 488 L626 454 Z' fill='${primary}' stroke='${shade}' stroke-width='8'/>

        <g transform='translate(220 520) rotate(-7 300 70)'>
          <rect x='20' y='42' width='560' height='54' rx='27' fill='url(#board)' stroke='${shade}' stroke-width='8'/>
          <rect x='84' y='62' width='110' height='12' rx='6' fill='#f5fbff' opacity='0.76'/>
          <rect x='378' y='62' width='110' height='12' rx='6' fill='#f5fbff' opacity='0.76'/>
          <circle cx='126' cy='122' r='27' fill='#101733' stroke='${sparkle}' stroke-width='7'/>
          <circle cx='474' cy='122' r='27' fill='#101733' stroke='${sparkle}' stroke-width='7'/>
          <circle cx='126' cy='122' r='8' fill='${sparkle}'/>
          <circle cx='474' cy='122' r='8' fill='${sparkle}'/>
        </g>
      </g>

      <g transform='translate(146 84)'>
        <rect x='0' y='0' width='380' height='90' rx='45' fill='${outline}' opacity='0.22'/>
        <text x='190' y='57' text-anchor='middle' font-family='Verdana' font-size='38' font-weight='700' fill='${sparkle}'>${mascotName}</text>
      </g>
      <g transform='translate(786 84)'>
        <rect x='0' y='0' width='328' height='84' rx='42' fill='${accent}' opacity='0.22'/>
        <text x='164' y='54' text-anchor='middle' font-family='Verdana' font-size='30' font-weight='700' fill='${accent}'>${vibe}</text>
      </g>
      <g transform='translate(850 656)'>
        <rect x='0' y='0' width='294' height='124' rx='28' fill='${outline}' opacity='0.18' stroke='${outline}' stroke-opacity='0.72'/>
        <text x='147' y='52' text-anchor='middle' font-family='Verdana' font-size='24' fill='#eaf1ff'>Strand Focus</text>
        <text x='147' y='90' text-anchor='middle' font-family='Verdana' font-size='29' font-weight='700' fill='${sparkle}'>${strandLabel}</text>
      </g>
    </svg>
  `);
}

function buildGradeCelebrationMascotSvg(grade, strand = "general") {
  const profile = celebrationProfileForGrade(grade);
  const visual = strandVisual(strand);
  const motif = celebrationMotifSvg(profile.motif, profile.accent);
  return Number(grade) >= 5
    ? buildSeniorCelebrationMascotSvg(profile, visual, motif)
    : buildJuniorCelebrationMascotSvg(profile, visual, motif);
}

function playFlowTransition(messageOrConfig, callback = null) {
  const config =
    messageOrConfig && typeof messageOrConfig === "object"
      ? messageOrConfig
      : {
          mode: "neutral",
          message: typeof messageOrConfig === "string" ? messageOrConfig : ""
        };

  const mode = ["correct", "incorrect", "neutral"].includes(config.mode) ? config.mode : "neutral";
  const durationMs = Number.isFinite(Number(config.durationMs))
    ? clamp(Math.round(Number(config.durationMs)), 500, 3200)
    : mode === "correct"
      ? 3000
      : mode === "incorrect"
        ? 2200
        : 880;
  const gradeForTransition = Number.isFinite(Number(config.grade)) ? Number(config.grade) : state.grade;
  const rewardCoins = Math.max(0, Math.floor(Number(config.rewardCoins || 0)));
  const totalCoins = Number.isFinite(Number(config.totalCoins)) ? Math.max(0, Math.floor(Number(config.totalCoins))) : learnerCoinTotal();
  const defaultMessage =
    mode === "correct"
      ? buildCoinRewardMessage(rewardCoins || coinRewardPerCorrect, totalCoins)
      : mode === "incorrect"
        ? pickRetryPromptForGrade(gradeForTransition)
        : "";
  const message = String(config.message || defaultMessage || "");

  if (!ui.flowTransition) {
    if (typeof callback === "function") callback();
    return;
  }

  if (flowTransitionTimerId) {
    window.clearTimeout(flowTransitionTimerId);
    flowTransitionTimerId = null;
  }

  ui.flowTransition.classList.remove("hidden", "play", "mode-correct", "mode-incorrect", "mode-neutral", "mode-correct-stars");
  ui.flowTransition.classList.add(`mode-${mode}`);
  ui.flowTransition.setAttribute("aria-hidden", "false");
  ui.flowTransition.style.setProperty("--flow-duration", `${durationMs}ms`);

  if (ui.flowMascotImage) {
    ui.flowMascotImage.classList.add("hidden");
    ui.flowMascotImage.removeAttribute("src");
    ui.flowMascotImage.alt = "";
  }

  if (ui.flowTransitionText) {
    ui.flowTransitionText.textContent = message;
  }
  if (mode === "correct") {
    playCoinRewardChime();
  }
  void ui.flowTransition.offsetWidth;
  ui.flowTransition.classList.add("play");

  flowTransitionTimerId = window.setTimeout(() => {
    flowTransitionTimerId = null;
    ui.flowTransition.classList.remove("play");
    ui.flowTransition.classList.add("hidden");
    ui.flowTransition.setAttribute("aria-hidden", "true");
    if (ui.flowMascotImage) {
      ui.flowMascotImage.classList.add("hidden");
      ui.flowMascotImage.removeAttribute("src");
      ui.flowMascotImage.alt = "";
    }
    if (typeof callback === "function") callback();
  }, durationMs);
}

function showWelcomeNameOverlay(name, durationMs = 2800) {
  if (!ui.welcomeNameOverlay || !ui.welcomeNameText) return;
  const ms = clamp(Number(durationMs) || 2800, 2000, 3200);
  const displayName = String(name || "Student").trim() || "Student";

  if (welcomeNameOverlayTimerId) {
    window.clearTimeout(welcomeNameOverlayTimerId);
    welcomeNameOverlayTimerId = null;
  }

  ui.welcomeNameText.textContent = displayName;
  ui.welcomeNameOverlay.classList.remove("hidden", "play");
  ui.welcomeNameOverlay.setAttribute("aria-hidden", "false");
  ui.welcomeNameOverlay.style.setProperty("--welcome-duration", `${ms}ms`);

  void ui.welcomeNameOverlay.offsetWidth;
  ui.welcomeNameOverlay.classList.add("play");

  welcomeNameOverlayTimerId = window.setTimeout(() => {
    welcomeNameOverlayTimerId = null;
    if (!ui.welcomeNameOverlay) return;
    ui.welcomeNameOverlay.classList.remove("play");
    ui.welcomeNameOverlay.classList.add("hidden");
    ui.welcomeNameOverlay.setAttribute("aria-hidden", "true");
  }, ms + 80);
}

function spotlightSolutionCoach() {
  if (isCompactLayout()) setSidebarOpen(true);
  if (!ui.solutionCoachCard) return;
  setSidebarAccordionExpanded(ui.solutionCoachCard, true);
  ui.solutionCoachCard.classList.remove("spotlight");
  void ui.solutionCoachCard.offsetWidth;
  ui.solutionCoachCard.classList.add("spotlight");
  window.setTimeout(() => {
    if (ui.solutionCoachCard) ui.solutionCoachCard.classList.remove("spotlight");
  }, 1500);
  ui.solutionCoachCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function clearRemediation() {
  state.remediationSteps = [];
  state.remediationStepIndex = 0;
  ui.remediationPanel.classList.add("hidden");
  ui.remediationStep.innerHTML = "";
  ui.remediationIntro.textContent = "When a question is challenging, this coach delivers clear, step-by-step instructional support.";
}

function presentQuestion(question, options = {}) {
  const activeQuestion = synchronizePictorialQuestion(synchronizeQuestionModelIntegrity(question));
  state.currentQuestion = activeQuestion;
  const gradeLabel = gradeDisplayLabel(state.grade);
  const retryMode = Boolean(options.retryMode);
  const defaultMeta = isKindergartenGrade(state.grade)
    ? `New question | ${activeQuestion.strand} | ${activeQuestion.achievementBand} level`
    : isGradeOne(state.grade)
      ? `New question | ${activeQuestion.strand} | ${activeQuestion.achievementBand} level`
      : `New question set | Achievement focus: ${activeQuestion.achievementBand} | ${answerFormatSpec(activeQuestion).label}`;

  ui.questionTitle.textContent = `${gradeLabel} Learning Session | ${state.studentName}`;
  ui.questionMeta.textContent = retryMode
    ? `Retry question | ${activeQuestion.strand} | ${activeQuestion.achievementBand} level | ${answerFormatSpec(activeQuestion).label}`
    : defaultMeta;
  ui.activeOutcomePill.textContent = `Outcome: ${activeQuestion.outcome}`;
  ui.activeStrandPill.textContent = `Strand: ${activeQuestion.strand}`;
  renderHeroStage(activeQuestion);
  renderPictorial(activeQuestion);
  ui.symbolicExample.textContent = displayPromptText(activeQuestion);
  ui.answerInput.value = "";
  ui.answerInput.placeholder = answerFormatSpec(activeQuestion).placeholder;
  const hasChoiceInput = renderChoiceInput(activeQuestion);
  ui.nextBtn.textContent = "Skip Question";
  ui.submitBtn.classList.toggle("hidden", Boolean(hasChoiceInput && isKindergartenGrade(activeQuestion.grade)));
  ui.submitBtn.textContent = isKindergartenGrade(activeQuestion.grade) ? "Check" : isGradeOne(activeQuestion.grade) ? "Check My Answer" : "Check Answer";
  ui.answerGuidance.textContent = hasChoiceInput
    ? isKindergartenGrade(activeQuestion.grade)
      ? kindergartenGuidanceText(activeQuestion)
      : isGradeOne(activeQuestion.grade)
        ? gradeOneGuidanceText(activeQuestion)
      : `Tap one answer box. ${answerGuidanceText(activeQuestion)}`
    : answerGuidanceText(activeQuestion);
  setFeedbackVisual("idle", retryMode ? "Retry" : "Solve");
  clearRemediation();
  if (!ui.answerInput.readOnly && options.focusInput !== false) {
    ui.answerInput.focus();
  }
  queueQuestionReadAloud(activeQuestion, hasChoiceInput, options);
}

function nextQuestion(options = {}) {
  if (!state.started) return;
  clearPendingAdvance();
  setInputLocked(false);
  setLearningView("question");

  const question = pickQuestion();
  if (!question) {
    ui.feedbackBox.textContent = "No question set is currently available for this grade level.";
    ui.feedbackBox.className = "feedback warn";
    setFeedbackVisual("warn", "No Question");
    return;
  }

  presentQuestion(question, options);
}

function scaffoldText(tag) {
  return (scaffolds[tag] && scaffolds[tag][ageBand()]) || scaffolds.generic[ageBand()];
}

function precisionReminder(question) {
  if (!question) return "";
  const profile = coachingVoiceProfile(question);
  const format = question.answerFormat || "whole";
  if (format === "whole") return profile.precisionWhole;
  if (format === "decimal_tenths") return profile.precisionTenths;
  if (format === "decimal_hundredths") return profile.precisionHundredths;
  if (format === "fraction") return profile.precisionFraction;
  if (format === "word") return profile.precisionWord;
  return "";
}

function guidedFixLine(question, errorTag) {
  const band = coachingGradeBand(question);
  const byBand = {
    k1: {
      off_by_one: "You are very close. Touch each object once and count in order.",
      operation_confusion: "Look for the action word: put together means add, take away means subtract.",
      place_value_mixup: "Build the number with tens and ones first, then read it.",
      multiply_vs_add: "This is equal groups, so we use multiplication.",
      fraction_part_error: "Count all parts first, then count the shaded parts.",
      probability_range: "Probability stays between 0 and 1.",
      order_of_ops: "Do one operation at a time, in the right order.",
      inverse_operation: "Undo the extra part to find the missing number.",
      format_precision: "Your value is close. Now write it in the exact format asked.",
      generic: "Nice try. We can fix this with a clear model."
    },
    g2_4: {
      off_by_one: "You are close. Recount carefully so each item is counted once.",
      operation_confusion: "Match the operation to the words in the question before calculating.",
      place_value_mixup: "Separate hundreds, tens, and ones, then combine.",
      multiply_vs_add: "Equal groups means multiply, not add.",
      fraction_part_error: "Use denominator for total parts and numerator for selected parts.",
      probability_range: "Probability must be between 0 and 1.",
      order_of_ops: "Follow BEDMAS: multiply/divide before add/subtract.",
      inverse_operation: "Use the inverse operation to isolate the unknown.",
      format_precision: "Your math is close. Rewrite the answer in the required format.",
      generic: "Good effort. Let us tighten one key step."
    },
    g5_6: {
      off_by_one: "You are close. Re-check the count or arithmetic by one step.",
      operation_confusion: "Choose the operation from the context words before solving.",
      place_value_mixup: "Align place value columns before computing.",
      multiply_vs_add: "This pattern is multiplicative (equal groups), not additive.",
      fraction_part_error: "Set up the fraction with the correct whole and selected part.",
      probability_range: "Keep probability values in the interval from 0 to 1.",
      order_of_ops: "Apply BEDMAS in sequence and show each line.",
      inverse_operation: "Reverse operations in order to isolate the variable.",
      format_precision: "The value is close; format it exactly as requested.",
      generic: "Strong attempt. We can correct this with one clearer move."
    },
    g7_9: {
      off_by_one: "You are close. Audit each arithmetic step for a one-unit slip.",
      operation_confusion: "Confirm operation choice from the problem context before solving.",
      place_value_mixup: "Re-align place values before recomputing.",
      multiply_vs_add: "The structure is multiplicative (equal groups), not additive.",
      fraction_part_error: "Rebuild the fraction model: whole first, selected part second.",
      probability_range: "Probability must stay within the range from 0 to 1.",
      order_of_ops: "Re-apply BEDMAS with one clean line per step.",
      inverse_operation: "Use inverse operations to isolate the unknown cleanly.",
      format_precision: "The method is close. Rewrite in the exact response format.",
      generic: "Useful attempt. We can correct this with a tighter sequence."
    }
  };
  const bank = byBand[band] || byBand.g2_4;
  return bank[errorTag] || bank.generic;
}

function guidedRetryLine(question) {
  const band = coachingGradeBand(question);
  if (band === "k1") return "Now try again. Use the picture and tap your answer.";
  if (band === "g2_4") return "Now retry the question using these exact moves.";
  if (band === "g5_6") return "Now retry and show each step in order.";
  return "Now retry and verify the result before you submit.";
}

function misconceptionCoachLine(question, errorTag, userAnswer) {
  const cleanAnswer = toText(userAnswer).trim();
  const prefix = cleanAnswer ? `You wrote ${cleanAnswer}. ` : "";
  return `${prefix}${guidedFixLine(question, errorTag)}`;
}

function conceptStepBundle(question) {
  const expected = question.answer;

  if (question.concept === "count") {
    return [
      { title: "Count One by One", body: "Point to each object once so none are missed.", symbolic: `Total objects = ${expected}` },
      { title: "Check the Count", body: "Count again from left to right to confirm.", symbolic: `Answer = ${expected}` }
    ];
  }

  if (question.concept === "pattern") {
    const sequence = String(question.pictorial || "")
      .split(",")
      .map((item) => normalize(item))
      .filter((item) => item && item !== "?")
      .join(", ");
    return [
      { title: "Find the Repeat", body: `The pattern shown is: ${sequence}.`, symbolic: `Pattern core repeats.` },
      { title: "Choose the Next Item", body: "Continue the repeat one more step.", symbolic: `Next item = ${expected}` }
    ];
  }

  if (question.concept === "addition") {
    return [
      { title: "Join the Groups", body: `Start with ${question.a}, then add ${question.b} more.`, symbolic: `${question.a} + ${question.b}` },
      { title: "Compute the Total", body: "Now combine to get the full amount.", symbolic: `${question.a} + ${question.b} = ${expected}` }
    ];
  }

  if (question.concept === "subtraction") {
    return [
      { title: "Start and Remove", body: `Start with ${question.a} and remove ${question.b}.`, symbolic: `${question.a} - ${question.b}` },
      { title: "Find What Is Left", body: "Count or compute what remains.", symbolic: `${question.a} - ${question.b} = ${expected}` }
    ];
  }

  if (question.concept === "place_value") {
    return [
      {
        title: "Name the Place Values",
        body: `Hundreds: ${question.hundreds || 0}, tens: ${question.tens || 0}, ones: ${question.ones || 0}.`,
        symbolic: `${question.hundreds || 0}00 + ${question.tens || 0}0 + ${question.ones || 0}`
      },
      { title: "Compose the Number", body: "Put the place values together.", symbolic: `Answer = ${expected}` }
    ];
  }

  if (question.concept === "multiplication") {
    const repeatCount = Math.min(6, Number(question.groups) || 2);
    const repeated = Array.from({ length: repeatCount }, () => question.each).join(" + ");
    const more = (Number(question.groups) || 0) > repeatCount ? " + ..." : "";
    return [
      {
        title: "Model Equal Groups",
        body: `${question.groups} groups with ${question.each} in each group.`,
        symbolic: `${repeated}${more}`
      },
      { title: "Multiply", body: "Use multiplication for equal groups.", symbolic: `${question.groups} x ${question.each} = ${expected}` }
    ];
  }

  if (question.concept === "division") {
    return [
      {
        title: "Share Equally",
        body: `Share ${question.dividend} items into ${question.divisor} equal groups.`,
        symbolic: `${question.dividend} ÷ ${question.divisor}`
      },
      { title: "Count Each Group", body: "Find how many are in one group.", symbolic: `${question.dividend} ÷ ${question.divisor} = ${expected}` }
    ];
  }

  if (question.concept === "fractions") {
    const mode = String(question.fractionMode || "model");
    if (mode === "common_denom_op") {
      const opWord = String(question.op || "+") === "-" ? "subtract" : "add";
      const rawNumerator =
        String(question.op || "+") === "-"
          ? Number(question.n1 || 0) - Number(question.n2 || 0)
          : Number(question.n1 || 0) + Number(question.n2 || 0);
      return [
        {
          title: "Use the Common Denominator",
          body: `The denominator stays ${question.d1}. ${opWord} the numerators.`,
          symbolic: `${question.n1}/${question.d1} ${question.op} ${question.n2}/${question.d2}`
        },
        { title: "Simplify the Result", body: "Reduce the resulting fraction.", symbolic: `${rawNumerator}/${question.d1} -> ${expected}` }
      ];
    }

    if (mode === "multiply_whole") {
      return [
        {
          title: "Multiply the Numerator",
          body: `Treat ${question.whole} as ${question.whole}/1 and multiply.`,
          symbolic: `${question.whole} x ${question.n1}/${question.d1}`
        },
        { title: "Simplify", body: "Reduce the product fraction.", symbolic: `${question.whole * question.n1}/${question.d1} -> ${expected}` }
      ];
    }

    if (mode === "fraction_operation") {
      const op = String(question.op || "x");
      const setup = `${question.n1}/${question.d1} ${op} ${question.n2}/${question.d2}`;
      if (op === "÷") {
        return [
          { title: "Use the Reciprocal", body: "Keep the first fraction and flip the second fraction.", symbolic: `${question.n1}/${question.d1} x ${question.d2}/${question.n2}` },
          { title: "Multiply and Simplify", body: "Multiply numerators and denominators, then reduce.", symbolic: `Answer = ${expected}` }
        ];
      }
      return [
        { title: "Multiply Across", body: "Multiply numerators and denominators.", symbolic: setup },
        { title: "Simplify", body: "Reduce to lowest terms.", symbolic: `Answer = ${expected}` }
      ];
    }

    return [
      {
        title: "Count Total and Shaded Parts",
        body: `Total equal parts = ${question.denominator}. Shaded parts = ${question.numerator}.`,
        symbolic: `${question.numerator}/${question.denominator}`
      },
      { title: "Simplify", body: "Reduce the fraction if possible.", symbolic: `Simplified fraction = ${expected}` }
    ];
  }

  if (question.concept === "decimal_add") {
    const sum = Number((Number(question.decA || 0) + Number(question.decB || 0)).toFixed(2));
    return [
      {
        title: "Line Up Decimals",
        body: "Align decimal points before adding.",
        symbolic: `${Number(question.decA || 0).toFixed(2)} + ${Number(question.decB || 0).toFixed(2)}`
      },
      { title: "Add and Round", body: "Add the numbers, then keep hundredths.", symbolic: `${sum.toFixed(2)} = ${expected}` }
    ];
  }

  if (question.concept === "integers") {
    return [
      {
        title: "Move on the Number Line",
        body: `Start at ${question.a}. Move ${Number(question.b) >= 0 ? "right" : "left"} ${Math.abs(Number(question.b) || 0)}.`,
        symbolic: `${question.a} + (${question.b})`
      },
      { title: "Land on the Result", body: "Read the final position.", symbolic: `${question.a} + (${question.b}) = ${expected}` }
    ];
  }

  if (question.concept === "order_ops") {
    const mult = Number(question.b || 0) * Number(question.c || 0);
    return [
      { title: "Do Multiplication First", body: "BEDMAS says multiply before add.", symbolic: `${question.b} x ${question.c} = ${mult}` },
      { title: "Finish the Expression", body: "Now add the remaining value.", symbolic: `${question.a} + ${mult} = ${expected}` }
    ];
  }

  if (question.concept === "equation_one_step") {
    const rhsMinus = Number(question.rhs || 0) - Number(question.c || 0);
    const unknown = unknownTokenForQuestion(question);
    const setupLine = unknown === "?" ? `${question.c} + ? = ${question.rhs}` : `x + ${question.c} = ${question.rhs}`;
    const solveLine = unknown === "?" ? `? = ${question.rhs} - ${question.c} = ${rhsMinus}` : `x = ${question.rhs} - ${question.c} = ${rhsMinus}`;
    return [
      {
        title: unknown === "?" ? "Find the Missing Part" : "Undo the Added Number",
        body: unknown === "?"
          ? `Subtract ${question.c} from the total to find the missing part.`
          : `Subtract ${question.c} from both sides to keep balance.`,
        symbolic: setupLine
      },
      { title: unknown === "?" ? "Write the Missing Number" : "Solve for x", body: unknown === "?" ? "Now the missing number is clear." : "Now x is isolated.", symbolic: solveLine }
    ];
  }

  if (question.concept === "expression_substitute") {
    const computed = Number(question.m || 0) * Number(question.x || 0) + Number(question.b || 0);
    return [
      {
        title: "Substitute the Value",
        body: `Replace x with ${question.x}.`,
        symbolic: `${question.m}(${question.x}) + ${question.b}`
      },
      { title: "Compute", body: "Multiply first, then add.", symbolic: `${question.m * question.x} + ${question.b} = ${computed}` }
    ];
  }

  if (question.concept === "linear_equation") {
    const reduced = Number(question.rhs || 0) - Number(question.b || 0);
    return [
      { title: "Move the Constant", body: `Subtract ${question.b} from both sides.`, symbolic: `${question.m}x = ${question.rhs} - ${question.b} = ${reduced}` },
      { title: "Divide to Isolate x", body: `Divide both sides by ${question.m}.`, symbolic: `x = ${reduced}/${question.m} = ${expected}` }
    ];
  }

  if (question.concept === "linear_relation_table") {
    if (String(question.relationMode || "") === "rate") {
      const yValues = Array.isArray(question.yValues) ? question.yValues : [];
      const step = yValues.length >= 2 ? Number(yValues[1]) - Number(yValues[0]) : Number(question.m || 0);
      return [
        { title: "Compare Adjacent Rows", body: "For each +1 in x, check how much y changes.", symbolic: `Delta y = ${step}` },
        { title: "Name the Rate", body: "That constant change is the slope (rate of change).", symbolic: `Rate = ${expected}` }
      ];
    }
    const targetY = Number(question.targetY);
    return [
      { title: "Find the Rule", body: `The pattern follows y = ${question.m}x + ${question.b}.`, symbolic: `y = ${question.m}x + ${question.b}` },
      { title: "Substitute x Value", body: `Replace x with ${question.targetX}.`, symbolic: `y = ${question.m}(${question.targetX}) + ${question.b} = ${Number.isFinite(targetY) ? targetY : expected}` }
    ];
  }

  if (question.concept === "percent") {
    return [
      { title: "Convert Percent", body: "Percent means out of 100.", symbolic: `${question.pct}% = ${question.pct}/100` },
      { title: "Find the Part", body: "Multiply by the whole amount.", symbolic: `${question.pct}/100 x ${question.base} = ${expected}` }
    ];
  }

  if (question.concept === "ratio_rate") {
    return [
      { title: "Set Up Unit Rate", body: "Divide distance by time.", symbolic: `${question.distance} / ${question.time}` },
      { title: "Round to Tenths", body: "Round after dividing.", symbolic: `${Number(question.distance / question.time).toFixed(1)} km/h` }
    ];
  }

  if (question.concept === "perimeter") {
    const calc = 2 * (Number(question.length || 0) + Number(question.width || 0));
    return [
      { title: "Add Side Lengths", body: "Perimeter is the distance around a shape.", symbolic: `P = 2(${question.length} + ${question.width})` },
      { title: "Compute", body: "Multiply after adding inside parentheses.", symbolic: `P = ${calc}` }
    ];
  }

  if (question.concept === "area") {
    return [
      { title: "Use Area Formula", body: "Area of a rectangle is length times width.", symbolic: `A = ${question.length} x ${question.width}` },
      { title: "Compute", body: "Multiply rows by columns.", symbolic: `A = ${expected}` }
    ];
  }

  if (question.concept === "surface_area") {
    const l = Number(question.l || 0);
    const w = Number(question.w || 0);
    const h = Number(question.h || 0);
    return [
      { title: "Find Areas of Face Pairs", body: "A prism has 3 pairs of matching faces.", symbolic: `lw=${l * w}, lh=${l * h}, wh=${w * h}` },
      { title: "Add All Faces", body: "Surface area is twice the sum of those three products.", symbolic: `SA = 2(${l * w} + ${l * h} + ${w * h}) = ${expected}` }
    ];
  }

  if (question.concept === "angles") {
    return [
      { title: "Use Straight-Line Rule", body: "Angles on a straight line add to 180.", symbolic: `${question.known} + x = 180` },
      { title: "Solve for x", body: "Subtract the known angle from 180.", symbolic: `x = 180 - ${question.known} = ${expected}` }
    ];
  }

  if (question.concept === "volume") {
    return [
      { title: "Use Volume Formula", body: "Volume of a rectangular prism is l x w x h.", symbolic: `V = ${question.l} x ${question.w} x ${question.h}` },
      { title: "Compute", body: "Multiply all three dimensions.", symbolic: `V = ${expected}` }
    ];
  }

  if (question.concept === "shape_name") {
    return [
      { title: "Count Shape Features", body: "Count sides and corners in the picture.", symbolic: "sides + corners -> shape name" },
      { title: "Match the Name", body: "Select the geometric name that matches.", symbolic: `Answer = ${expected}` }
    ];
  }

  if (question.concept === "transform_2d") {
    return [
      { title: "Compare Original and Image", body: "Check if the shape slid, flipped, or turned.", symbolic: question.pictorial },
      { title: "Name the Transformation", body: "Choose the motion that matches exactly.", symbolic: `Answer = ${expected}` }
    ];
  }

  if (question.concept === "compare_measure") {
    const relation = Number(question.a || 0) === Number(question.b || 0) ? "same length" : Number(question.a || 0) > Number(question.b || 0) ? "A is longer" : "B is longer";
    return [
      { title: "Compare the Lengths", body: `A = ${question.a}, B = ${question.b}.`, symbolic: `${question.a} ? ${question.b}` },
      { title: "Choose the Match", body: relation, symbolic: `Answer = ${expected.toUpperCase ? expected.toUpperCase() : expected}` }
    ];
  }

  if (question.concept === "elapsed_time") {
    const start = `${question.startHour}:${padTwoDigits(question.startMinute)}`;
    const end = `${question.endHour}:${padTwoDigits(question.endMinute)}`;
    return [
      { title: "Mark Start and End Times", body: `Start at ${start}, then move to ${end}.`, symbolic: `${start} -> ${end}` },
      { title: "Count the Minutes", body: "Count forward by jumps until you reach the end time.", symbolic: `Elapsed minutes = ${expected}` }
    ];
  }

  if (question.concept === "data_tally") {
    const votes = [
      { name: "apples", value: Number(question.apples || 0) },
      { name: "bananas", value: Number(question.bananas || 0) },
      { name: "grapes", value: Number(question.grapes || 0) }
    ];
    const sorted = [...votes].sort((a, b) => b.value - a.value);
    if (String(question.dataTallyMode || "") === "difference") {
      return [
        { title: "Read the Two Categories", body: `${question.topCategory} has ${sorted[0].value}. ${question.nextCategory} has ${sorted[1].value}.`, symbolic: `${sorted[0].value} - ${sorted[1].value}` },
        { title: "Find How Many More", body: "Subtract the smaller count from the larger count.", symbolic: `Answer = ${expected}` }
      ];
    }
    if (String(question.dataTallyMode || "") === "total_two" && Array.isArray(question.totalPair) && question.totalPair.length === 2) {
      const first = votes.find((item) => item.name === question.totalPair[0]);
      const second = votes.find((item) => item.name === question.totalPair[1]);
      return [
        { title: "Read the Two Bars", body: `${question.totalPair[0]} has ${first ? first.value : 0}. ${question.totalPair[1]} has ${second ? second.value : 0}.`, symbolic: `${first ? first.value : 0} + ${second ? second.value : 0}` },
        { title: "Add the Counts", body: "Add both tallies to get the total.", symbolic: `Answer = ${expected}` }
      ];
    }
    const top = sorted[0];
    return [
      { title: "Read Each Bar", body: `Apples ${question.apples}, bananas ${question.bananas}, grapes ${question.grapes}.`, symbolic: "Compare bar heights" },
      { title: "Find the Greatest", body: `The largest count is ${top.name}.`, symbolic: `Answer = ${expected}` }
    ];
  }

  if (question.concept === "data_mean") {
    const values = question.values || [];
    const sum = values.reduce((acc, value) => acc + Number(value || 0), 0);
    return [
      { title: "Add Data Values", body: "Mean starts with a total.", symbolic: `${values.join(" + ")} = ${sum}` },
      { title: "Divide by Number of Values", body: `There are ${values.length} values.`, symbolic: `${sum} / ${values.length} = ${expected}` }
    ];
  }

  if (question.concept === "two_way_table") {
    const rowATotal = Number(question.a1 || 0) + Number(question.a2 || 0);
    const colBTotal = Number(question.a2 || 0) + Number(question.b2 || 0);
    return [
      { title: "Read the Table Cells", body: "Locate the row and column values first.", symbolic: question.pictorial },
      {
        title: "Combine or Compare",
        body: "Use addition for totals or subtraction for a difference question.",
        symbolic: String(question.twoWayMode || "") === "column_total" ? `Choice 2 total = ${colBTotal}` : String(question.twoWayMode || "") === "row_total" ? `Group A total = ${rowATotal}` : `Difference = ${Math.abs(Number(question.a1 || 0) - Number(question.b1 || 0))}`
      }
    ];
  }

  if (question.concept === "probability_simple") {
    return [
      { title: "Set Up Probability Fraction", body: "Probability is favorable over total.", symbolic: `${question.favorable}/${question.total}` },
      { title: "Simplify", body: "Reduce the fraction to simplest form.", symbolic: `Answer = ${expected}` }
    ];
  }

  if (question.concept === "probability_compound") {
    const red = Number(question.red || 0);
    const blue = Number(question.blue || 0);
    const total = Number(question.total || red + blue);
    return [
      { title: "Write Each Event", body: "For no replacement, totals change after the first draw.", symbolic: `P(red) = ${red}/${total}, P(blue next) = ${Math.max(0, blue - 1)}/${Math.max(1, total - 1)}` },
      { title: "Multiply Probabilities", body: "Multiply ordered events and simplify.", symbolic: `(${red}/${total}) x (${Math.max(0, blue - 1)}/${Math.max(1, total - 1)}) = ${expected}` }
    ];
  }

  if (question.concept === "pythagorean") {
    const aa = Number(question.a || 0) ** 2;
    const bb = Number(question.b || 0) ** 2;
    return [
      { title: "Use the Formula", body: "For right triangles, a^2 + b^2 = c^2.", symbolic: `${question.a}^2 + ${question.b}^2 = c^2` },
      { title: "Compute c", body: "Add the squares, then take square root.", symbolic: `${aa} + ${bb} = ${aa + bb}, so c = ${expected}` }
    ];
  }

  if (question.concept === "exponent") {
    const power = Math.max(2, Number(question.power) || 2);
    const repeated = Array.from({ length: power }, () => question.base).join(" x ");
    return [
      { title: "Expand the Exponent", body: "An exponent means repeated multiplication.", symbolic: `${question.base}^${power} = ${repeated}` },
      { title: "Multiply", body: "Multiply each factor.", symbolic: `${repeated} = ${expected}` }
    ];
  }

  if (question.concept === "scientific_notation") {
    return [
      { title: "Read Scientific Form", body: "The power tells how far to move the decimal.", symbolic: `${formatNumber(question.coefficient)} x 10^${question.exponent}` },
      { title: "Write Standard Form", body: `Move the decimal ${question.exponent} places right.`, symbolic: `Answer = ${expected}` }
    ];
  }

  return [
    { title: "Model the Problem", body: "Use the picture to represent the numbers first.", symbolic: question.symbolic },
    { title: "Compute Carefully", body: "Solve line by line and keep your work clear.", symbolic: `Answer = ${expected}` }
  ];
}

function coachifySteps(question, steps) {
  const profile = coachingVoiceProfile(question);
  const leads = profile.stepLeads || [];
  return steps.map((step, index) => {
    const lead = leads.length ? leads[Math.min(index, leads.length - 1)] : "";
    const mergedBody = step && step.body ? `${lead}${step.body}` : lead;
    return {
      ...step,
      body: mergedBody
    };
  });
}

function joinSentenceParts(parts) {
  return (parts || [])
    .filter((part) => part && String(part).trim())
    .map((part) => String(part).trim())
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

function personalizationFeedbackLine(question, insight, correct) {
  if (!question || !insight) return "";
  if (correct) {
    if (insight.recovering) {
      return `You fixed your last ${insight.conceptName} mistake. That is strong growth.`;
    }
    if (insight.correctStreak >= 3) {
      return `Your ${insight.conceptName} work is becoming very consistent.`;
    }
    if (insight.attempts >= 4 && insight.recentAccuracy >= 0.8) {
      return `Your ${insight.conceptName} strategy is getting more consistent.`;
    }
    return "";
  }
  if (insight.repeatedErrorCount >= 3) {
    return `I notice this exact mix-up has happened a few times, so I will slow it down and guide each move.`;
  }
  if (insight.scaffoldTier >= 3) {
    return `We will go one tiny part at a time so the method sticks.`;
  }
  if (insight.repeatedErrorCount >= 2) {
    return `I see a pattern here, so we will use a clearer model and checkpoints.`;
  }
  return "";
}

// Scaffold intensity follows a fade model from learning science: worked examples, guided prompts, and CRA support.
function personalizedScaffoldPlan(question, errorTag, insight) {
  const tier = clamp(Number(insight && insight.scaffoldTier ? insight.scaffoldTier : 1), 1, 3);
  const conceptName = conceptFriendlyName(question && question.concept ? question.concept : "generic");
  const preSteps = [];
  const postSteps = [];
  let intro = `Personalized focus: ${conceptName}.`;
  let modeLabel = "Worked example then retry";

  if (tier === 1) {
    preSteps.push({
      title: "Plan Before You Compute",
      body: "Look at the picture first, then say which operation fits before solving.",
      symbolic: question.symbolic
    });
  } else if (tier === 2) {
    modeLabel = "Guided prompts with fade-out";
    intro = `Personalized focus: ${conceptName}. We will use short checkpoints and explain each move.`;
    preSteps.push({
      title: "Picture to Equation Bridge",
      body: "Match each part of the picture to each part of the equation before you calculate.",
      symbolic: question.symbolic
    });
    postSteps.push({
      title: "Reasoning Check",
      body: "Explain why this operation fits this question context.",
      symbolic: "Say why your operation choice is correct."
    });
  } else {
    modeLabel = "Concrete -> Representational -> Symbolic";
    intro = `Personalized focus: ${conceptName}. We will use a full concrete-to-symbolic scaffold.`;
    preSteps.push({
      title: "Concrete Step",
      body: "Touch, trace, or point to each part in the picture before writing any numbers.",
      symbolic: question.pictorial
    });
    preSteps.push({
      title: "Representational Step",
      body: "Write one short equation that matches your picture model.",
      symbolic: question.symbolic
    });
    postSteps.push({
      title: "Independent Check",
      body: "Check the result with an estimate or inverse operation before submitting.",
      symbolic: "Does the answer make sense?"
    });
  }

  if (insight && insight.repeatedErrorCount >= 2) {
    postSteps.unshift({
      title: "Targeted Error Fix",
      body: scaffoldText(errorTag),
      symbolic: `Focus on this pattern: ${errorTag.replace(/_/g, " ")}`
    });
  }

  return { tier, intro, modeLabel, preSteps, postSteps };
}

function warmFeedback(question, correct, errorTag, userAnswer = "", insight = null) {
  if (!question) return correct ? "Great work." : "Nice try. Let us solve it together.";
  const profile = coachingVoiceProfile(question);
  const band = coachingGradeBand(question);
  const precision = precisionReminder(question);
  const answerText = band === "k1" ? `The answer is ${question.answer}.` : `Answer: ${question.answer}.`;
  const personalization = personalizationFeedbackLine(question, insight, correct);
  if (correct) {
    return joinSentenceParts([profile.warmCorrect, personalization, answerText, precision]);
  }

  const misconception = misconceptionCoachLine(question, errorTag, userAnswer);
  return joinSentenceParts([misconception, personalization, profile.warmRetryClose, precision]);
}

function detectError(question, userAnswer) {
  const given = normalize(userAnswer);
  const asNumber = toNumeric(given);

  if (question.concept === "addition" && asNumber !== null && Number.isFinite(question.a) && Number.isFinite(question.b)) {
    const exact = question.a + question.b;
    if (asNumber === exact - 1 || asNumber === exact + 1) return "off_by_one";
    if (asNumber === Math.abs(question.a - question.b)) return "operation_confusion";
  }

  if (question.concept === "subtraction" && asNumber !== null && Number.isFinite(question.a) && Number.isFinite(question.b)) {
    const exact = question.a - question.b;
    if (asNumber === exact - 1 || asNumber === exact + 1) return "off_by_one";
    if (asNumber === question.a + question.b) return "operation_confusion";
  }

  if (question.concept === "place_value") {
    const reversed = `${question.ones}${question.tens}${question.hundreds || ""}`;
    if (given === normalize(reversed)) return "place_value_mixup";
  }

  if (question.concept === "multiplication" && asNumber !== null && Number.isFinite(question.groups) && Number.isFinite(question.each)) {
    if (asNumber === question.groups + question.each) return "multiply_vs_add";
  }

  if (question.concept === "fractions" && !given.includes("/")) return "fraction_part_error";

  if (question.concept === "probability_simple" && asNumber !== null && (asNumber < 0 || asNumber > 1)) return "probability_range";
  if (question.concept === "probability_compound" && asNumber !== null && (asNumber < 0 || asNumber > 1)) return "probability_range";

  if (question.concept === "order_ops") return "order_of_ops";

  if (question.concept === "equation_one_step" || question.concept === "linear_equation") return "inverse_operation";

  return "generic";
}

function conceptHint(question) {
  if (question && isKindergartenGrade(question.grade)) {
    const kindergartenHints = {
      count: "Point to each object as you count.",
      pattern: "Say the pattern out loud, then pick the next shape.",
      addition: "Join both groups, then count all.",
      shape_name: "Look at the sides and corners.",
      compare_measure: "Look for the longer bar.",
      data_tally: "Find the tallest bar."
    };
    return kindergartenHints[question.concept] || "Look at the picture and tap your best answer.";
  }
  if (question && isGradeOne(question.grade)) {
    const gradeOneHints = {
      count: "Count each object once with your finger.",
      pattern: "Say the pattern out loud and pick the next one.",
      addition: "Join both groups, then count all.",
      subtraction: "Start with all, take some away, then count what is left.",
      equation_one_step: "Find the missing number and check it in the equation.",
      elapsed_time: "Count forward from the start time to the end time.",
      transform_2d: "Did the shape slide, flip, or turn?",
      shape_name: "Check the number of sides and corners.",
      compare_measure: "Compare A and B. Pick Same if they match.",
      data_tally: "Look for the tallest bar."
    };
    return gradeOneHints[question.concept] || "Use the picture and pick your best answer.";
  }
  if (question && Number(question.grade) === 2 && question.concept === "equation_one_step") {
    return "Find the missing number. Subtract the known part from the total.";
  }
  if (question && question.concept === "fractions") {
    const mode = String(question.fractionMode || "model");
    if (mode === "common_denom_op") return "Keep the denominator the same and combine the numerators.";
    if (mode === "multiply_whole") return "Multiply the whole number by the numerator, then simplify.";
    if (mode === "fraction_operation") {
      return String(question.op || "x") === "÷"
        ? "Flip the second fraction, then multiply."
        : "Multiply numerators and denominators, then simplify.";
    }
  }
  if (question && question.concept === "data_tally") {
    const mode = String(question.dataTallyMode || "most");
    if (mode === "difference") return "Read the two bars, then subtract to find how many more.";
    if (mode === "total_two") return "Read the two bars, then add both counts.";
  }
  const hints = {
    count: "Touch and count each object one time.",
    pattern: "Say the pattern part out loud before choosing the next item.",
    elapsed_time: "Mark start and end times, then count the minutes between.",
    transform_2d: "Compare original and image: slide, reflection, or rotation.",
    addition: "Draw two groups, then count all objects once.",
    subtraction: "Start with the total, remove the part, then count what is left.",
    place_value: "Write hundreds, tens, and ones in separate places first.",
    multiplication: "Show equal groups or an array before calculating.",
    division: "Share equally into groups and count each group.",
    fractions: "Count total equal parts first, then selected parts.",
    decimal_add: "Line up decimal points before adding, then write to hundredths.",
    integers: "Use a number line direction for positive and negative moves.",
    order_ops: "Use BEDMAS and write each step on a new line.",
    equation_one_step: "Do the same inverse operation on both sides.",
    expression_substitute: "Replace x with the number first, then solve.",
    linear_equation: "Undo constants first, then divide by the coefficient.",
    linear_relation_table: "Look for the constant change in y as x increases.",
    percent: "Convert percent to a fraction or decimal before multiplying.",
    ratio_rate: "Find value per one unit, then round to tenths.",
    perimeter: "Add all sides.",
    area: "Multiply length by width.",
    surface_area: "Find each face area, then add all six faces.",
    angles: "Use known angle sums to find missing values.",
    volume: "Multiply length, width, and height.",
    data_mean: "Add all values, divide by how many values there are, then round to tenths.",
    two_way_table: "Read row and column labels before combining counts.",
    probability_simple: "Probability = favorable outcomes over total outcomes.",
    probability_compound: "For ordered events, multiply event probabilities in order.",
    pythagorean: "Use a^2 + b^2 = c^2 for right triangles.",
    exponent: "Write repeated multiplication for the base.",
    scientific_notation: "Move the decimal right by the exponent value.",
    generic: "Draw a model, write an equation, and check your answer."
  };

  return hints[question.concept] || hints.generic;
}

function remediationStepsFor(question, errorTag, userAnswer = "", insight = null) {
  const typedAnswer = toText(userAnswer).trim();
  const stepBundle = coachifySteps(question, conceptStepBundle(question)).slice(0, 2);
  const firstStep = stepBundle[0] || {
    title: "Model the problem",
    body: conceptHint(question),
    symbolic: question.symbolic
  };
  const secondStep = stepBundle[1] || null;
  const actionBody = secondStep ? joinSentenceParts([firstStep.body, secondStep.body]) : firstStep.body;
  const actionMath = secondStep && secondStep.symbolic ? secondStep.symbolic : firstStep.symbolic || question.symbolic;
  const personalization = personalizationFeedbackLine(question, insight, false);
  return [
    {
      title: "Step 1: Fix This Mix-Up",
      body: joinSentenceParts([
        typedAnswer ? `You wrote ${typedAnswer}.` : "",
        guidedFixLine(question, errorTag),
        personalization
      ]),
      symbolic: question.symbolic || displayPromptText(question)
    },
    {
      title: "Step 2: Do This Math Move",
      body: actionBody,
      symbolic: actionMath
    },
    {
      title: "Step 3: Check and Retry",
      body: joinSentenceParts([precisionReminder(question), guidedRetryLine(question)]),
      symbolic: `Example format: ${answerFormatSpec(question).example}`
    }
  ];
}

function renderRemediationStep() {
  const step = state.remediationSteps[state.remediationStepIndex];
  if (!step) return;
  const safeTitle = escapeHtml(step.title || "");
  const safeBody = escapeHtml(step.body || "");
  const safeSymbolic = escapeHtml(step.symbolic || "");

  ui.remediationStep.innerHTML = `
    <h4>${safeTitle}</h4>
    <p>${safeBody}</p>
    <p><strong>Math:</strong> ${safeSymbolic}</p>
  `;

  ui.prevStepBtn.disabled = state.remediationStepIndex === 0;
  ui.nextStepBtn.disabled = state.remediationStepIndex >= state.remediationSteps.length - 1;
}

function remediationSpeechText(step) {
  if (!step) return "";
  const body = String(step.body || "").trim();
  const symbolic = String(step.symbolic || "").trim();
  const includeSymbolic =
    symbolic &&
    !/^Outcome\s/i.test(symbolic) &&
    !/^Support mode:\s/i.test(symbolic) &&
    !/^Expected format example:\s/i.test(symbolic) &&
    !/^Correct answer for this question:\s*/i.test(symbolic);
  const symbolicLine = includeSymbolic ? `Let's write it like this: ${symbolic}.` : "";
  return joinSentenceParts([body, symbolicLine]);
}

function speakCurrentRemediationStep() {
  const step = state.remediationSteps[state.remediationStepIndex];
  const teacherText = remediationSpeechText(step);
  if (!teacherText) return;
  speakFeedback(teacherText);
}

function startRemediation(question, errorTag, userAnswer = "", insight = null) {
  const activeQuestion = synchronizePictorialQuestion(synchronizeQuestionModelIntegrity(question));
  const profile = coachingVoiceProfile(activeQuestion);
  state.remediationSteps = remediationStepsFor(activeQuestion, errorTag, userAnswer, insight);
  state.remediationStepIndex = 0;
  ui.remediationPanel.classList.remove("hidden");
  ui.remediationIntro.textContent = profile.remediationIntro;
  renderRemediationStep();
}

function solutionStepsFor(question, correct, errorTag, insight = null) {
  const profile = coachingVoiceProfile(question);
  const solvedSteps = coachifySteps(question, conceptStepBundle(question));
  const stepLines = solvedSteps.map((step) => `${step.title}: ${step.body} | ${step.symbolic}`);
  const personalization = personalizationFeedbackLine(question, insight, false);
  if (!correct) {
    const firstStep = solvedSteps[0] || { title: "Use the model", body: conceptHint(question), symbolic: question.symbolic };
    const secondStep = solvedSteps[1] || null;
    const workedMove = secondStep
      ? `${firstStep.title}: ${firstStep.body} Then ${secondStep.body} | ${secondStep.symbolic || firstStep.symbolic || ""}`
      : `${firstStep.title}: ${firstStep.body} | ${firstStep.symbolic || ""}`;
    return [
      `Fix focus: ${joinSentenceParts([guidedFixLine(question, errorTag), personalization])}`,
      workedMove,
      `Check and retry: ${precisionReminder(question)}`
    ];
  }
  const closing = correct
    ? joinSentenceParts([profile.warmCorrect, personalizationFeedbackLine(question, insight, true), "Keep this exact strategy for the next one."])
    : joinSentenceParts([misconceptionCoachLine(question, errorTag, ""), personalizationFeedbackLine(question, insight, false), profile.warmRetryClose]);
  return [
    "Support focus: Worked example and guided retry.",
    ...stepLines,
    `Precision reminder: ${precisionReminder(question)}`,
    `Correct result: ${question.answer}.`,
    closing
  ];
}

function renderSolutionCoach(question, correct, errorTag, insight = null) {
  const activeQuestion = synchronizePictorialQuestion(synchronizeQuestionModelIntegrity(question));
  const profile = coachingVoiceProfile(activeQuestion);
  ui.teacherLine.textContent = correct
    ? profile.teacherLineCorrect
    : profile.teacherLineRetry;

  ui.solutionPictorialText.textContent = `Outcome ${activeQuestion.outcome} | ${activeQuestion.strand} | ${precisionReminder(activeQuestion)}`;
  ui.solutionImage.src = buildSolutionSvg(activeQuestion);
  ui.solutionImage.classList.remove("hidden");

  const steps = solutionStepsFor(activeQuestion, correct, errorTag, insight);
  ui.solutionSteps.innerHTML = steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("");
}

function renderProgress() {
  const outcomes = getOutcomesForGrade();
  const filteredByStrand = state.selectedStrand === "all" ? outcomes : outcomes.filter((outcome) => outcome.strand === state.selectedStrand);
  const filtered = state.selectedOutcome === "all" ? filteredByStrand : filteredByStrand.filter((outcome) => outcome.id === state.selectedOutcome);

  const fullItems = outcomes.map((outcome) => {
    const achievementIndex = masteryForOutcome(outcome.id);
    const achievement = outcomeLevel(achievementIndex);
    const descriptor = outcomeDescriptor(achievementIndex);
    const width = outcomeProgressWidth(achievementIndex);
    const evidence = outcomeEvidenceText(outcome.id);
    const icon = buildStrandIconSvg(outcome.strand);
    return `
      <div class="outcome-item">
        <p class="outcome-head"><img class="strand-icon" src="${icon}" alt="${outcome.strand} icon" /><strong>${outcome.id}</strong> | ${outcome.strand}</p>
        <p>${outcome.desc}</p>
        <div class="progress-track"><div class="progress-fill" style="width:${width}%"></div></div>
        <p><strong>${achievement}</strong></p>
        <p>${descriptor}</p>
        <p>${evidence}</p>
      </div>
    `;
  });

  const filteredItems = filtered.map((outcome) => {
    const achievementIndex = masteryForOutcome(outcome.id);
    const achievement = outcomeLevel(achievementIndex);
    const descriptor = outcomeDescriptor(achievementIndex);
    const width = outcomeProgressWidth(achievementIndex);
    const evidence = outcomeEvidenceText(outcome.id);
    const icon = buildStrandIconSvg(outcome.strand);
    return `
      <div class="outcome-item">
        <p class="outcome-head"><img class="strand-icon" src="${icon}" alt="${outcome.strand} icon" /><strong>${outcome.id}</strong> | ${outcome.strand}</p>
        <p>${outcome.desc}</p>
        <div class="progress-track"><div class="progress-fill" style="width:${width}%"></div></div>
        <p><strong>${achievement}</strong></p>
        <p>${descriptor}</p>
        <p>${evidence}</p>
      </div>
    `;
  });

  const overallIndex = outcomes.length ? outcomes.reduce((sum, outcome) => sum + masteryForOutcome(outcome.id), 0) / outcomes.length : 1;
  const overallLabel = outcomeLevel(overallIndex);
  const avatarScore = Math.round((overallIndex / (achievementScale.length - 1)) * 100);

  ui.overallMastery.textContent = `Overall Achievement: ${overallLabel}`;
  renderLearnerAvatar(avatarScore);
  ui.outcomesList.innerHTML = fullItems.join("");
  ui.strandOutcomeList.innerHTML = filteredItems.length ? filteredItems.join("") : "<p>No outcomes in this filter.</p>";

  const strongest = [...outcomes].sort((a, b) => masteryForOutcome(b.id) - masteryForOutcome(a.id))[0];
  const growth = [...outcomes].sort((a, b) => masteryForOutcome(a.id) - masteryForOutcome(b.id))[0];
  const conceptFocus = weakestConceptsForGrade(1)[0];

  if (state.started && strongest && growth) {
    ui.parentSummary.textContent = `${possessiveStudentName()} strongest outcome: ${strongest.id} (${outcomeLevel(
      masteryForOutcome(strongest.id)
    )}). Next focus: ${growth.id} (${outcomeLevel(
      masteryForOutcome(growth.id)
    )}). ${conceptFocus ? `Personalized concept focus: ${conceptFriendlyName(conceptFocus)}.` : ""} Recommended routine: review worked model, complete the step coach, then retry.`;
  }

  if (ui.parentRetryBlock && ui.parentRetryList) {
    const missedAttempts = state.attempts
      .map((attempt, index) => ({ attempt, index }))
      .filter(({ attempt }) => !attempt.correct)
      .slice(0, 4);

    if (missedAttempts.length) {
      ui.parentRetryBlock.classList.remove("hidden");
      ui.parentRetryList.innerHTML = missedAttempts
        .map(({ attempt, index }) => {
          const when = escapeHtml(attempt.ts || "");
          const outcome = escapeHtml(attempt.outcome || "-");
          if (!attempt.questionSnapshot) {
            return `<li><strong>${when}</strong> [${outcome}] Retry unavailable.</li>`;
          }
          return `<li><strong>${when}</strong> [${outcome}] <a href="#" class="attempt-retry-link" data-attempt-index="${index}">Retry with coaching</a></li>`;
        })
        .join("");
    } else {
      ui.parentRetryBlock.classList.add("hidden");
      ui.parentRetryList.innerHTML = "";
    }
  }

  ui.attemptList.innerHTML = state.attempts
    .map((attempt) => {
      const support = attempt.correct ? "Ready for the next challenge." : "Use the coach steps and try again.";
      const levelLabel = attempt.level ? ` | ${escapeHtml(attempt.level)}` : "";
      const shownAnswer = escapeHtml(toText(attempt.answerRaw).trim() || toText(attempt.answer).trim());
      const shownExpected = escapeHtml(toText(attempt.expectedRaw).trim() || toText(attempt.expected).trim());
      return `<li><strong>${escapeHtml(attempt.ts || "")}</strong> [${escapeHtml(attempt.outcome || "-")}${levelLabel}] ${attempt.correct ? "OK" : "Needs review"} | Your answer: ${shownAnswer} | Correct: ${shownExpected}. ${support}</li>`;
    })
    .join("");
}

function openMissedAttemptWithCoaching(attemptIndex) {
  if (!state.started) {
    ui.feedbackBox.textContent = "Start a learning session first.";
    ui.feedbackBox.className = "feedback warn";
    setFeedbackVisual("warn", "Start");
    speakFeedback(ui.feedbackBox.textContent);
    return;
  }

  const index = Number(attemptIndex);
  if (!Number.isInteger(index) || index < 0 || index >= state.attempts.length) return;

  const attempt = state.attempts[index];
  if (!attempt || attempt.correct) return;

  const restoredQuestion = restoreQuestionFromSnapshot(attempt.questionSnapshot);
  const question = synchronizePictorialQuestion(synchronizeQuestionModelIntegrity(restoredQuestion));
  if (!question) {
    ui.feedbackBox.textContent = "Retry link is unavailable for this older attempt. Try a new question instead.";
    ui.feedbackBox.className = "feedback warn";
    setFeedbackVisual("warn", "Unavailable");
    speakFeedback(ui.feedbackBox.textContent);
    return;
  }

  clearPendingAdvance();
  setInputLocked(false);
  state.remediationOutcome = question.outcome || null;
  state.remediationConcept = question.concept || null;
  setLearningView("question");
  presentQuestion(question, { retryMode: true, focusInput: false, readAloud: false });

  const priorAnswer = toText(attempt.answerRaw).trim() || toText(attempt.answer).trim();
  ui.answerInput.value = priorAnswer;
  setChoiceSelection(priorAnswer);

  const retryErrorTag = String(attempt.errorTag || "").trim() || detectError(question, priorAnswer);
  const insight = buildPersonalizationInsight(question, retryErrorTag, false);
  setLearningView("coaching");
  startRemediation(question, retryErrorTag, priorAnswer, insight);
  renderSolutionCoach(question, false, retryErrorTag, insight);

  ui.feedbackBox.textContent = "Let us retry this question together. Follow the guided steps, then tap Try Again.";
  ui.feedbackBox.className = "feedback warn";
  setFeedbackVisual("warn", "Coach");
  speakFeedback(ui.feedbackBox.textContent);
  playFlowTransition(
    {
      mode: "incorrect",
      grade: question.grade,
      message: "Nice effort. Let us solve this together."
    },
    () => {
      if (ui.remediationPanel) {
        ui.remediationPanel.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      spotlightSolutionCoach();
    }
  );
}

function checkAnswer() {
  if (!state.started || !state.currentQuestion || state.inputLocked) return;
  clearQueuedQuestionReadAloud();

  const raw = ui.answerInput.value;
  if (!raw.trim()) {
    const question = state.currentQuestion;
    ui.feedbackBox.textContent = state.activeChoiceOptions.length
      ? question && isGradeOne(question.grade)
        ? "Tap one answer box or type your answer first."
        : "Tap one answer box first."
      : "Enter an answer first.";
    ui.feedbackBox.className = "feedback warn";
    setFeedbackVisual("warn", "Add Answer");
    speakFeedback(ui.feedbackBox.textContent);
    return;
  }

  const question = state.currentQuestion;
  const formatCheck = validateAnswerFormat(question, raw);
  const valueIsCorrect = answersMatch(raw, question.answer, question.accepted || []);
  if (!formatCheck.ok) {
    const errorTag = "format_precision";
    const formatInsight = buildPersonalizationInsight(question, errorTag, false);
    const formatMessage = isKindergartenGrade(question.grade)
      ? "Tap one answer box."
      : valueIsCorrect
        ? `Great value. Now rewrite it in the required format. ${formatCheck.message}`
        : `Check the answer format first. ${formatCheck.message}`;
    const conceptTarget = Math.max(1, conceptChallengeDifficulty(question.concept) - 1);
    state.targetDifficulty = clamp(Math.round((state.targetDifficulty + conceptTarget) / 2), 1, achievementScale.length);
    state.remediationOutcome = question.outcome;
    state.remediationConcept = question.concept;
    setLearningView("coaching");
    startRemediation(question, errorTag, raw, formatInsight);
    renderSolutionCoach(question, false, errorTag, formatInsight);
    recordLearnerAttempt(question, false, errorTag, raw, { countAsAttempt: false, formatIssue: true });
    ui.feedbackBox.textContent = joinSentenceParts([personalizationFeedbackLine(question, formatInsight, false), formatMessage]);
    ui.feedbackBox.className = "feedback error";
    setFeedbackVisual("error", "Coach");
    speakFeedback(ui.feedbackBox.textContent);
    state.attempts.unshift({
      ts: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      outcome: question.outcome,
      level: question.achievementBand,
      prompt: question.symbolic,
      answer: normalize(raw),
      answerRaw: toText(raw).trim(),
      expected: normalize(question.answer),
      expectedRaw: toText(question.answer),
      errorTag,
      questionSnapshot: snapshotQuestionForRetry(question),
      correct: false
    });
    if (state.attempts.length > 10) state.attempts.pop();
    renderProgress();
    playFlowTransition(
      {
        mode: "incorrect",
        grade: question.grade,
        message: pickRetryPromptForGrade(question.grade)
      },
      () => {
        if (ui.remediationPanel) {
          ui.remediationPanel.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        spotlightSolutionCoach();
      }
    );
    return;
  }

  const correct = valueIsCorrect;
  let errorTag = correct ? "generic" : detectError(question, raw);
  const insight = buildPersonalizationInsight(question, errorTag, correct);
  const stat = state.outcomeStats[question.outcome];
  if (stat) {
    stat.attempts += 1;
    if (!Array.isArray(stat.recent)) stat.recent = [];
  }

  if (correct) {
    if (stat) stat.correct += 1;
    const conceptTarget = conceptChallengeDifficulty(question.concept);
    state.targetDifficulty = clamp(Math.round((state.targetDifficulty + conceptTarget + 1) / 2), 1, achievementScale.length);
    state.remediationOutcome = null;
    state.remediationConcept = null;
    setLearningView("question");
    clearRemediation();
    ui.feedbackBox.className = "feedback success";
    setFeedbackVisual("success", "Correct");
  } else {
    const conceptTarget = Math.max(1, conceptChallengeDifficulty(question.concept) - 1);
    state.targetDifficulty = clamp(Math.round((state.targetDifficulty + conceptTarget) / 2), 1, achievementScale.length);
    state.remediationOutcome = question.outcome;
    state.remediationConcept = question.concept;
    setLearningView("coaching");
    ui.feedbackBox.className = "feedback error";
    setFeedbackVisual("error", "Coach");
    startRemediation(question, errorTag, raw, insight);
  }

  if (stat) {
    stat.recent.unshift(Boolean(correct));
    if (stat.recent.length > 8) stat.recent.pop();
  }

  recordLearnerAttempt(question, correct, errorTag, raw);

  const baseFeedback = warmFeedback(question, correct, errorTag, raw, insight);
  ui.feedbackBox.textContent = correct ? `${baseFeedback} +${coinRewardPerCorrect} coins added. Next question loading now.` : baseFeedback;
  speakFeedback(ui.feedbackBox.textContent);
  renderSolutionCoach(question, correct, errorTag, insight);

  state.attempts.unshift({
    ts: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    outcome: question.outcome,
    level: question.achievementBand,
    prompt: question.symbolic,
    answer: normalize(raw),
    answerRaw: toText(raw).trim(),
    expected: normalize(question.answer),
    expectedRaw: toText(question.answer),
    errorTag: correct ? "" : errorTag,
    questionSnapshot: correct ? null : snapshotQuestionForRetry(question),
    correct
  });
  if (state.attempts.length > 10) state.attempts.pop();

  renderProgress();

  if (correct) {
    clearPendingAdvance();
    setInputLocked(true);
    const totalCoins = learnerCoinTotal();
    const celebrationMessage = buildCoinRewardMessage(coinRewardPerCorrect, totalCoins);
    state.pendingAdvanceTimer = window.setTimeout(() => {
      state.pendingAdvanceTimer = null;
      playFlowTransition(
        {
          mode: "correct",
          grade: question.grade,
          rewardCoins: coinRewardPerCorrect,
          totalCoins,
          message: celebrationMessage,
          durationMs: 3000
        },
        () => {
          nextQuestion();
        }
      );
    }, 120);
    return;
  }

  playFlowTransition(
    {
      mode: "incorrect",
      grade: question.grade,
      message: pickRetryPromptForGrade(question.grade)
    },
    () => {
      if (ui.remediationPanel) {
        ui.remediationPanel.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      spotlightSolutionCoach();
    }
  );
}

function showHint() {
  if (state.inputLocked) return;
  if (!state.started || !state.currentQuestion) {
    ui.feedbackBox.textContent = "Start a learning session first.";
    ui.feedbackBox.className = "feedback warn";
    setFeedbackVisual("warn", "Start");
    speakFeedback(ui.feedbackBox.textContent);
    return;
  }
  if (state.learningView !== "question") {
    ui.feedbackBox.textContent = "Select Try Again to return to the question screen, then use a hint.";
    ui.feedbackBox.className = "feedback warn";
    setFeedbackVisual("warn", "Hint");
    speakFeedback(ui.feedbackBox.textContent);
    return;
  }

  ui.feedbackBox.textContent = isKindergartenGrade(state.currentQuestion.grade)
    ? `Hint: ${conceptHint(state.currentQuestion)}`
    : isGradeOne(state.currentQuestion.grade)
      ? `Hint: ${conceptHint(state.currentQuestion)} ${gradeOneGuidanceText(state.currentQuestion)}`
      : `Hint: ${conceptHint(state.currentQuestion)} ${answerGuidanceText(state.currentQuestion)}`;
  ui.feedbackBox.className = "feedback warn";
  setFeedbackVisual("warn", "Hint");
  speakFeedback(ui.feedbackBox.textContent);
}

function skipQuestion() {
  if (state.inputLocked) return;
  clearPendingAdvance();
  state.remediationOutcome = null;
  state.remediationConcept = null;
  setInputLocked(true);
  playFlowTransition("Loading another question.", () => {
    nextQuestion();
  });
}

async function startSession() {
  if (!hasUnlockedLearningAccess()) {
    setBillingMessage(trialGateMessage(), "warn");
    if (ui.feedbackBox) {
      ui.feedbackBox.textContent = trialGateMessage();
      ui.feedbackBox.className = "feedback warn";
      setFeedbackVisual("warn", "Trial Required");
    }
    openBillingCardFocus();
    return;
  }
  if (sessionStartInFlight) return;
  sessionStartInFlight = true;
  if (ui.startBtn) ui.startBtn.disabled = true;
  try {
    state.studentName = ui.studentName.value.trim() || "Student";
    state.grade = Number(ui.gradeSelect.value);
    state.unitTestGrade = clamp(Number(state.grade || 0), 0, gradeLabels.length - 1);
    if (ui.unitTestGradeSelect) ui.unitTestGradeSelect.value = String(state.unitTestGrade);
    state.unitTestStrand = "all";
    state.unitTestOutcome = "all";
    renderUnitTestFilters();
    if (!Array.isArray(state.finalExamGrades) || !state.finalExamGrades.length) {
      state.finalExamGrades = [state.unitTestGrade];
    }
    normalizeFinalExamGrades();
    syncFinalExamOutcomeSelection();
    renderFinalExamGradeToggles();
    renderFinalExamOutcomeChecklist();
    if (!state.finalExamSet.length) {
      clearFinalExamSet("Choose outcomes and generate a cumulative final exam.");
    } else {
      renderFinalExamSet();
    }
    savePreference("numera_student_name", state.studentName);
    savePreference("numera_grade", String(state.grade));
    loadLearnerProfile(state.studentName, state.grade);
    state.started = true;
    await syncLearnerProfileWithCloud({ forcePull: true, background: false });
    state.currentQuestion = null;
    state.attempts = [];
    const defaultDifficulty = state.grade <= 1 ? 2 : state.grade <= 4 ? 3 : 4;
    state.targetDifficulty = learnerBaselineDifficulty(defaultDifficulty);
    state.remediationOutcome = null;
    state.remediationConcept = null;
    state.askedQuestionKeys = new Set();
    loadQuestionMemoryForSession(state.studentName, state.grade);
    state.questionSerial = 0;
    state.remediationSteps = [];
    state.remediationStepIndex = 0;
    state.selectedStrand = "all";
    state.selectedOutcome = "all";
    state.activeChoiceOptions = [];
    setSessionLayoutActive(true);

    initializeOutcomeStats();
    renderStrandAndOutcomeFilters();
    setLearningEnabled(true);
    setInputLocked(false);
    clearPendingAdvance();
    setLearningView("question");
    setupCanvasSize();
    clearCanvas();

    const welcomeLine = speakWelcomeIntro();
    ui.feedbackBox.textContent = welcomeLine;
    ui.feedbackBox.className = "feedback";
    setFeedbackVisual("idle", "Ready");
    ui.submitBtn.classList.remove("hidden");
    ui.submitBtn.textContent = "Check Answer";
    ui.answerLabel.textContent = "Your Best Answer";
    ui.answerLabel.classList.remove("hidden");
    ui.answerGuidance.textContent = "Answer format: read the prompt for exact precision and rounding.";
    ui.answerInput.value = "";
    ui.answerInput.readOnly = false;
    ui.answerInput.inputMode = "numeric";
    ui.answerInput.classList.remove("hidden");
    ui.choiceArea.classList.add("hidden");
    ui.choiceGrid.innerHTML = "";
    ui.answerArea.classList.remove("early-choice-mode");
    ui.answerArea.classList.remove("kindergarten-mode");
    ui.answerArea.classList.remove("grade1-mode");
    if (ui.numpad) ui.numpad.classList.remove("hidden");
    ui.teacherLine.textContent = `After each attempt in ${appName}, you'll see a visual model, symbolic pathway, and precision check.`;
    ui.solutionPictorialText.textContent = "";
    ui.solutionSteps.innerHTML = "";
    ui.solutionImage.classList.add("hidden");
    clearRemediation();
    renderHeroStage(null);
    renderProgress();
    showWelcomeNameOverlay(state.studentName, 2800);
    nextQuestion({ deferReadAloudMs: 2200 });
  } finally {
    sessionStartInFlight = false;
    if (ui.startBtn) ui.startBtn.disabled = false;
  }
}

function setupCanvasSize() {
  const rect = ui.canvas.getBoundingClientRect();
  const fallbackWidth =
    (ui.workbenchPanel && ui.workbenchPanel.getBoundingClientRect().width) ||
    (ui.canvas.parentElement && ui.canvas.parentElement.getBoundingClientRect().width) ||
    860;
  const scale = window.devicePixelRatio || 1;
  const cssWidth = Math.max(320, Math.floor((rect.width || fallbackWidth || 860) * 1));
  ui.canvas.width = Math.floor(cssWidth * scale);
  ui.canvas.height = Math.floor(280 * scale);
  canvasCtx.setTransform(scale, 0, 0, scale, 0, 0);
  canvasCtx.lineCap = "round";
  canvasCtx.lineJoin = "round";
  canvasCtx.lineWidth = 3;
  canvasCtx.strokeStyle = "#1de3ff";
}

function clearCanvas() {
  canvasCtx.clearRect(0, 0, ui.canvas.width, ui.canvas.height);
  state.canvasStrokes = 0;
}

function getCanvasPoint(event) {
  const rect = ui.canvas.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

function startDraw(event) {
  if (!state.started) return;
  state.isDrawing = true;
  state.canvasStrokes += 1;
  const { x, y } = getCanvasPoint(event);
  canvasCtx.beginPath();
  canvasCtx.moveTo(x, y);
}

function draw(event) {
  if (!state.isDrawing) return;
  const { x, y } = getCanvasPoint(event);
  if (state.penMode === "eraser") {
    canvasCtx.save();
    canvasCtx.globalCompositeOperation = "destination-out";
    canvasCtx.lineWidth = 16;
    canvasCtx.lineTo(x, y);
    canvasCtx.stroke();
    canvasCtx.restore();
  } else {
    canvasCtx.lineWidth = 3;
    canvasCtx.strokeStyle = "#1de3ff";
    canvasCtx.lineTo(x, y);
    canvasCtx.stroke();
  }
}

function endDraw() {
  if (!state.isDrawing) return;
  state.isDrawing = false;
  canvasCtx.closePath();
}

function getClientPoint(event) {
  if (!event) return null;
  if (event.touches && event.touches[0]) {
    return { clientX: event.touches[0].clientX, clientY: event.touches[0].clientY };
  }
  if (event.changedTouches && event.changedTouches[0]) {
    return { clientX: event.changedTouches[0].clientX, clientY: event.changedTouches[0].clientY };
  }
  if (Number.isFinite(event.clientX) && Number.isFinite(event.clientY)) {
    return { clientX: event.clientX, clientY: event.clientY };
  }
  return null;
}

function bindCanvasInput() {
  if (window.PointerEvent) {
    ui.canvas.addEventListener("pointerdown", startDraw);
    ui.canvas.addEventListener("pointermove", draw);
    ui.canvas.addEventListener("pointerup", endDraw);
    ui.canvas.addEventListener("pointerleave", endDraw);
    ui.canvas.addEventListener("pointercancel", endDraw);
    return;
  }

  const startLegacy = (event) => {
    const point = getClientPoint(event);
    if (!point) return;
    event.preventDefault();
    startDraw(point);
  };

  const moveLegacy = (event) => {
    const point = getClientPoint(event);
    if (!point) return;
    event.preventDefault();
    draw(point);
  };

  const endLegacy = (event) => {
    if (event && event.cancelable) event.preventDefault();
    endDraw();
  };

  ui.canvas.addEventListener("mousedown", startLegacy);
  ui.canvas.addEventListener("mousemove", moveLegacy);
  window.addEventListener("mouseup", endLegacy);

  ui.canvas.addEventListener("touchstart", startLegacy, { passive: false });
  ui.canvas.addEventListener("touchmove", moveLegacy, { passive: false });
  ui.canvas.addEventListener("touchend", endLegacy, { passive: false });
  ui.canvas.addEventListener("touchcancel", endLegacy, { passive: false });
}

function setPenMode(mode) {
  state.penMode = mode;
  ui.penBtn.style.borderColor = mode === "pen" ? "#27f0ff" : "rgba(130,150,255,0.4)";
  ui.eraserBtn.style.borderColor = mode === "eraser" ? "#27f0ff" : "rgba(130,150,255,0.4)";
}

function supportsSpeechSynthesis() {
  return Boolean(window.speechSynthesis && typeof SpeechSynthesisUtterance !== "undefined");
}

function voiceClipKeyForText(text) {
  const lower = normalize(text || "");
  if (!lower) return "generic";
  if (lower.includes("welcome")) return "welcome";
  if (lower.includes("hint")) return "hint";
  if (lower.includes("got it") || lower.includes("correct")) return "correct";
  if (lower.includes("nice try") || lower.includes("try again") || lower.includes("good start")) return "retry";
  if (lower.includes("step") || lower.includes("coach")) return "coach";
  if (lower.includes("voice check") || lower.includes("test")) return "test";
  return "generic";
}

function clipKeyFromFilename(name) {
  const key = normalize(String(name || "").replace(/\.[a-z0-9]+$/i, ""));
  if (!key) return null;
  const hasWelcomeToken =
    key.includes("welcome") ||
    key.includes("intro") ||
    key.includes("greeting") ||
    key.includes("session") ||
    key.includes("start");
  const hasFemaleToken =
    key.includes("female") ||
    key.includes("woman") ||
    key.includes("girl") ||
    key.includes("mom") ||
    key.includes("mother") ||
    key.endsWith("-f") ||
    key.endsWith("_f");
  const hasMaleToken =
    key.includes("male") ||
    key.includes("man") ||
    key.includes("boy") ||
    key.includes("dad") ||
    key.includes("father") ||
    key.endsWith("-m") ||
    key.endsWith("_m");

  if (key === "female" || key === "female-voice" || key === "female_voice") return "welcome_female";
  if (key === "male" || key === "male-voice" || key === "male_voice") return "welcome_male";
  if (hasWelcomeToken && hasFemaleToken) return "welcome_female";
  if (hasWelcomeToken && hasMaleToken) return "welcome_male";
  if ((key.includes("numera") || key.includes("greet")) && hasFemaleToken) return "welcome_female";
  if ((key.includes("numera") || key.includes("greet")) && hasMaleToken) return "welcome_male";
  if (hasWelcomeToken) return "welcome";
  if (key.includes("correct") || key.includes("right")) return "correct";
  if (key.includes("retry") || key.includes("again") || key.includes("error")) return "retry";
  if (key.includes("hint")) return "hint";
  if (key.includes("coach") || key.includes("step")) return "coach";
  if (key.includes("test") || key.includes("sample")) return "test";
  if (key.includes("generic") || key.includes("default")) return "generic";
  return null;
}

function hasPersonalVoiceClips() {
  return Object.keys(state.personalVoiceClips).length > 0;
}

function personalVoiceStorageKey(key) {
  return `numera_personal_voice_${normalize(key || "")}`;
}

function persistPersonalVoiceClip(key, file) {
  if (!key || !file || typeof FileReader === "undefined") return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = String(reader.result || "");
      if (!data.startsWith("data:audio")) return;
      if (window.localStorage) window.localStorage.setItem(personalVoiceStorageKey(key), data);
    } catch (_) {}
  };
  reader.onerror = () => {};
  reader.readAsDataURL(file);
}

function loadStoredPersonalVoiceClips() {
  const restored = [];
  personalVoiceClipKeys.forEach((key) => {
    const value = loadPreference(personalVoiceStorageKey(key), "");
    if (!value || !String(value).startsWith("data:audio")) return;
    state.personalVoiceClips[key] = String(value);
    restored.push(key);
  });
  return restored;
}

function setPersonalVoiceStatus(message, warn = false) {
  if (!ui.personalVoiceStatus) return;
  ui.personalVoiceStatus.textContent = message;
  ui.personalVoiceStatus.style.color = warn ? "#ffd89a" : "#c7d3ff";
}

function clearPendingVoiceRequest(source = "") {
  if (!state.pendingVoiceRequest) return;
  const target = String(source || "").trim();
  if (!target || String(state.pendingVoiceRequest.source || "") === target) {
    state.pendingVoiceRequest = null;
  }
}

function isVoicePlaying() {
  const clipActive = Boolean(state.clipAudio && !state.clipAudio.paused && !state.clipAudio.ended);
  const synthActive = Boolean(window.speechSynthesis && (window.speechSynthesis.speaking || window.speechSynthesis.pending));
  return clipActive || synthActive;
}

function flushPendingVoiceRequest() {
  if (!state.pendingVoiceRequest || isVoicePlaying()) return;
  const pending = state.pendingVoiceRequest;
  state.pendingVoiceRequest = null;
  speakFeedback(pending.text, pending.options || {});
}

function finalizeVoicePlayback() {
  setAvatarSpeaking(false);
  window.setTimeout(() => {
    flushPendingVoiceRequest();
  }, 25);
}

function stopVoicePlayback(options = {}) {
  const clearQueuedRequests = options.clearQueuedRequests !== false;
  if (clearQueuedRequests) clearPendingVoiceRequest();
  setAvatarSpeaking(false);
  if (state.clipAudio) {
    try {
      state.clipAudio.pause();
      state.clipAudio.currentTime = 0;
    } catch (_) {}
    state.clipAudio = null;
  }
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

function playClipUrl(clipUrl, options = {}) {
  if (!clipUrl) return false;
  const clearQueuedRequests = options.clearQueuedRequests !== false;

  stopVoicePlayback({ clearQueuedRequests });
  const audio = new Audio(clipUrl);
  state.clipAudio = audio;
  setAvatarSpeaking(true);
  audio.onended = () => {
    if (state.clipAudio === audio) state.clipAudio = null;
    finalizeVoicePlayback();
  };
  audio.onerror = () => {
    if (state.clipAudio === audio) state.clipAudio = null;
    finalizeVoicePlayback();
  };
  audio.play().catch(() => {
    if (state.clipAudio === audio) state.clipAudio = null;
    finalizeVoicePlayback();
  });
  return true;
}

function playPersonalClip(text, options = {}) {
  const key = voiceClipKeyForText(text);
  const clipUrl = state.personalVoiceClips[key] || state.personalVoiceClips.generic;
  return playClipUrl(clipUrl, options);
}

function nextWelcomeVoiceKey() {
  const hasMale = Boolean(state.personalVoiceClips.welcome_male);
  const hasFemale = Boolean(state.personalVoiceClips.welcome_female);
  if (hasMale && hasFemale) {
    const previous = loadPreference("numera_welcome_voice_variant", "female");
    const next = previous === "male" ? "female" : "male";
    savePreference("numera_welcome_voice_variant", next);
    return next === "male" ? "welcome_male" : "welcome_female";
  }
  if (hasFemale) return "welcome_female";
  if (hasMale) return "welcome_male";
  if (state.personalVoiceClips.welcome) return "welcome";
  return "generic";
}

function playPersonalWelcomeIntroClip(options = {}) {
  if (!hasPersonalVoiceClips()) return false;
  const key = nextWelcomeVoiceKey();
  const clipUrl = state.personalVoiceClips[key] || "";
  return playClipUrl(clipUrl, options);
}

function voiceScore(voice) {
  const name = (voice.name || "").toLowerCase();
  const lang = (voice.lang || "").toLowerCase();
  let score = 0;
  if (lang.includes("en-ca")) score += 30;
  else if (lang.includes("en-us")) score += 24;
  else if (lang.includes("en")) score += 10;
  if (lang.includes("en-gb")) score -= 16;
  if (lang.includes("en-au") || lang.includes("en-in")) score -= 6;
  if (/uk|british|england|scotland|irish/.test(name)) score -= 12;
  if (/canada|canadian/.test(name)) score += 8;
  if (/us|american/.test(name)) score += 4;
  if (/neural|natural|premium|enhanced|siri|google|eloquence/.test(name)) score += 5;
  if (/female|woman|samantha|victoria|zira|karen|ava|allison|aria|jenny|olivia|heather|emma/.test(name)) score += 6;
  if (/compact|espeak|robot/.test(name)) score -= 8;
  return score;
}

function findTeacherVoice() {
  if (!supportsSpeechSynthesis()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  if (state.selectedVoiceURI && state.selectedVoiceURI !== "auto") {
    const selected = voices.find((voice) => voice.voiceURI === state.selectedVoiceURI);
    if (selected) return selected;
  }
  const englishVoices = voices.filter((voice) => /^en/i.test(voice.lang || ""));
  const pool = englishVoices.length ? englishVoices : voices;
  return [...pool].sort((a, b) => voiceScore(b) - voiceScore(a))[0] || pool[0];
}

function applyVoiceMode(value) {
  const mode = String(value || "auto");
  if (mode === "mute") {
    stopVoicePlayback();
    state.voiceMode = "mute";
    state.selectedVoiceURI = "auto";
    savePreference("numera_voice_mode", "mute");
    savePreference("numera_voice_uri", "auto");
    setPersonalVoiceStatus("Voice is muted.");
    return;
  }
  if (mode === "personal") {
    state.voiceMode = "personal";
    state.selectedVoiceURI = "auto";
    if (!hasPersonalVoiceClips()) {
      setPersonalVoiceStatus("Upload personal clips first to use personal voice mode.", true);
      state.voiceMode = "auto";
      if (ui.voiceModeSelect) ui.voiceModeSelect.value = "auto";
    } else {
      savePreference("numera_voice_mode", "personal");
      savePreference("numera_voice_uri", "auto");
      setPersonalVoiceStatus("Personal Numera voice is active.");
    }
    return;
  }
  if (mode.startsWith("uri::")) {
    if (!supportsSpeechSynthesis()) {
      state.voiceMode = "auto";
      state.selectedVoiceURI = "auto";
      savePreference("numera_voice_mode", "auto");
      savePreference("numera_voice_uri", "auto");
      setPersonalVoiceStatus("Device speech is unavailable on this browser.", true);
      return;
    }
    state.voiceMode = "auto";
    state.selectedVoiceURI = mode.replace("uri::", "");
    savePreference("numera_voice_mode", "auto");
    savePreference("numera_voice_uri", state.selectedVoiceURI);
    setPersonalVoiceStatus("Using selected device voice.");
    return;
  }
  state.voiceMode = "auto";
  state.selectedVoiceURI = "auto";
  savePreference("numera_voice_mode", "auto");
  savePreference("numera_voice_uri", "auto");
  if (!supportsSpeechSynthesis()) {
    setPersonalVoiceStatus("Device speech voice is not available. Use text-only or upload personal clips.", true);
  } else {
    setPersonalVoiceStatus("Auto voice is active.");
  }
}

function populateVoiceSelector() {
  if (!ui.voiceModeSelect) return;
  const saved = ui.voiceModeSelect.value || (state.selectedVoiceURI !== "auto" ? `uri::${state.selectedVoiceURI}` : state.voiceMode);
  const base = [
    { value: "auto", label: "Auto voice (recommended)" },
    { value: "mute", label: "Mute voice" },
    { value: "personal", label: "Personal Numera clips" }
  ];

  ui.voiceModeSelect.innerHTML = base
    .map((item) => {
      const disabled = item.value === "personal" && !hasPersonalVoiceClips() ? " disabled" : "";
      return `<option value="${item.value}"${disabled}>${item.label}</option>`;
    })
    .join("");

  if (supportsSpeechSynthesis()) {
    const voices = window.speechSynthesis.getVoices().filter((voice) => /^en/i.test(voice.lang || ""));
    voices
      .sort((a, b) => voiceScore(b) - voiceScore(a))
      .slice(0, 12)
      .forEach((voice) => {
        const option = document.createElement("option");
        option.value = `uri::${voice.voiceURI}`;
        option.textContent = `Device voice: ${voice.name} (${voice.lang})`;
        ui.voiceModeSelect.appendChild(option);
      });
  }

  const availableValues = Array.from(ui.voiceModeSelect.options).map((option) => option.value);
  ui.voiceModeSelect.value = availableValues.includes(saved) ? saved : state.voiceMode;
  applyVoiceMode(ui.voiceModeSelect.value);
}

function loadPersonalVoiceFiles(fileList) {
  const files = Array.from(fileList || []);
  if (!files.length) {
    setPersonalVoiceStatus("No audio files selected.", true);
    return;
  }

  const loaded = [];
  files.forEach((file) => {
    const key = clipKeyFromFilename(file.name);
    if (!key) return;
    if (state.personalVoiceClips[key]) {
      try {
        URL.revokeObjectURL(state.personalVoiceClips[key]);
      } catch (_) {}
    }
    state.personalVoiceClips[key] = URL.createObjectURL(file);
    persistPersonalVoiceClip(key, file);
    loaded.push(key);
  });

  if (!loaded.length) {
    setPersonalVoiceStatus("No valid clip names found. Use names like welcome-male, welcome-female, correct, retry, hint, coach, test.", true);
    return;
  }

  const uniqueLoaded = [...new Set(loaded)];
  const hasWelcomeMale = Boolean(state.personalVoiceClips.welcome_male);
  const hasWelcomeFemale = Boolean(state.personalVoiceClips.welcome_female);
  const alternatingNote = hasWelcomeMale && hasWelcomeFemale ? " Welcome intro will alternate male and female clips." : "";
  setPersonalVoiceStatus(`Loaded clips: ${uniqueLoaded.join(", ")}.${alternatingNote}`);
  populateVoiceSelector();
  state.voiceMode = "personal";
  if (ui.voiceModeSelect) {
    ui.voiceModeSelect.value = "personal";
  }
  applyVoiceMode("personal");
}

function speakFeedback(rawText, options = {}) {
  const config = options && typeof options === "object" ? options : {};
  const interrupt = config.interrupt !== false;
  const queueIfBusy = Boolean(config.queueIfBusy);
  const source = String(config.source || "").trim();
  const dedupeMs = Number.isFinite(Number(config.dedupeMs)) ? clamp(Math.round(Number(config.dedupeMs)), 120, 3500) : 260;

  if (state.voiceMode === "mute") {
    setAvatarSpeaking(false);
    if (queueIfBusy) clearPendingVoiceRequest(source);
    return;
  }
  const text = speechReadyText(rawText || ui.feedbackBox.textContent || "Keep going.");
  if (!text) {
    setAvatarSpeaking(false);
    return;
  }

  const now = Date.now();
  if (state.voiceLastText === text && now - state.voiceLastAt < dedupeMs) return;

  if (!interrupt && isVoicePlaying()) {
    if (queueIfBusy) {
      state.pendingVoiceRequest = {
        text,
        source,
        options: { interrupt: false, queueIfBusy: false, dedupeMs, source }
      };
    }
    return;
  }

  if (interrupt) stopVoicePlayback();
  else if (isVoicePlaying()) return;

  state.voiceLastText = text;
  state.voiceLastAt = now;

  if (state.voiceMode === "personal" && playPersonalClip(text, { clearQueuedRequests: interrupt })) return;

  if (!supportsSpeechSynthesis()) {
    finalizeVoicePlayback();
    return;
  }

  const utter = new SpeechSynthesisUtterance(text);
  const voice = findTeacherVoice();
  if (voice) utter.voice = voice;
  utter.lang = "en-CA";
  utter.rate = 0.95;
  utter.pitch = 1.03;
  utter.volume = 1;
  utter.onstart = () => setAvatarSpeaking(true);
  utter.onend = () => finalizeVoicePlayback();
  utter.onerror = () => finalizeVoicePlayback();
  setAvatarSpeaking(true);
  try {
    window.speechSynthesis.speak(utter);
  } catch (_) {
    finalizeVoicePlayback();
  }
}

function speakWelcomeIntro() {
  const student = String(state.studentName || "Student").trim() || "Student";
  const welcomeLine = `Welcome to ${appName}, ${student}. Your personalized learning session is ready.`;
  if (state.voiceMode === "mute") return welcomeLine;
  if (playPersonalWelcomeIntroClip()) return welcomeLine;
  if (hasPersonalVoiceClips()) {
    setPersonalVoiceStatus("Welcome clip not found. Using device voice for intro.", true);
  }
  speakFeedback(welcomeLine);
  return welcomeLine;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function createChoiceSet(correct, distractors) {
  const correctText = toText(correct).trim();
  const distractorPool = uniqueValues((distractors || []).map((item) => toText(item).trim()))
    .filter((item) => item && normalize(item) !== normalize(correctText));
  const selectedDistractors = shuffle(distractorPool).slice(0, 3);
  const options = shuffle([correctText, ...selectedDistractors]);
  return uniqueValues(options);
}

function generatePatQuestion(grade, strand, number, options = {}) {
  if (grade === 6) return generateGrade6PatQuestion(strand, number);
  if (grade === 9) return generateGrade9PatQuestion(strand, number);
  return generateGrade12DiplomaQuestion(options.course || state.patCourse || "30-1", strand, number);
}

function nCr(n, r) {
  const top = Number(n);
  const choose = Number(r);
  if (!Number.isFinite(top) || !Number.isFinite(choose) || choose < 0 || top < choose) return 0;
  const k = Math.min(choose, top - choose);
  if (k === 0) return 1;
  let numerator = 1;
  let denominator = 1;
  for (let i = 1; i <= k; i += 1) {
    numerator *= top - (k - i);
    denominator *= i;
  }
  return Math.round(numerator / denominator);
}

function generateGrade12DiplomaQuestion(course, strand, number) {
  const stream = String(course || "30-1");
  const wording = `Use the following information to answer question ${number}.`;

  if (stream === "30-2") {
    if (strand === "Number Operations and Reasoning") {
      if (Math.random() < 0.5) {
        const principal = randInt(1200, 8000);
        const rate = pickOne([2.5, 3, 3.5, 4, 4.5, 5]);
        const years = randInt(2, 5);
        const amount = Number(principal * (1 + rate / 100) ** years).toFixed(2);
        return {
          number,
          strand,
          type: "NR",
          outcome: "30-2-NR",
          stem: `${wording} ${principal} dollars is invested at ${rate}% compounded annually for ${years} years. Enter the final amount to the nearest cent.`,
          answer: amount,
          steps: [
            "Use A = P(1 + r)^t.",
            `Substitute P=${principal}, r=${rate / 100}, t=${years}.`,
            `A = ${amount}.`
          ]
        };
      }

      const original = randInt(80, 240);
      const discount = pickOne([10, 15, 20, 25, 30]);
      const sale = Number(original * (1 - discount / 100)).toFixed(2);
      return {
        number,
        strand,
        type: "NR",
        outcome: "30-2-NR",
        stem: `${wording} A jacket costs $${original}. It is discounted by ${discount}%. Enter the sale price to the nearest cent.`,
        answer: sale,
        steps: ["Find discount amount.", "Subtract discount from original price.", `Sale price = ${sale}.`]
      };
    }

    if (strand === "Relations and Functions") {
      if (Math.random() < 0.5) {
        const x1 = randInt(-4, 2);
        const x2 = randInt(3, 8);
        const m = randInt(2, 6) * pickOne([1, -1]);
        const b = randInt(-7, 7);
        const y1 = m * x1 + b;
        const y2 = m * x2 + b;
        return {
          number,
          strand,
          type: "NR",
          outcome: "30-2-RF",
          stem: `${wording} A linear relation passes through (${x1}, ${y1}) and (${x2}, ${y2}). Enter the slope.`,
          answer: String(m),
          steps: ["Use slope formula m = (y2 - y1)/(x2 - x1).", `Compute m = (${y2} - ${y1})/(${x2} - ${x1}).`, `m = ${m}.`]
        };
      }

      const m = randInt(1, 5) * pickOne([1, -1]);
      const b = randInt(-9, 9);
      const correct = `y = ${m}x ${b >= 0 ? "+" : "-"} ${Math.abs(b)}`;
      const choices = createChoiceSet(correct, [
        `y = ${m + 1}x ${b >= 0 ? "+" : "-"} ${Math.abs(b)}`,
        `y = ${m}x ${b >= 0 ? "-" : "+"} ${Math.abs(b)}`,
        `y = ${Math.abs(m)}x ${b >= 0 ? "+" : "-"} ${Math.abs(b + 1)}`
      ]);
      return {
        number,
        strand,
        type: "MC",
        outcome: "30-2-RF",
        stem: `${wording} Which equation has slope ${m} and y-intercept ${b}?`,
        choices,
        answer: correct,
        steps: ["Use slope-intercept form y = mx + b.", `Substitute m=${m} and b=${b}.`, `Equation: ${correct}.`]
      };
    }

    if (strand === "Trigonometry and Geometry") {
      if (Math.random() < 0.5) {
        const a = randInt(6, 16);
        const b = randInt(8, 20);
        const c = Number(Math.sqrt(a * a + b * b)).toFixed(1);
        return {
          number,
          strand,
          type: "NR",
          outcome: "30-2-TG",
          stem: `${wording} A right triangle has legs ${a} and ${b}. Enter the hypotenuse to the nearest tenth.`,
          answer: c,
          steps: ["Use a^2 + b^2 = c^2.", `c = sqrt(${a * a} + ${b * b}).`, `c = ${c}.`]
        };
      }

      const opposite = randInt(4, 15);
      const adjacent = randInt(4, 15);
      const angle = Math.round((Math.atan(opposite / adjacent) * 180) / Math.PI);
      return {
        number,
        strand,
        type: "NR",
        outcome: "30-2-TG",
        stem: `${wording} In a right triangle, opposite side = ${opposite} and adjacent side = ${adjacent}. Enter the acute angle (nearest degree).`,
        answer: String(angle),
        steps: ["Use tan(theta) = opposite/adjacent.", `theta = arctan(${opposite}/${adjacent}).`, `theta ≈ ${angle} degrees.`]
      };
    }

    const pA = pickOne([0.2, 0.25, 0.3, 0.35, 0.4]);
    const pB = pickOne([0.1, 0.15, 0.2, 0.25, 0.3]);
    const payoutA = randInt(10, 30);
    const payoutB = randInt(35, 80);
    const expected = Number(pA * payoutA + pB * payoutB).toFixed(2);
    return {
      number,
      strand,
      type: "NR",
      outcome: "30-2-SP",
      stem: `${wording} A game pays $${payoutA} with probability ${pA} and $${payoutB} with probability ${pB}. Enter the expected value to the nearest cent.`,
      answer: expected,
      steps: ["Expected value = sum of (value x probability).", `E = ${pA}(${payoutA}) + ${pB}(${payoutB}).`, `E = ${expected}.`]
    };
  }

  if (strand === "Algebra and Number") {
    if (Math.random() < 0.5) {
      const x = randInt(2, 6);
      const rhs = 2 ** (x + 1);
      return {
        number,
        strand,
        type: "NR",
        outcome: "30-1-AN",
        stem: `${wording} Solve for x: 2^(x + 1) = ${rhs}.`,
        answer: String(x),
        steps: ["Write both sides with base 2.", `2^(x + 1) = 2^${x + 1}.`, `x = ${x}.`]
      };
    }

    const base = randInt(2, 6);
    const power = randInt(2, 5);
    const choices = createChoiceSet(String(power), [String(power + 1), String(Math.max(1, power - 1)), String(base)]);
    return {
      number,
      strand,
      type: "MC",
      outcome: "30-1-AN",
      stem: `${wording} Evaluate log_${base}(${base}^${power}).`,
      choices,
      answer: String(power),
      steps: ["Use log_b(b^x) = x.", "Base and exponent match.", `Value = ${power}.`]
    };
  }

  if (strand === "Functions and Transformations") {
    if (Math.random() < 0.5) {
      const m = randInt(2, 7) * pickOne([1, -1]);
      const b = randInt(-8, 8);
      const xValue = randInt(-4, 6);
      const yValue = m * xValue + b;
      return {
        number,
        strand,
        type: "NR",
        outcome: "30-1-FT",
        stem: `${wording} Let f(x) = ${m}x ${b >= 0 ? "+" : "-"} ${Math.abs(b)}. Enter f(${xValue}).`,
        answer: String(yValue),
        steps: ["Substitute x into the function.", `f(${xValue}) = ${m}(${xValue}) ${b >= 0 ? "+" : "-"} ${Math.abs(b)}.`, `f(${xValue}) = ${yValue}.`]
      };
    }

    const h = randInt(-4, 4);
    const k = randInt(-7, 7);
    const correct = `(${h}, ${k})`;
    const choices = createChoiceSet(correct, [
      `(${k}, ${h})`,
      `(${h + 1}, ${k})`,
      `(${h}, ${k - 1})`
    ]);
    return {
      number,
      strand,
      type: "MC",
      outcome: "30-1-FT",
      stem: `${wording} Find the vertex of y = (x - ${h})^2 + ${k}.`,
      choices,
      answer: correct,
      steps: ["Vertex form is y = (x - h)^2 + k.", `Read h and k directly.`, `Vertex = ${correct}.`]
    };
  }

  if (strand === "Trigonometry") {
    if (Math.random() < 0.5) {
      const hyp = randInt(10, 25);
      const angle = randInt(20, 65);
      const opposite = Number(hyp * Math.sin((angle * Math.PI) / 180)).toFixed(1);
      return {
        number,
        strand,
        type: "NR",
        outcome: "30-1-TR",
        stem: `${wording} In a right triangle, hypotenuse = ${hyp} and angle = ${angle} degrees. Enter the opposite side to the nearest tenth.`,
        answer: opposite,
        steps: ["Use sin(theta) = opposite/hypotenuse.", `opposite = ${hyp}sin(${angle} degrees).`, `opposite ≈ ${opposite}.`]
      };
    }

    const a = randInt(7, 16);
    const b = randInt(7, 16);
    const angleC = randInt(35, 120);
    const c = Number(Math.sqrt(a * a + b * b - 2 * a * b * Math.cos((angleC * Math.PI) / 180))).toFixed(1);
    return {
      number,
      strand,
      type: "NR",
      outcome: "30-1-TR",
      stem: `${wording} Two sides of a triangle are ${a} and ${b} with included angle ${angleC} degrees. Enter the third side to the nearest tenth.`,
      answer: c,
      steps: ["Use cosine law c^2 = a^2 + b^2 - 2ab cos(C).", "Substitute known values.", `c ≈ ${c}.`]
    };
  }

  if (Math.random() < 0.5) {
    const n = randInt(9, 14);
    const r = randInt(2, 4);
    const combinations = nCr(n, r);
    return {
      number,
      strand,
      type: "NR",
      outcome: "30-1-SP",
      stem: `${wording} A committee of ${r} is chosen from ${n} students. Enter the number of different committees.`,
      answer: String(combinations),
      steps: ["Use combinations nCr.", `Compute ${n}C${r}.`, `Result = ${combinations}.`]
    };
  }

  const mean = randInt(58, 86);
  const sd = pickOne([4, 5, 6, 7, 8]);
  const value = mean + pickOne([-2, -1, 1, 2]) * sd;
  const z = Number((value - mean) / sd).toFixed(1);
  return {
    number,
    strand,
    type: "NR",
    outcome: "30-1-SP",
    stem: `${wording} A data value is ${value}, with mean ${mean} and standard deviation ${sd}. Enter the z-score to one decimal place.`,
    answer: z,
    steps: ["Use z = (x - mean) / standard deviation.", `z = (${value} - ${mean}) / ${sd}.`, `z = ${z}.`]
  };
}

function generateGrade6PatQuestion(strand, number) {
  const wording = `Use the information below to answer question ${number}.`;

  if (strand === "Number") {
    if (Math.random() < 0.5) {
      const denominator = pickOne([4, 5, 8, 10, 12]);
      const numerator = randInt(1, denominator - 1);
      const simplified = simplifyFraction(numerator, denominator);
      const choices = createChoiceSet(simplified, [
        `${numerator + 1}/${denominator}`,
        `${Math.max(1, numerator - 1)}/${denominator}`,
        `${numerator}/${Math.max(2, denominator - 1)}`
      ]);
      return {
        number,
        strand,
        type: "MC",
        outcome: "6-N1",
        stem: `${wording} A model shows ${numerator} shaded parts out of ${denominator} equal parts. Which fraction is equivalent in simplest form?`,
        choices,
        answer: simplified,
        steps: ["Write the shaded fraction.", "Reduce by common factors.", `Simplest form is ${simplified}.`]
      };
    }

    const a = randInt(120, 450);
    const b = randInt(25, 180);
    return {
      number,
      strand,
      type: "NR",
      outcome: "6-N1",
      stem: `${wording} A student solved ${a} - ${b}. Enter the numerical response.`,
      answer: String(a - b),
      steps: ["Line up place values.", "Subtract with regrouping if needed.", `Result: ${a - b}.`]
    };
  }

  if (strand === "Algebra") {
    if (Math.random() < 0.5) {
      const x = randInt(2, 20);
      const add = randInt(3, 12);
      const rhs = x + add;
      return {
        number,
        strand,
        type: "NR",
        outcome: "6-A2",
        stem: `${wording} Solve for x: x + ${add} = ${rhs}.`,
        answer: String(x),
        steps: ["Subtract on both sides.", `x = ${rhs} - ${add}.`, `x = ${x}.`]
      };
    }

    const n = randInt(3, 10);
    const rule = randInt(2, 6);
    const start = randInt(1, 8);
    const term = rule * n + start;
    const correct = `${rule}n + ${start}`;
    const choices = createChoiceSet(correct, [`${rule}n - ${start}`, `${start}n + ${rule}`, `${rule + 1}n + ${start}`]);
    return {
      number,
      strand,
      type: "MC",
      outcome: "6-A1",
      stem: `${wording} A pattern starts at ${start} and increases by ${rule} each step. Which expression gives term n?`,
      choices,
      answer: correct,
      steps: ["Find constant change.", "Use linear form change*n + start.", `Expression: ${correct}.`],
      sample: term
    };
  }

  if (strand === "Geometry and Measurement") {
    if (Math.random() < 0.5) {
      const length = randInt(4, 16);
      const width = randInt(3, 14);
      return {
        number,
        strand,
        type: "NR",
        outcome: "6-M1",
        stem: `${wording} A rectangle has length ${length} cm and width ${width} cm. What is its area in cm^2?`,
        answer: String(length * width),
        steps: ["Area = length x width.", `${length} x ${width}.`, `Area = ${length * width} cm^2.`]
      };
    }

    const l = randInt(2, 8);
    const w = randInt(2, 8);
    const h = randInt(2, 8);
    return {
      number,
      strand,
      type: "NR",
      outcome: "6-M1",
      stem: `${wording} A rectangular prism is ${l} cm by ${w} cm by ${h} cm. Enter its volume in cm^3.`,
      answer: String(l * w * h),
      steps: ["Volume = l x w x h.", `${l} x ${w} x ${h}.`, `Volume = ${l * w * h} cm^3.`]
    };
  }

  const red = randInt(2, 8);
  const blue = randInt(2, 8);
  const green = randInt(2, 8);
  const total = red + blue + green;
  const correctFraction = simplifyFraction(red, total);
  const choices = createChoiceSet(correctFraction, [`${blue}/${total}`, `${green}/${total}`, `${Math.max(1, red - 1)}/${total}`]);

  if (Math.random() < 0.5) {
    return {
      number,
      strand,
      type: "MC",
      outcome: "6-SP1",
      stem: `${wording} A bag has ${red} red, ${blue} blue, and ${green} green marbles. What is the probability of selecting a red marble?`,
      choices,
      answer: correctFraction,
      steps: ["Count favorable outcomes.", "Count total outcomes.", `Probability = ${red}/${total} = ${correctFraction}.`]
    };
  }

  const values = [randInt(4, 18), randInt(4, 18), randInt(4, 18), randInt(4, 18)];
  const mean = Number(values.reduce((sum, val) => sum + val, 0) / values.length).toFixed(1);
  return {
    number,
    strand,
    type: "NR",
    outcome: "6-SP1",
    stem: `${wording} The data values are ${values.join(", ")}. Enter the mean rounded to nearest tenth.`,
    answer: mean,
    steps: ["Add all values.", `Divide by ${values.length}.`, `Mean = ${mean}.`]
  };
}

function generateGrade9PatQuestion(strand, number) {
  const wording = `Use the following information to answer question ${number}.`;

  if (strand === "Number") {
    if (Math.random() < 0.5) {
      const base = randInt(2, 7);
      const power = randInt(2, 4);
      return {
        number,
        strand,
        type: "NR",
        outcome: "9-N1",
        stem: `${wording} Evaluate ${base}^${power}. Enter a numerical response.`,
        answer: String(base ** power),
        steps: ["Write repeated multiplication.", `Multiply ${power} factors of ${base}.`, `Value = ${base ** power}.`]
      };
    }

    const coefficient = randInt(11, 95) / 10;
    const exponent = randInt(3, 6);
    const value = coefficient * 10 ** exponent;
    return {
      number,
      strand,
      type: "NR",
      outcome: "9-N2",
      stem: `${wording} Write ${coefficient} x 10^${exponent} as a standard number.`,
      answer: String(value),
      steps: ["Move the decimal to the right.", `Move ${exponent} places.`, `Standard form = ${value}.`]
    };
  }

  if (strand === "Patterns and Relations") {
    if (Math.random() < 0.5) {
      const x = randInt(2, 15);
      const m = randInt(2, 6);
      const b = randInt(1, 14);
      const rhs = m * x - b;
      return {
        number,
        strand,
        type: "NR",
        outcome: "9-PR2",
        stem: `${wording} Solve ${m}x - ${b} = ${rhs}. Enter x.`,
        answer: String(x),
        steps: ["Add the constant to both sides.", `Divide by ${m}.`, `x = ${x}.`]
      };
    }

    const m = randInt(2, 8);
    const b = randInt(-6, 9);
    const correct = `y = ${m}x ${b >= 0 ? "+" : "-"} ${Math.abs(b)}`;
    const choices = createChoiceSet(correct, [
      `y = ${m + 1}x ${b >= 0 ? "+" : "-"} ${Math.abs(b)}`,
      `y = ${m}x ${b >= 0 ? "-" : "+"} ${Math.abs(b)}`,
      `y = x ${b >= 0 ? "+" : "-"} ${Math.abs(b)}`
    ]);
    return {
      number,
      strand,
      type: "MC",
      outcome: "9-PR1",
      stem: `${wording} A line has slope ${m} and y-intercept ${b}. Which equation represents this relation?`,
      choices,
      answer: correct,
      steps: ["Use y = mx + b.", "Substitute slope and intercept.", `Equation: ${correct}.`]
    };
  }

  if (strand === "Shape and Space") {
    if (Math.random() < 0.5) {
      const triples = [
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
        [7, 24, 25]
      ];
      const [a, b, c] = pickOne(triples);
      return {
        number,
        strand,
        type: "NR",
        outcome: "9-SS1",
        stem: `${wording} A right triangle has side lengths ${a} and ${b}. Enter the hypotenuse.`,
        answer: String(c),
        steps: ["Use a^2 + b^2 = c^2.", `Compute c^2 = ${a * a + b * b}.`, `c = ${c}.`]
      };
    }

    const length = randInt(5, 14);
    const width = randInt(4, 12);
    const height = randInt(3, 10);
    const surfaceArea = 2 * (length * width + length * height + width * height);
    return {
      number,
      strand,
      type: "NR",
      outcome: "9-SS1",
      stem: `${wording} A rectangular prism measures ${length} cm, ${width} cm, and ${height} cm. Enter the total surface area in cm^2.`,
      answer: String(surfaceArea),
      steps: ["SA = 2(lw + lh + wh).", `Substitute values.`, `Surface area = ${surfaceArea} cm^2.`]
    };
  }

  if (Math.random() < 0.5) {
    const red = randInt(2, 6);
    const blue = randInt(2, 6);
    const green = randInt(2, 6);
    const total = red + blue + green;
    const noRed = simplifyFraction(total - red, total);
    return {
      number,
      strand,
      type: "MC",
      outcome: "9-SP1",
      stem: `${wording} A bag contains ${red} red, ${blue} blue, and ${green} green tokens. Which probability represents selecting a token that is not red?`,
      choices: createChoiceSet(noRed, [simplifyFraction(red, total), simplifyFraction(blue, total), simplifyFraction(green, total)]),
      answer: noRed,
      steps: ["Not red means blue or green.", "Add non-red outcomes over total.", `Probability = ${noRed}.`]
    };
  }

  const values = [randInt(40, 90), randInt(40, 90), randInt(40, 90), randInt(40, 90), randInt(40, 90)];
  const mean = Number(values.reduce((sum, val) => sum + val, 0) / values.length).toFixed(1);
  return {
    number,
    strand,
    type: "NR",
    outcome: "9-SP1",
    stem: `${wording} Test scores are ${values.join(", ")}. Enter the mean score rounded to nearest tenth.`,
    answer: mean,
    steps: ["Add all values.", `Divide by ${values.length}.`, `Mean = ${mean}.`]
  };
}

function examScopeLabel(grade, course = state.patCourse) {
  if (Number(grade) === 12) return `Grade 12 Diploma (${course})`;
  return `Grade ${grade} PAT`;
}

function updatePatLabControls() {
  const isDiploma = Number(state.patGrade) === 12;
  if (ui.diplomaCourseSelect) {
    ui.diplomaCourseSelect.classList.toggle("hidden", !isDiploma);
    ui.diplomaCourseSelect.value = state.patCourse || "30-1";
  }
  if (ui.diplomaCourseLabel) {
    ui.diplomaCourseLabel.classList.toggle("hidden", !isDiploma);
  }
  if (ui.generatePatBtn) {
    ui.generatePatBtn.textContent = isDiploma ? "Generate Diploma Set" : "Generate PAT Set";
  }
}

function generatePatSet(grade, options = {}) {
  state.patGrade = Number(grade || state.patGrade || 6);
  const course = String(options.course || state.patCourse || "30-1");
  state.patCourse = course === "30-2" ? "30-2" : "30-1";
  updatePatLabControls();

  const strands =
    state.patGrade === 6
      ? [
          { strand: "Number", count: 3 },
          { strand: "Algebra", count: 3 },
          { strand: "Geometry and Measurement", count: 3 },
          { strand: "Statistics and Probability", count: 3 }
        ]
      : state.patGrade === 9
        ? [
            { strand: "Number", count: 3 },
            { strand: "Patterns and Relations", count: 3 },
            { strand: "Shape and Space", count: 3 },
            { strand: "Statistics and Probability", count: 3 }
          ]
        : state.patCourse === "30-2"
          ? [
              { strand: "Number Operations and Reasoning", count: 3 },
              { strand: "Relations and Functions", count: 3 },
              { strand: "Trigonometry and Geometry", count: 3 },
              { strand: "Statistics and Probability", count: 3 }
            ]
          : [
              { strand: "Algebra and Number", count: 3 },
              { strand: "Functions and Transformations", count: 3 },
              { strand: "Trigonometry", count: 3 },
              { strand: "Probability and Statistics", count: 3 }
            ];

  let counter = 1;
  const set = [];
  for (const group of strands) {
    for (let i = 0; i < group.count; i += 1) {
      set.push(generatePatQuestion(state.patGrade, group.strand, counter, { course: state.patCourse }));
      counter += 1;
    }
  }

  state.patSet = set;
  state.patShowAnswers = false;
  ui.togglePatAnswersBtn.textContent = "Show Answers";
  ui.patMeta.textContent = `${appName} generated ${set.length} questions for ${examScopeLabel(
    state.patGrade,
    state.patCourse
  )}, modeled on Alberta PAT and Diploma exam wording patterns.`;
  renderPatSet();
}

function renderPatSet() {
  if (!state.patSet.length) {
    ui.patPracticeList.innerHTML = "";
    return;
  }

  ui.patPracticeList.innerHTML = state.patSet
    .map((item) => {
      const choices = item.choices
        ? `<ol class='choice-list'>${item.choices
            .map((choice, index) => `<li><strong>${String.fromCharCode(65 + index)}.</strong> ${escapeHtml(choice)}</li>`)
            .join("")}</ol>`
        : "";

      const answerBox = state.patShowAnswers
        ? `<div class='pat-answer'>Answer: ${escapeHtml(item.answer)}<br/>Steps: ${item.steps.map(escapeHtml).join(" | ")}</div>`
        : "";

      return `
        <article class="pat-item">
          <div class="pat-head">
            <p><strong>Q${item.number}</strong> | ${escapeHtml(item.strand)} | ${escapeHtml(item.outcome)}</p>
            <span class="pat-type">${item.type === "MC" ? "Multiple Choice" : "Numerical Response"}</span>
          </div>
          <p>${escapeHtml(item.stem)}</p>
          ${choices}
          ${answerBox}
        </article>
      `;
    })
    .join("");
}

function renderPatSources() {
  const grade = Number(ui.patGradeSelect.value || state.patGrade || 6);
  state.patGrade = grade;
  const course = ui.diplomaCourseSelect ? ui.diplomaCourseSelect.value || state.patCourse || "30-1" : state.patCourse;
  state.patCourse = course === "30-2" ? "30-2" : "30-1";
  let gradeLinks = [];
  if (grade === 12) {
    const diploma = patSources[12] || {};
    gradeLinks = [...(diploma.common || []), ...((diploma[state.patCourse] || []).slice(0))];
  } else {
    gradeLinks = [...(patSources[grade] || [])];
  }
  const links = [...gradeLinks, ...patSources.shared];
  ui.patSourcesList.innerHTML = links
    .map((link) => `<li><a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label}</a></li>`)
    .join("");
  updatePatLabControls();
}

function initializeUnitTestGradeSelector() {
  if (!ui.unitTestGradeSelect) return;
  ui.unitTestGradeSelect.innerHTML = "";
  gradeLabels.forEach((label, idx) => {
    const option = document.createElement("option");
    option.value = String(idx);
    option.textContent = label === "K" ? "Kindergarten" : `Grade ${label}`;
    ui.unitTestGradeSelect.appendChild(option);
  });
  const startGrade = Number.isFinite(Number(state.unitTestGrade)) ? Number(state.unitTestGrade) : Number(state.grade) || 0;
  ui.unitTestGradeSelect.value = String(clamp(startGrade, 0, gradeLabels.length - 1));
}

function clearUnitTestSet(message = "") {
  state.unitTestSet = [];
  state.unitTestShowAnswers = false;
  if (ui.toggleUnitTestAnswersBtn) ui.toggleUnitTestAnswersBtn.textContent = "Show Answers";
  if (ui.unitTestMeta && message) ui.unitTestMeta.textContent = message;
  renderUnitTestSet();
}

function renderUnitTestFilters() {
  if (!ui.unitTestGradeSelect || !ui.unitTestStrandSelect || !ui.unitTestOutcomeSelect) return;
  const grade = clamp(Number(ui.unitTestGradeSelect.value || state.grade || 0), 0, gradeLabels.length - 1);
  state.unitTestGrade = grade;
  const outcomes = getOutcomesForGrade(grade);
  const strands = [...new Set(outcomes.map((outcome) => outcome.strand))].sort();

  if (state.unitTestStrand !== "all" && !strands.includes(state.unitTestStrand)) state.unitTestStrand = "all";
  ui.unitTestStrandSelect.innerHTML = [`<option value="all">All Strands</option>`, ...strands.map((strand) => `<option value="${strand}">${strand}</option>`)].join("");
  ui.unitTestStrandSelect.value = state.unitTestStrand;

  const outcomesForSelection =
    state.unitTestStrand === "all" ? outcomes : outcomes.filter((outcome) => outcome.strand === state.unitTestStrand);

  const grouped = {};
  outcomesForSelection.forEach((outcome) => {
    if (!grouped[outcome.strand]) grouped[outcome.strand] = [];
    grouped[outcome.strand].push(outcome);
  });
  if (state.unitTestOutcome !== "all" && !outcomesForSelection.some((outcome) => outcome.id === state.unitTestOutcome)) {
    state.unitTestOutcome = "all";
  }

  const allOutcomeLabel = state.unitTestStrand === "all" ? "All Outcomes" : `All Outcomes in ${state.unitTestStrand}`;
  const options = [`<option value="all">${allOutcomeLabel}</option>`];
  Object.keys(grouped)
    .sort()
    .forEach((strand) => {
      options.push(`<optgroup label="${strand}">`);
      grouped[strand].forEach((outcome) => {
        options.push(`<option value="${outcome.id}">${escapeHtml(outcomeOptionLabel(outcome, 64))}</option>`);
      });
      options.push("</optgroup>");
    });
  ui.unitTestOutcomeSelect.innerHTML = options.join("");
  ui.unitTestOutcomeSelect.value = state.unitTestOutcome;
}

function unitTestScopeLabel() {
  if (state.unitTestOutcome !== "all") return `Outcome ${state.unitTestOutcome}`;
  if (state.unitTestStrand !== "all") return `Strand ${state.unitTestStrand}`;
  return "All strands";
}

function generateUnitTestSet() {
  if (!ui.unitTestGradeSelect || !ui.unitTestStrandSelect || !ui.unitTestOutcomeSelect) return;
  state.unitTestGrade = clamp(Number(ui.unitTestGradeSelect.value || state.grade || 0), 0, gradeLabels.length - 1);
  state.unitTestStrand = ui.unitTestStrandSelect.value || "all";
  state.unitTestOutcome = ui.unitTestOutcomeSelect.value || "all";
  renderUnitTestFilters();

  const templates = questionTemplates.filter((template) => {
    if (template.grade !== state.unitTestGrade) return false;
    if (state.unitTestStrand !== "all" && template.strand !== state.unitTestStrand) return false;
    if (state.unitTestOutcome !== "all" && template.outcome !== state.unitTestOutcome) return false;
    return true;
  });

  if (!templates.length) {
    clearUnitTestSet("No templates found for this filter. Change strand or outcome and generate again.");
    return;
  }

  const targetCount = state.unitTestOutcome !== "all" ? 8 : state.unitTestStrand !== "all" ? 10 : 12;
  const set = [];
  const seen = new Set();
  let guard = 0;

  while (set.length < targetCount && guard < 700) {
    guard += 1;
    const template = pickOne(templates);
    const variant = buildReleaseReadyVariant(template, { maxAttempts: 20 });
    const key = questionKey(variant);
    if (seen.has(key)) continue;
    seen.add(key);

    const steps = conceptStepBundle(variant)
      .slice(0, 3)
      .map((step) => `${step.title}: ${step.symbolic || step.body}`);
    steps.push(`Precision: ${precisionReminder(variant)}`);

    const choices = Array.isArray(variant.choices) && variant.choices.length >= 2 ? uniqueValues(variant.choices).slice(0, 4) : [];
    set.push({
      number: set.length + 1,
      strand: variant.strand,
      outcome: variant.outcome,
      type: choices.length ? "MC" : "NR",
      stem: displayPromptText(variant),
      visual: variant.pictorial,
      choices,
      answer: String(variant.answer),
      formatLabel: answerFormatSpec(variant).label,
      steps
    });
  }

  state.unitTestSet = set;
  state.unitTestShowAnswers = false;
  if (ui.toggleUnitTestAnswersBtn) ui.toggleUnitTestAnswersBtn.textContent = "Show Answers";

  const gradeText = gradeLabels[state.unitTestGrade] === "K" ? "Kindergarten" : `Grade ${gradeLabels[state.unitTestGrade]}`;
  if (ui.unitTestMeta) {
    ui.unitTestMeta.textContent = `${appName} generated ${set.length} unit-test questions for ${gradeText}. Focus: ${unitTestScopeLabel()}.`;
  }
  renderUnitTestSet();
}

function renderUnitTestSet() {
  if (!ui.unitTestList) return;
  if (!state.unitTestSet.length) {
    ui.unitTestList.innerHTML = "";
    return;
  }

  ui.unitTestList.innerHTML = state.unitTestSet
    .map((item) => {
      const choices = item.choices && item.choices.length
        ? `<ol class='choice-list'>${item.choices
            .map((choice, index) => `<li><strong>${String.fromCharCode(65 + index)}.</strong> ${escapeHtml(choice)}</li>`)
            .join("")}</ol>`
        : "";
      const answerBox = state.unitTestShowAnswers
        ? `<div class='pat-answer'>Answer: ${escapeHtml(item.answer)}<br/>Expected format: ${escapeHtml(item.formatLabel)}<br/>Steps: ${item.steps
            .map(escapeHtml)
            .join(" | ")}</div>`
        : "";
      return `
        <article class="pat-item">
          <div class="pat-head">
            <p><strong>Q${item.number}</strong> | ${escapeHtml(item.strand)} | ${escapeHtml(item.outcome)}</p>
            <span class="pat-type">${item.type === "MC" ? "Multiple Choice" : "Numerical Response"}</span>
          </div>
          <p>${escapeHtml(item.stem)}</p>
          <p class="subtle-text">Visual cue: ${escapeHtml(item.visual)}</p>
          ${choices}
          ${answerBox}
        </article>
      `;
    })
    .join("");
}

function flashcardKindLabel(kind) {
  if (kind === "multiplication") return "multiplication";
  if (kind === "division") return "division";
  if (kind === "addition") return "addition";
  if (kind === "subtraction") return "subtraction";
  return "flash-card";
}

function flashcardOutcomeLabel(kind) {
  if (kind === "multiplication") return "Multiplication Facts 0-12";
  if (kind === "division") return "Division Facts Through 12";
  if (kind === "addition") return "Addition Facts 0-12";
  if (kind === "subtraction") return "Subtraction Facts Through 12";
  return "Flash Card Facts";
}

function flashcardMetaNode(kind) {
  if (kind === "multiplication") return ui.multiplicationMeta;
  if (kind === "division") return ui.divisionMeta;
  if (kind === "addition") return ui.additionMeta;
  if (kind === "subtraction") return ui.subtractionMeta;
  return null;
}

function flashcardPreviewNode(kind) {
  if (kind === "multiplication") return ui.multiplicationFlashcardsPreview;
  if (kind === "division") return ui.divisionFlashcardsPreview;
  if (kind === "addition") return ui.additionFlashcardsPreview;
  if (kind === "subtraction") return ui.subtractionFlashcardsPreview;
  return null;
}

function flashcardStateSet(kind) {
  if (kind === "multiplication") return state.multiplicationFlashcardsSet;
  if (kind === "division") return state.divisionFlashcardsSet;
  if (kind === "addition") return state.additionFlashcardsSet;
  if (kind === "subtraction") return state.subtractionFlashcardsSet;
  return [];
}

function setFlashcardStateSet(kind, set) {
  if (kind === "multiplication") state.multiplicationFlashcardsSet = set;
  if (kind === "division") state.divisionFlashcardsSet = set;
  if (kind === "addition") state.additionFlashcardsSet = set;
  if (kind === "subtraction") state.subtractionFlashcardsSet = set;
}

function buildFlashcardsSet(kind) {
  const rows = [];

  if (kind === "multiplication") {
    for (let left = 0; left <= 12; left += 1) {
      for (let right = 0; right <= 12; right += 1) {
        const answer = left * right;
        rows.push({
          number: rows.length + 1,
          strand: "Number",
          outcome: flashcardOutcomeLabel(kind),
          type: "NR",
          stem: `${left} x ${right} = ?`,
          visual: `${left} groups of ${right}`,
          answer: String(answer),
          formatLabel: "whole number (no decimal point)",
          steps: [`Use repeated addition for ${left} groups of ${right}.`, `${left} x ${right} = ${answer}.`]
        });
      }
    }
  } else if (kind === "division") {
    for (let quotient = 0; quotient <= 12; quotient += 1) {
      for (let divisor = 1; divisor <= 12; divisor += 1) {
        const dividend = quotient * divisor;
        rows.push({
          number: rows.length + 1,
          strand: "Number",
          outcome: flashcardOutcomeLabel(kind),
          type: "NR",
          stem: `${dividend} ÷ ${divisor} = ?`,
          visual: `${dividend} shared into ${divisor} equal groups`,
          answer: String(quotient),
          formatLabel: "whole number (no decimal point)",
          steps: [`Think: ${divisor} x ? = ${dividend}.`, `${dividend} ÷ ${divisor} = ${quotient}.`]
        });
      }
    }
  } else if (kind === "addition") {
    for (let left = 0; left <= 12; left += 1) {
      for (let right = 0; right <= 12; right += 1) {
        const answer = left + right;
        rows.push({
          number: rows.length + 1,
          strand: "Number",
          outcome: flashcardOutcomeLabel(kind),
          type: "NR",
          stem: `${left} + ${right} = ?`,
          visual: `Combine ${left} and ${right}`,
          answer: String(answer),
          formatLabel: "whole number (no decimal point)",
          steps: [`Count on from ${left} by ${right}.`, `${left} + ${right} = ${answer}.`]
        });
      }
    }
  } else if (kind === "subtraction") {
    for (let first = 0; first <= 12; first += 1) {
      for (let second = 0; second <= 12; second += 1) {
        const whole = first + second;
        rows.push({
          number: rows.length + 1,
          strand: "Number",
          outcome: flashcardOutcomeLabel(kind),
          type: "NR",
          stem: `${whole} - ${first} = ?`,
          visual: `Start with ${whole}, take away ${first}`,
          answer: String(second),
          formatLabel: "whole number (no decimal point)",
          steps: [`Use the related addition fact: ${first} + ? = ${whole}.`, `${whole} - ${first} = ${second}.`]
        });
      }
    }
  }

  return shuffle(rows).map((row, index) => ({ ...row, number: index + 1 }));
}

function generateFlashcardsSet(kind) {
  const set = buildFlashcardsSet(kind);
  setFlashcardStateSet(kind, set);
  const metaNode = flashcardMetaNode(kind);
  if (metaNode) {
    metaNode.textContent = `${appName} generated ${set.length} ${flashcardKindLabel(kind)} flash cards.`;
  }
  renderFlashcardsSet(kind);
}

function renderFlashcardsSet(kind) {
  const previewNode = flashcardPreviewNode(kind);
  if (!previewNode) return;
  const set = flashcardStateSet(kind);
  if (!set.length) {
    previewNode.innerHTML = "";
    return;
  }

  const preview = set.slice(0, 12);
  previewNode.innerHTML = preview
    .map((item) => {
      return `
        <article class="pat-item">
          <div class="pat-head">
            <p><strong>Card ${item.number}</strong> | ${escapeHtml(item.outcome)}</p>
            <span class="pat-type">Flash Card</span>
          </div>
          <p>${escapeHtml(item.stem)}</p>
        </article>
      `;
    })
    .join("");
}

function generateMultiplicationFlashcardsSet() {
  generateFlashcardsSet("multiplication");
}

function generateDivisionFlashcardsSet() {
  generateFlashcardsSet("division");
}

function generateAdditionFlashcardsSet() {
  generateFlashcardsSet("addition");
}

function generateSubtractionFlashcardsSet() {
  generateFlashcardsSet("subtraction");
}

function renderMultiplicationFlashcardsSet() {
  renderFlashcardsSet("multiplication");
}

function renderDivisionFlashcardsSet() {
  renderFlashcardsSet("division");
}

function renderAdditionFlashcardsSet() {
  renderFlashcardsSet("addition");
}

function renderSubtractionFlashcardsSet() {
  renderFlashcardsSet("subtraction");
}

function compactGradeLabel(grade) {
  const label = gradeLabels[grade];
  return label === "K" ? "K" : `G${label}`;
}

function fullGradeLabel(grade) {
  const label = gradeLabels[grade];
  return label === "K" ? "Kindergarten" : `Grade ${label}`;
}

function normalizeFinalExamGrades() {
  const cleaned = [...new Set((state.finalExamGrades || []).map((grade) => clamp(Number(grade), 0, gradeLabels.length - 1)))]
    .filter((grade) => Number.isFinite(grade))
    .sort((a, b) => a - b);
  if (!cleaned.length) cleaned.push(clamp(Number(state.grade || 0), 0, gradeLabels.length - 1));
  state.finalExamGrades = cleaned;
}

function outcomesForFinalExamSelection() {
  normalizeFinalExamGrades();
  const rows = [];
  state.finalExamGrades.forEach((grade) => {
    getOutcomesForGrade(grade).forEach((outcome) => {
      rows.push({ ...outcome, grade });
    });
  });
  return rows;
}

function syncFinalExamOutcomeSelection() {
  const available = new Set(outcomesForFinalExamSelection().map((outcome) => outcome.id));
  state.finalExamSelectedOutcomes = (state.finalExamSelectedOutcomes || []).filter((id) => available.has(id));
}

function renderFinalExamGradeToggles() {
  if (!ui.finalExamGradeToggles) return;
  normalizeFinalExamGrades();
  ui.finalExamGradeToggles.innerHTML = gradeLabels
    .map((label, grade) => {
      const active = state.finalExamGrades.includes(grade);
      return `<button type="button" class="final-grade-chip${active ? " active" : ""}" data-grade="${grade}" aria-pressed="${active}">${
        label === "K" ? "K" : `G${label}`
      }</button>`;
    })
    .join("");
}

function renderFinalExamOutcomeChecklist() {
  if (!ui.finalExamOutcomeChecklist) return;
  syncFinalExamOutcomeSelection();
  const outcomes = outcomesForFinalExamSelection();
  if (!outcomes.length) {
    ui.finalExamOutcomeChecklist.innerHTML = "<p class='subtle-text'>No outcomes available for the selected grades.</p>";
    return;
  }

  const sorted = [...outcomes].sort((a, b) => {
    if (a.grade !== b.grade) return a.grade - b.grade;
    if (a.strand !== b.strand) return a.strand.localeCompare(b.strand);
    return a.id.localeCompare(b.id);
  });

  ui.finalExamOutcomeChecklist.innerHTML = sorted
    .map((outcome) => {
      const checked = state.finalExamSelectedOutcomes.includes(outcome.id);
      return `
        <label class="final-outcome-row">
          <input type="checkbox" data-outcome="${outcome.id}" ${checked ? "checked" : ""} />
          <span class="final-outcome-main">
            ${compactGradeLabel(outcome.grade)} | ${outcome.id} | ${outcome.strand}
            <span class="final-outcome-sub">${outcome.desc}</span>
          </span>
        </label>
      `;
    })
    .join("");
}

function clearFinalExamSet(message = "") {
  state.finalExamSet = [];
  state.finalExamShowAnswers = false;
  if (ui.toggleFinalExamAnswersBtn) ui.toggleFinalExamAnswersBtn.textContent = "Show Answers";
  if (ui.finalExamMeta && message) ui.finalExamMeta.textContent = message;
  renderFinalExamSet();
}

function finalExamGradeSummary() {
  normalizeFinalExamGrades();
  if (!state.finalExamGrades.length) return "";
  if (state.finalExamGrades.length <= 4) {
    return state.finalExamGrades.map((grade) => compactGradeLabel(grade)).join(", ");
  }
  return `${state.finalExamGrades.length} grades`;
}

function generateFinalExamSet() {
  normalizeFinalExamGrades();
  syncFinalExamOutcomeSelection();
  if (!state.finalExamSelectedOutcomes.length) {
    clearFinalExamSet("Select at least one outcome checkbox to generate a cumulative final exam.");
    return;
  }

  const templates = questionTemplates.filter(
    (template) =>
      state.finalExamGrades.includes(template.grade) && state.finalExamSelectedOutcomes.includes(template.outcome)
  );
  if (!templates.length) {
    clearFinalExamSet("No question templates found for the selected outcomes.");
    return;
  }

  const set = [];
  const seen = new Set();
  const outcomes = [...state.finalExamSelectedOutcomes];
  const perOutcome = outcomes.length <= 8 ? 2 : 1;
  const targetCount = clamp(Math.max(12, outcomes.length * 2), 12, 36);

  outcomes.forEach((outcomeId) => {
    const outcomeTemplates = templates.filter((template) => template.outcome === outcomeId);
    let built = 0;
    let guard = 0;
    while (built < perOutcome && guard < 140) {
      guard += 1;
      const variant = buildReleaseReadyVariant(pickOne(outcomeTemplates), { maxAttempts: 20 });
      const key = questionKey(variant);
      if (seen.has(key)) continue;
      seen.add(key);
      const steps = conceptStepBundle(variant)
        .slice(0, 3)
        .map((step) => `${step.title}: ${step.symbolic || step.body}`);
      steps.push(`Precision: ${precisionReminder(variant)}`);
      const choices = Array.isArray(variant.choices) && variant.choices.length >= 2 ? uniqueValues(variant.choices).slice(0, 4) : [];
      set.push({
        number: set.length + 1,
        grade: variant.grade,
        strand: variant.strand,
        outcome: variant.outcome,
        type: choices.length ? "MC" : "NR",
        stem: displayPromptText(variant),
        visual: variant.pictorial,
        choices,
        answer: String(variant.answer),
        formatLabel: answerFormatSpec(variant).label,
        steps
      });
      built += 1;
    }
  });

  let fillerGuard = 0;
  while (set.length < targetCount && fillerGuard < 1000) {
    fillerGuard += 1;
    const variant = buildReleaseReadyVariant(pickOne(templates), { maxAttempts: 20 });
    const key = questionKey(variant);
    if (seen.has(key)) continue;
    seen.add(key);
    const steps = conceptStepBundle(variant)
      .slice(0, 3)
      .map((step) => `${step.title}: ${step.symbolic || step.body}`);
    steps.push(`Precision: ${precisionReminder(variant)}`);
    const choices = Array.isArray(variant.choices) && variant.choices.length >= 2 ? uniqueValues(variant.choices).slice(0, 4) : [];
    set.push({
      number: set.length + 1,
      grade: variant.grade,
      strand: variant.strand,
      outcome: variant.outcome,
      type: choices.length ? "MC" : "NR",
      stem: displayPromptText(variant),
      visual: variant.pictorial,
      choices,
      answer: String(variant.answer),
      formatLabel: answerFormatSpec(variant).label,
      steps
    });
  }

  state.finalExamSet = set;
  state.finalExamShowAnswers = false;
  if (ui.toggleFinalExamAnswersBtn) ui.toggleFinalExamAnswersBtn.textContent = "Show Answers";
  if (ui.finalExamMeta) {
    ui.finalExamMeta.textContent = `${appName} generated a ${set.length}-question cumulative final exam. Grades: ${finalExamGradeSummary()}. Outcomes selected: ${state.finalExamSelectedOutcomes.length}.`;
  }
  renderFinalExamSet();
}

function renderFinalExamSet() {
  if (!ui.finalExamList) return;
  if (!state.finalExamSet.length) {
    ui.finalExamList.innerHTML = "";
    return;
  }

  ui.finalExamList.innerHTML = state.finalExamSet
    .map((item) => {
      const choices = item.choices && item.choices.length
        ? `<ol class='choice-list'>${item.choices
            .map((choice, index) => `<li><strong>${String.fromCharCode(65 + index)}.</strong> ${escapeHtml(choice)}</li>`)
            .join("")}</ol>`
        : "";
      const answerBox = state.finalExamShowAnswers
        ? `<div class='pat-answer'>Answer: ${escapeHtml(item.answer)}<br/>Expected format: ${escapeHtml(item.formatLabel)}<br/>Steps: ${item.steps
            .map(escapeHtml)
            .join(" | ")}</div>`
        : "";
      return `
        <article class="pat-item">
          <div class="pat-head">
            <p><strong>Q${item.number}</strong> | ${compactGradeLabel(item.grade)} | ${escapeHtml(item.outcome)}</p>
            <span class="pat-type">${item.type === "MC" ? "Multiple Choice" : "Numerical Response"}</span>
          </div>
          <p>${escapeHtml(item.stem)}</p>
          <p class="subtle-text">${escapeHtml(item.strand)} | Visual cue: ${escapeHtml(item.visual)}</p>
          ${choices}
          ${answerBox}
        </article>
      `;
    })
    .join("");
}

function assessmentKindLabel(kind) {
  if (kind === "pat") return "PAT and Diploma practice";
  if (kind === "unit") return "unit test";
  if (kind === "multiplication") return "multiplication flash-card";
  if (kind === "division") return "division flash-card";
  if (kind === "addition") return "addition flash-card";
  if (kind === "subtraction") return "subtraction flash-card";
  if (kind === "final") return "cumulative final exam";
  return "assessment";
}

function assessmentQuestionSet(kind) {
  if (kind === "pat") return state.patSet;
  if (kind === "unit") return state.unitTestSet;
  if (kind === "multiplication") return state.multiplicationFlashcardsSet;
  if (kind === "division") return state.divisionFlashcardsSet;
  if (kind === "addition") return state.additionFlashcardsSet;
  if (kind === "subtraction") return state.subtractionFlashcardsSet;
  if (kind === "final") return state.finalExamSet;
  return [];
}

function assessmentMetaNode(kind) {
  if (kind === "pat") return ui.patMeta;
  if (kind === "unit") return ui.unitTestMeta;
  if (kind === "multiplication") return ui.multiplicationMeta;
  if (kind === "division") return ui.divisionMeta;
  if (kind === "addition") return ui.additionMeta;
  if (kind === "subtraction") return ui.subtractionMeta;
  if (kind === "final") return ui.finalExamMeta;
  return null;
}

function setAssessmentMetaMessage(kind, message) {
  const node = assessmentMetaNode(kind);
  if (!node) return;
  node.textContent = message;
}

function assessmentSessionTitle(kind) {
  if (kind === "pat") return `${examScopeLabel(state.patGrade, state.patCourse)} Practice Test`;
  if (kind === "unit") return `${fullGradeLabel(state.unitTestGrade)} Unit Test`;
  if (kind === "multiplication") return "Multiplication Flash Cards (0 x 0 to 12 x 12)";
  if (kind === "division") return "Division Flash Cards (Fact Families Through 12)";
  if (kind === "addition") return "Addition Flash Cards (0 + 0 to 12 + 12)";
  if (kind === "subtraction") return "Subtraction Flash Cards (Fact Families Through 12)";
  const gradeSummary = finalExamGradeSummary();
  return gradeSummary ? `Cumulative Final Exam (${gradeSummary})` : "Cumulative Final Exam";
}

function assessmentSessionSubtitle(kind) {
  if (kind === "pat") return "Modeled on Alberta PAT and Diploma exam wording patterns.";
  if (kind === "unit") return `Focus: ${unitTestScopeLabel()}.`;
  if (kind === "multiplication") return "Practice rapid fact fluency with whole-number multiplication.";
  if (kind === "division") return "Practice rapid fact fluency with whole-number division.";
  if (kind === "addition") return "Practice rapid fact fluency with whole-number addition.";
  if (kind === "subtraction") return "Practice rapid fact fluency with whole-number subtraction.";
  return `Outcomes selected: ${state.finalExamSelectedOutcomes.length}.`;
}

function ensureAssessmentSet(kind, actionText) {
  const questions = assessmentQuestionSet(kind);
  if (!Array.isArray(questions) || !questions.length) {
    setAssessmentMetaMessage(
      kind,
      `Generate a ${assessmentKindLabel(kind)} set first, then ${actionText}.`
    );
    return null;
  }
  return questions;
}

function normalizeAssessmentQuestion(question, index) {
  const copy = snapshotQuestionForRetry(question) || { ...question };
  copy.number = index + 1;
  return copy;
}

function assessmentQuestionTypeLabel(question) {
  return question && question.type === "MC" ? "Multiple Choice" : "Numerical Response";
}

function assessmentQuestionMetaParts(question) {
  const parts = [];
  if (Number.isFinite(Number(question && question.grade))) {
    parts.push(fullGradeLabel(Number(question.grade)));
  }
  if (question && question.strand) parts.push(question.strand);
  if (question && question.outcome) parts.push(question.outcome);
  parts.push(assessmentQuestionTypeLabel(question));
  return parts;
}

function assessmentChoiceRows(question) {
  return Array.isArray(question && question.choices) && question.choices.length >= 2 ? question.choices : [];
}

function assessmentFormatHint(question) {
  if (question && question.formatLabel) return `Expected format: ${question.formatLabel}.`;
  return "Enter a numerical response.";
}

function assessmentWrongAnswerHint(question) {
  if (!question || !Array.isArray(question.steps) || !question.steps.length) {
    return "Use the visual model and solve one step at a time, then try again.";
  }
  const shortSteps = question.steps
    .map((step) => String(step || "").trim())
    .filter(Boolean)
    .slice(0, 2);
  if (!shortSteps.length) return "Use the visual model and solve one step at a time, then try again.";
  return `Try this path: ${shortSteps.join(" Then ")}.`;
}

function resetAssessmentRunnerState() {
  state.assessmentRunner = {
    open: false,
    kind: "",
    title: "",
    questions: [],
    index: 0,
    responses: [],
    evaluations: [],
    revealed: [],
    completed: false,
    score: 0,
    answered: 0
  };
}

function setAssessmentRunnerVisible(visible) {
  if (!ui.assessmentRunner) return;
  ui.assessmentRunner.classList.toggle("hidden", !visible);
  if (!visible) ui.assessmentRunner.classList.remove("flashcards-mode");
  ui.assessmentRunner.setAttribute("aria-hidden", visible ? "false" : "true");
  syncOverlayScrollLock();
}

function isAssessmentRunnerOpen() {
  return Boolean(state.assessmentRunner && state.assessmentRunner.open);
}

function isAvatarShopRunnerOpen() {
  return Boolean(ui.avatarShopRunner && !ui.avatarShopRunner.classList.contains("hidden"));
}

function syncOverlayScrollLock() {
  const lock = isAssessmentRunnerOpen() || isAvatarShopRunnerOpen();
  document.body.style.overflow = lock ? "hidden" : "";
}

function setAvatarShopRunnerVisible(visible) {
  if (!ui.avatarShopRunner) return;
  ui.avatarShopRunner.classList.toggle("hidden", !visible);
  ui.avatarShopRunner.setAttribute("aria-hidden", visible ? "false" : "true");
  syncOverlayScrollLock();
}

function setAvatarShopStatus(message, mode = "") {
  if (!ui.avatarShopStatus) return;
  ui.avatarShopStatus.textContent = message || "";
  ui.avatarShopStatus.className = "feedback";
  if (mode === "success") ui.avatarShopStatus.classList.add("success");
  if (mode === "warn") ui.avatarShopStatus.classList.add("warn");
  if (mode === "error") ui.avatarShopStatus.classList.add("error");
}

function isFlashcardsAssessmentKind(kind) {
  return ["multiplication", "division", "addition", "subtraction"].includes(String(kind || ""));
}

function isFlashcardsRunnerSession() {
  return isAssessmentRunnerOpen() && isFlashcardsAssessmentKind(state.assessmentRunner.kind);
}

function setAssessmentRunnerFeedback(message, mode = "") {
  if (!ui.assessmentFeedback) return;
  ui.assessmentFeedback.textContent = message || "";
  ui.assessmentFeedback.className = "feedback";
  if (mode === "success") ui.assessmentFeedback.classList.add("success");
  if (mode === "warn") ui.assessmentFeedback.classList.add("warn");
  if (mode === "error") ui.assessmentFeedback.classList.add("error");
}

function revealFlashcard(index = state.assessmentRunner.index) {
  if (!isFlashcardsRunnerSession()) return;
  const session = state.assessmentRunner;
  const safeIndex = clamp(Number(index || 0), 0, session.questions.length - 1);
  const question = session.questions[safeIndex];
  if (!question) return;
  if (!Array.isArray(session.revealed)) session.revealed = new Array(session.questions.length).fill(false);
  if (session.revealed[safeIndex]) return;
  session.revealed[safeIndex] = true;
  session.responses[safeIndex] = toText(question.answer);
  session.evaluations[safeIndex] = {
    attempted: true,
    correct: true,
    response: toText(question.answer),
    message: `Answer: ${question.answer}. Nice work.`
  };
}

function renderAssessmentRunnerQuestion() {
  if (!isAssessmentRunnerOpen()) return;
  const session = state.assessmentRunner;
  if (!session.questions.length) return;
  const flashMode = isFlashcardsAssessmentKind(session.kind);

  const index = clamp(Number(session.index || 0), 0, session.questions.length - 1);
  session.index = index;
  const question = session.questions[index];
  const response = toText(session.responses[index]).trim();
  const revealed = flashMode && Array.isArray(session.revealed) ? Boolean(session.revealed[index]) : false;
  const choices = assessmentChoiceRows(question);
  const hasChoices = !flashMode && choices.length > 0;

  if (ui.assessmentRunner) {
    ui.assessmentRunner.classList.toggle("flashcards-mode", flashMode);
  }

  if (ui.assessmentTitle) ui.assessmentTitle.textContent = session.title || "Assessment";
  if (ui.assessmentProgress) {
    if (flashMode) {
      ui.assessmentProgress.textContent = `Card ${index + 1} of ${session.questions.length}`;
    } else if (session.completed) {
      ui.assessmentProgress.textContent = `Completed | ${session.score}/${session.questions.length} correct`;
    } else {
      ui.assessmentProgress.textContent = `Question ${index + 1} of ${session.questions.length}`;
    }
  }
  if (ui.assessmentQuestionMeta) {
    if (flashMode) {
      const label = flashcardKindLabel(session.kind);
      const prettyLabel = label.charAt(0).toUpperCase() + label.slice(1);
      ui.assessmentQuestionMeta.textContent = `${prettyLabel} Flash Card`;
    } else {
      ui.assessmentQuestionMeta.textContent = assessmentQuestionMetaParts(question).join(" | ");
    }
  }
  if (ui.assessmentQuestionStem) ui.assessmentQuestionStem.textContent = question.stem || "";
  if (ui.assessmentQuestionVisual) {
    const visual = String(question.visual || question.pictorial || "").trim();
    if (flashMode) {
      ui.assessmentQuestionVisual.textContent = revealed ? `Fact model: ${visual}` : "Think first. Tap Next to reveal the answer.";
      ui.assessmentQuestionVisual.classList.remove("hidden");
    } else {
      ui.assessmentQuestionVisual.textContent = visual ? `Visual cue: ${visual}` : "";
      ui.assessmentQuestionVisual.classList.toggle("hidden", !visual);
    }
  }

  if (ui.assessmentChoiceList) {
    if (hasChoices) {
      const selected = normalize(response);
      ui.assessmentChoiceList.innerHTML = choices
        .map((choice, choiceIndex) => {
          const isActive = normalize(choice) === selected;
          return `<button type="button" class="assessment-choice-btn${isActive ? " active" : ""}" data-choice="${escapeHtml(
            choice
          )}"${session.completed ? " disabled" : ""}><strong>${String.fromCharCode(65 + choiceIndex)}.</strong> ${escapeHtml(choice)}</button>`;
        })
        .join("");
      ui.assessmentChoiceList.classList.remove("hidden");
    } else {
      ui.assessmentChoiceList.innerHTML = "";
      ui.assessmentChoiceList.classList.add("hidden");
    }
  }

  if (ui.assessmentResponseWrap) ui.assessmentResponseWrap.classList.toggle("hidden", hasChoices || flashMode);
  if (ui.assessmentResponseInput) {
    if (hasChoices || flashMode) {
      ui.assessmentResponseInput.value = "";
    } else {
      ui.assessmentResponseInput.value = response;
      ui.assessmentResponseInput.placeholder = question && question.formatLabel ? question.formatLabel : "Type your answer";
    }
    ui.assessmentResponseInput.disabled = Boolean(session.completed || hasChoices || flashMode);
  }
  if (ui.assessmentResponseHint) {
    if (flashMode) {
      ui.assessmentResponseHint.textContent = revealed ? `Answer: ${question.answer}` : "Tap Next to reveal this card answer.";
    } else {
      ui.assessmentResponseHint.textContent = hasChoices
        ? "Select one answer choice."
        : assessmentFormatHint(question);
    }
  }

  const evaluation = session.evaluations[index];
  if (flashMode) {
    if (revealed) {
      const atLastCard = index >= session.questions.length - 1;
      setAssessmentRunnerFeedback(
        `Answer: ${question.answer}. ${atLastCard ? "Tap Refresh Deck for another round." : "Tap Next Card."}`,
        "success"
      );
    } else {
      setAssessmentRunnerFeedback("Try it in your head first, then tap Next to reveal.", "warn");
    }
  } else if (evaluation && evaluation.attempted) {
    setAssessmentRunnerFeedback(evaluation.message, evaluation.correct ? "success" : "error");
  } else {
    setAssessmentRunnerFeedback("Answer this question, then choose Check.", "warn");
  }

  if (ui.assessmentPrevBtn) ui.assessmentPrevBtn.disabled = index === 0;
  if (ui.assessmentNextBtn) {
    if (flashMode) {
      ui.assessmentNextBtn.disabled = false;
      const atLastCard = index >= session.questions.length - 1;
      ui.assessmentNextBtn.textContent = revealed ? (atLastCard ? "Refresh Deck" : "Next Card") : "Reveal Answer";
    } else {
      ui.assessmentNextBtn.disabled = index >= session.questions.length - 1;
      ui.assessmentNextBtn.textContent = "Next";
    }
  }
  if (ui.assessmentCheckBtn) {
    ui.assessmentCheckBtn.classList.toggle("hidden", flashMode);
    ui.assessmentCheckBtn.disabled = Boolean(session.completed || (flashMode && revealed));
  }
  if (ui.assessmentSubmitBtn) {
    ui.assessmentSubmitBtn.textContent = flashMode ? "Exit" : session.completed ? "Close" : "Finish Test";
  }
}

function setAssessmentRunnerResponse(rawValue) {
  if (!isAssessmentRunnerOpen()) return;
  const session = state.assessmentRunner;
  const index = clamp(Number(session.index || 0), 0, session.questions.length - 1);
  session.responses[index] = toText(rawValue).trim();
  if (!session.completed) {
    session.evaluations[index] = null;
  }
}

function checkAssessmentRunnerAnswer() {
  if (!isAssessmentRunnerOpen()) return false;
  const session = state.assessmentRunner;
  if (session.completed) return false;
  const question = session.questions[session.index];
  if (!question) return false;
  if (isFlashcardsAssessmentKind(session.kind)) {
    revealFlashcard(session.index);
    renderAssessmentRunnerQuestion();
    return true;
  }

  const hasChoices = assessmentChoiceRows(question).length > 0;
  if (!hasChoices && ui.assessmentResponseInput) {
    setAssessmentRunnerResponse(ui.assessmentResponseInput.value);
  }

  const response = toText(session.responses[session.index]).trim();
  if (!response) {
    setAssessmentRunnerFeedback("Enter or select an answer before checking.", "warn");
    return false;
  }

  const isCorrect = answersMatch(response, question.answer, question.accepted || []);
  const message = isCorrect
    ? "Correct. Nice work. Continue when you are ready."
    : `Not yet. ${assessmentWrongAnswerHint(question)}`;

  session.evaluations[session.index] = {
    attempted: true,
    correct: isCorrect,
    response,
    message
  };
  setAssessmentRunnerFeedback(message, isCorrect ? "success" : "error");
  return isCorrect;
}

function moveAssessmentRunner(step) {
  if (!isAssessmentRunnerOpen()) return;
  const session = state.assessmentRunner;
  const next = clamp(Number(session.index || 0) + Number(step || 0), 0, session.questions.length - 1);
  if (next === session.index) return;
  session.index = next;
  renderAssessmentRunnerQuestion();
}

function advanceAssessmentRunner() {
  if (!isAssessmentRunnerOpen()) return;
  const session = state.assessmentRunner;
  if (isFlashcardsAssessmentKind(session.kind)) {
    const index = clamp(Number(session.index || 0), 0, session.questions.length - 1);
    const revealed = Array.isArray(session.revealed) ? Boolean(session.revealed[index]) : false;
    if (!revealed) {
      revealFlashcard(index);
      renderAssessmentRunnerQuestion();
      return;
    }
    const isLast = index >= session.questions.length - 1;
    if (isLast) {
      const rebuilt = buildFlashcardsSet(session.kind);
      setFlashcardStateSet(session.kind, rebuilt);
      session.questions = rebuilt;
      session.responses = new Array(rebuilt.length).fill("");
      session.evaluations = new Array(rebuilt.length).fill(null);
      session.revealed = new Array(rebuilt.length).fill(false);
      session.index = 0;
      renderFlashcardsSet(session.kind);
      setAssessmentRunnerFeedback("Deck refreshed. New flash cards are ready.", "success");
      renderAssessmentRunnerQuestion();
      return;
    }
    moveAssessmentRunner(1);
    return;
  }
  moveAssessmentRunner(1);
}

function finishAssessmentRunner() {
  if (!isAssessmentRunnerOpen()) return;
  const session = state.assessmentRunner;
  if (isFlashcardsAssessmentKind(session.kind)) {
    closeAssessmentRunner();
    return;
  }
  if (session.completed) {
    closeAssessmentRunner();
    return;
  }

  let correctCount = 0;
  let answeredCount = 0;
  session.questions.forEach((question, index) => {
    const response = toText(session.responses[index]).trim();
    const attempted = Boolean(response);
    if (attempted) answeredCount += 1;
    const correct = attempted && answersMatch(response, question.answer, question.accepted || []);
    if (correct) correctCount += 1;
    if (!session.evaluations[index] || !session.evaluations[index].attempted) {
      const message = !attempted
        ? "No answer entered yet."
        : correct
          ? "Correct."
          : `Not yet. ${assessmentWrongAnswerHint(question)}`;
      session.evaluations[index] = {
        attempted,
        correct,
        response,
        message
      };
    }
  });

  session.completed = true;
  session.score = correctCount;
  session.answered = answeredCount;
  renderAssessmentRunnerQuestion();

  const unanswered = session.questions.length - answeredCount;
  const summary = unanswered
    ? `Test complete: ${correctCount}/${session.questions.length} correct, ${unanswered} unanswered.`
    : `Test complete: ${correctCount}/${session.questions.length} correct.`;
  setAssessmentRunnerFeedback(summary, correctCount === session.questions.length ? "success" : "warn");
}

function openAssessmentRunner(kind) {
  const sourceSet = ensureAssessmentSet(kind, "open the test runner");
  if (!sourceSet) return;
  if (isAvatarShopRunnerOpen()) {
    closeAvatarShopRunner();
  }

  const questions = sourceSet.map((question, index) => normalizeAssessmentQuestion(question, index));
  state.assessmentRunner = {
    open: true,
    kind,
    title: assessmentSessionTitle(kind),
    questions,
    index: 0,
    responses: new Array(questions.length).fill(""),
    evaluations: new Array(questions.length).fill(null),
    revealed: new Array(questions.length).fill(false),
    completed: false,
    score: 0,
    answered: 0
  };
  setAssessmentRunnerVisible(true);
  renderAssessmentRunnerQuestion();
  window.requestAnimationFrame(() => {
    if (!isAssessmentRunnerOpen()) return;
    if (isFlashcardsRunnerSession()) {
      if (ui.assessmentNextBtn) ui.assessmentNextBtn.focus();
      return;
    }
    const firstQuestion = state.assessmentRunner.questions[0];
    if (assessmentChoiceRows(firstQuestion).length && ui.assessmentChoiceList) {
      const firstChoice = ui.assessmentChoiceList.querySelector("button.assessment-choice-btn");
      if (firstChoice) {
        firstChoice.focus();
        return;
      }
    }
    if (ui.assessmentResponseInput && !ui.assessmentResponseInput.disabled) {
      ui.assessmentResponseInput.focus();
      ui.assessmentResponseInput.select();
    }
  });
}

function closeAssessmentRunner() {
  setAssessmentRunnerVisible(false);
  resetAssessmentRunnerState();
  syncOverlayScrollLock();
}

function assessmentExportModel(kind) {
  const sourceSet = ensureAssessmentSet(kind, "export this test");
  if (!sourceSet) return null;
  return {
    kind,
    title: `${appName} | ${assessmentSessionTitle(kind)}`,
    subtitle: assessmentSessionSubtitle(kind),
    generatedAt: new Date(),
    questions: sourceSet.map((question, index) => normalizeAssessmentQuestion(question, index))
  };
}

function assessmentExportDateLabel(dateValue) {
  return new Date(dateValue || Date.now()).toLocaleString("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function assessmentFilename(value) {
  const base = String(value || "assessment")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || "assessment";
}

function buildAssessmentExportText(model) {
  const lines = [];
  lines.push(model.title);
  lines.push(model.subtitle);
  lines.push(`Generated: ${assessmentExportDateLabel(model.generatedAt)}`);
  lines.push("");
  lines.push("TEST");
  lines.push("");
  model.questions.forEach((question) => {
    const meta = assessmentQuestionMetaParts(question).join(" | ");
    lines.push(`${question.number}. ${question.stem || ""}`);
    lines.push(`   ${meta}`);
    const choices = assessmentChoiceRows(question);
    if (choices.length) {
      choices.forEach((choice, index) => {
        lines.push(`   ${String.fromCharCode(65 + index)}. ${choice}`);
      });
    } else if (question.formatLabel) {
      lines.push(`   Expected format: ${question.formatLabel}`);
    }
    if (question.visual) lines.push(`   Visual cue: ${question.visual}`);
    lines.push("");
  });
  lines.push("ANSWER KEY");
  lines.push("");
  model.questions.forEach((question) => {
    lines.push(`${question.number}. ${question.answer}`);
    if (Array.isArray(question.steps) && question.steps.length) {
      lines.push(`   Steps: ${question.steps.join(" | ")}`);
    }
  });
  return lines.join("\n");
}

function buildAssessmentExportHtml(model) {
  const testRows = model.questions
    .map((question) => {
      const choices = assessmentChoiceRows(question);
      const choiceMarkup = choices.length
        ? `<ol type="A">${choices.map((choice) => `<li>${escapeHtml(choice)}</li>`).join("")}</ol>`
        : question.formatLabel
          ? `<p><strong>Expected format:</strong> ${escapeHtml(question.formatLabel)}</p>`
          : "";
      const visual = question.visual ? `<p><strong>Visual cue:</strong> ${escapeHtml(question.visual)}</p>` : "";
      return `
        <section class="question">
          <p><strong>${question.number}.</strong> ${escapeHtml(question.stem || "")}</p>
          <p class="meta">${escapeHtml(assessmentQuestionMetaParts(question).join(" | "))}</p>
          ${choiceMarkup}
          ${visual}
        </section>
      `;
    })
    .join("");

  const answerRows = model.questions
    .map((question) => {
      const stepText =
        Array.isArray(question.steps) && question.steps.length
          ? `<p><strong>Steps:</strong> ${escapeHtml(question.steps.join(" | "))}</p>`
          : "";
      return `
        <section class="answer">
          <p><strong>${question.number}.</strong> ${escapeHtml(toText(question.answer))}</p>
          ${stepText}
        </section>
      `;
    })
    .join("");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>${escapeHtml(model.title)}</title>
    <style>
      body { font-family: Calibri, Arial, sans-serif; line-height: 1.42; color: #111; margin: 28px; }
      h1 { margin: 0 0 8px; font-size: 24px; }
      h2 { margin: 22px 0 8px; font-size: 18px; }
      p { margin: 6px 0; }
      .meta { color: #444; font-size: 13px; }
      .question, .answer { margin-bottom: 14px; page-break-inside: avoid; }
      ol { margin: 6px 0 6px 22px; }
      hr { border: none; border-top: 1px solid #bbb; margin: 16px 0; }
    </style>
  </head>
  <body>
    <h1>${escapeHtml(model.title)}</h1>
    <p>${escapeHtml(model.subtitle)}</p>
    <p><strong>Generated:</strong> ${escapeHtml(assessmentExportDateLabel(model.generatedAt))}</p>
    <hr />
    <h2>Test</h2>
    ${testRows}
    <hr />
    <h2>Answer Key</h2>
    ${answerRows}
  </body>
</html>`;
}

function triggerDownload(filename, text, mimeType) {
  const blob = new Blob([text], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function exportAssessmentWord(kind) {
  const model = assessmentExportModel(kind);
  if (!model) return;
  const html = buildAssessmentExportHtml(model);
  const stamp = new Date().toISOString().slice(0, 10);
  const filename = `${assessmentFilename(model.title)}-${stamp}.doc`;
  triggerDownload(filename, html, "application/msword;charset=utf-8");
  setAssessmentMetaMessage(kind, "Word download is ready. It includes both the test and the answer key.");
}

async function exportAssessmentGoogleDoc(kind) {
  const model = assessmentExportModel(kind);
  if (!model) return;

  const text = buildAssessmentExportText(model);
  const docsWindow = window.open("https://docs.new", "_blank", "noopener,noreferrer");
  if (docsWindow) docsWindow.opener = null;

  let copied = false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      copied = true;
    }
  } catch (_) {}

  if (docsWindow && copied) {
    setAssessmentMetaMessage(kind, "Google Doc opened. Test + answer key copied. Paste with Cmd/Ctrl+V.");
    return;
  }
  if (docsWindow && !copied) {
    setAssessmentMetaMessage(kind, "Google Doc opened. Clipboard blocked in this browser. Use Download Word if needed.");
    return;
  }
  if (!docsWindow && copied) {
    setAssessmentMetaMessage(kind, "Popup blocked. Content copied to clipboard. Open docs.new and paste.");
    return;
  }
  setAssessmentMetaMessage(kind, "Popup and clipboard were blocked. Use Download Word to export the test.");
}

function bindEvents() {
  ui.startBtn.addEventListener("click", startSession);
  if (ui.trialGateBtn) {
    ui.trialGateBtn.addEventListener("click", handleTrialGateAction);
  }
  ui.submitBtn.addEventListener("click", checkAnswer);
  ui.hintBtn.addEventListener("click", showHint);
  ui.nextBtn.addEventListener("click", skipQuestion);
  ui.speakFeedbackBtn.addEventListener("click", () => speakFeedback());

  if (ui.registerForm) {
    ui.registerForm.addEventListener("submit", handleRegisterSubmit);
  }

  if (ui.loginForm) {
    ui.loginForm.addEventListener("submit", handleLoginSubmit);
  }

  if (ui.logoutBtn) {
    ui.logoutBtn.addEventListener("click", handleLogout);
  }

  if (ui.manageBillingBtn) {
    ui.manageBillingBtn.addEventListener("click", openBillingPortal);
  }

  if (ui.refreshBillingBtn) {
    ui.refreshBillingBtn.addEventListener("click", async () => {
      setBillingLoading(true);
      await refreshBillingState({ silent: false });
      setBillingLoading(false);
    });
  }

  [ui.planStarterBtn, ui.planFamilyBtn, ui.planSchoolBtn]
    .filter(Boolean)
    .forEach((button) => {
      button.addEventListener("click", () => beginCheckoutForPlan(button.dataset.planId || ""));
    });

  if (ui.toggleSidebarBtn) {
    ui.toggleSidebarBtn.addEventListener("click", () => {
      setSidebarOpen(!state.sidebarOpen);
    });
  }

  document.addEventListener("click", (event) => {
    const sessionLayoutActive = isSessionLayoutActive();
    if (!state.sidebarOpen) return;
    if (!sessionLayoutActive && !isCompactLayout()) return;
    const target = event.target;
    if (ui.sidebarPanel && ui.sidebarPanel.contains(target)) return;
    if (ui.toggleSidebarBtn && ui.toggleSidebarBtn.contains(target)) return;
    setSidebarOpen(false);
  });

  ui.answerInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") checkAnswer();
  });

  ui.answerInput.addEventListener("input", () => {
    setChoiceSelection(ui.answerInput.value);
    maybeAutoSubmitCorrectAnswer();
  });

  document.querySelectorAll(".num-key").forEach((key) => {
    key.addEventListener("click", () => {
      if (state.inputLocked) return;
      if (ui.answerInput.readOnly) return;
      ui.answerInput.value += key.textContent;
      setChoiceSelection(ui.answerInput.value);
      maybeAutoSubmitCorrectAnswer();
      ui.answerInput.focus();
    });
  });

  document.getElementById("clearKey").addEventListener("click", () => {
    if (state.inputLocked) return;
    if (ui.answerInput.readOnly) return;
    ui.answerInput.value = "";
    setChoiceSelection("");
    ui.answerInput.focus();
  });

  ui.choiceGrid.addEventListener("click", (event) => {
    const button = event.target.closest(".choice-option");
    if (!button || button.disabled) return;
    ui.answerInput.value = button.dataset.choice || "";
    setChoiceSelection(ui.answerInput.value);
    if (state.currentQuestion && isKindergartenGrade(state.currentQuestion.grade)) {
      window.setTimeout(() => checkAnswer(), 120);
      return;
    }
    maybeAutoSubmitCorrectAnswer();
  });

  if (ui.parentRetryList) {
    ui.parentRetryList.addEventListener("click", (event) => {
      const retryLink = event.target.closest(".attempt-retry-link");
      if (!retryLink) return;
      event.preventDefault();
      openMissedAttemptWithCoaching(Number(retryLink.dataset.attemptIndex));
    });
  }

  if (ui.openAvatarShopBtn) {
    ui.openAvatarShopBtn.addEventListener("click", () => {
      openAvatarShopRunner();
    });
  }

  if (ui.avatarShopExitBtn) {
    ui.avatarShopExitBtn.addEventListener("click", () => {
      closeAvatarShopRunner();
    });
  }

  if (ui.avatarShopGrid) {
    ui.avatarShopGrid.addEventListener("click", (event) => {
      const button = event.target.closest(".avatar-shop-item-btn");
      if (!button || button.disabled) return;
      const itemId = button.dataset.itemId || "";
      const action = button.dataset.shopAction || "";
      if (action === "buy") {
        purchaseAvatarItem(itemId);
      } else if (action === "equip") {
        equipAvatarItem(itemId);
      }
    });
  }

  ui.strandFilter.addEventListener("change", () => {
    state.selectedStrand = ui.strandFilter.value;
    state.selectedOutcome = "all";
    renderStrandAndOutcomeFilters();
    renderProgress();
  });

  ui.outcomeSelect.addEventListener("change", () => {
    state.selectedOutcome = ui.outcomeSelect.value;
    renderProgress();
  });

  if (ui.gradeSelect && ui.unitTestGradeSelect) {
    ui.gradeSelect.addEventListener("change", () => {
      if (state.started) return;
      state.unitTestGrade = clamp(Number(ui.gradeSelect.value || 0), 0, gradeLabels.length - 1);
      ui.unitTestGradeSelect.value = String(state.unitTestGrade);
      state.unitTestStrand = "all";
      state.unitTestOutcome = "all";
      renderUnitTestFilters();
      clearUnitTestSet(`Unit test filters updated for ${gradeLabels[state.unitTestGrade] === "K" ? "Kindergarten" : `Grade ${gradeLabels[state.unitTestGrade]}`}.`);

      state.finalExamGrades = [state.unitTestGrade];
      state.finalExamSelectedOutcomes = [];
      renderFinalExamGradeToggles();
      renderFinalExamOutcomeChecklist();
      clearFinalExamSet(`Final exam filters updated for ${gradeLabels[state.unitTestGrade] === "K" ? "Kindergarten" : `Grade ${gradeLabels[state.unitTestGrade]}`}.`);
    });
  }

  ui.prevStepBtn.addEventListener("click", () => {
    if (state.remediationStepIndex > 0) {
      state.remediationStepIndex -= 1;
      renderRemediationStep();
      speakCurrentRemediationStep();
    }
  });

  ui.nextStepBtn.addEventListener("click", () => {
    if (state.remediationStepIndex < state.remediationSteps.length - 1) {
      state.remediationStepIndex += 1;
      renderRemediationStep();
      speakCurrentRemediationStep();
    }
  });

  ui.tryAgainBtn.addEventListener("click", () => {
    if (!state.currentQuestion) return;
    setLearningView("question");
    ui.answerInput.value = "";
    setChoiceSelection("");
    ui.feedbackBox.textContent = "Great effort. Try this question again using the guided steps.";
    ui.feedbackBox.className = "feedback warn";
    setFeedbackVisual("warn", "Retry");
    playFlowTransition("Your turn. Try again.", () => {
      if (!ui.answerInput.readOnly) ui.answerInput.focus();
    });
    speakFeedback(ui.feedbackBox.textContent);
  });

  ui.penBtn.addEventListener("click", () => setPenMode("pen"));
  ui.eraserBtn.addEventListener("click", () => setPenMode("eraser"));
  ui.clearCanvasBtn.addEventListener("click", clearCanvas);
  bindCanvasInput();

  ui.patGradeSelect.addEventListener("change", () => {
    state.patGrade = Number(ui.patGradeSelect.value);
    savePreference("numera_pat_grade", String(state.patGrade));
    if (state.patGrade !== 12) state.patCourse = "30-1";
    if (ui.diplomaCourseSelect && state.patGrade === 12) {
      state.patCourse = ui.diplomaCourseSelect.value || "30-1";
      savePreference("numera_pat_course", state.patCourse);
    }
    renderPatSources();
    if (state.patSet.length) {
      ui.patMeta.textContent = `Select Generate Practice Set to build a fresh ${examScopeLabel(
        state.patGrade,
        state.patCourse
      )} assessment set.`;
      state.patSet = [];
      state.patShowAnswers = false;
      ui.togglePatAnswersBtn.textContent = "Show Answers";
      renderPatSet();
    }
  });

  if (ui.diplomaCourseSelect) {
    ui.diplomaCourseSelect.addEventListener("change", () => {
      state.patCourse = ui.diplomaCourseSelect.value || "30-1";
      savePreference("numera_pat_course", state.patCourse);
      renderPatSources();
      if (state.patSet.length && state.patGrade === 12) {
        ui.patMeta.textContent = `Select Generate Practice Set to build a fresh ${examScopeLabel(
          state.patGrade,
          state.patCourse
        )} assessment set.`;
        state.patSet = [];
        state.patShowAnswers = false;
        ui.togglePatAnswersBtn.textContent = "Show Answers";
        renderPatSet();
      }
    });
  }

  ui.generatePatBtn.addEventListener("click", () => {
    generatePatSet(Number(ui.patGradeSelect.value), { course: ui.diplomaCourseSelect ? ui.diplomaCourseSelect.value : state.patCourse });
  });

  ui.togglePatAnswersBtn.addEventListener("click", () => {
    if (!state.patSet.length) return;
    state.patShowAnswers = !state.patShowAnswers;
    ui.togglePatAnswersBtn.textContent = state.patShowAnswers ? "Hide Answers" : "Show Answers";
    renderPatSet();
  });

  if (ui.takePatTestBtn) {
    ui.takePatTestBtn.addEventListener("click", () => {
      openAssessmentRunner("pat");
    });
  }

  if (ui.exportPatWordBtn) {
    ui.exportPatWordBtn.addEventListener("click", () => {
      exportAssessmentWord("pat");
    });
  }

  if (ui.exportPatGoogleBtn) {
    ui.exportPatGoogleBtn.addEventListener("click", () => {
      void exportAssessmentGoogleDoc("pat");
    });
  }

  if (ui.unitTestGradeSelect) {
    ui.unitTestGradeSelect.addEventListener("change", () => {
      state.unitTestGrade = clamp(Number(ui.unitTestGradeSelect.value || 0), 0, gradeLabels.length - 1);
      state.unitTestStrand = "all";
      state.unitTestOutcome = "all";
      renderUnitTestFilters();
      clearUnitTestSet("Filters changed. Generate a fresh unit test.");
    });
  }

  if (ui.unitTestStrandSelect) {
    ui.unitTestStrandSelect.addEventListener("change", () => {
      state.unitTestStrand = ui.unitTestStrandSelect.value || "all";
      state.unitTestOutcome = "all";
      renderUnitTestFilters();
      clearUnitTestSet("Unit strand updated. Generate a fresh unit test.");
    });
  }

  if (ui.unitTestOutcomeSelect) {
    ui.unitTestOutcomeSelect.addEventListener("change", () => {
      state.unitTestOutcome = ui.unitTestOutcomeSelect.value || "all";
      clearUnitTestSet("Outcome updated. Generate a fresh unit test.");
    });
  }

  if (ui.generateUnitTestBtn) {
    ui.generateUnitTestBtn.addEventListener("click", () => {
      generateUnitTestSet();
    });
  }

  if (ui.toggleUnitTestAnswersBtn) {
    ui.toggleUnitTestAnswersBtn.addEventListener("click", () => {
      if (!state.unitTestSet.length) return;
      state.unitTestShowAnswers = !state.unitTestShowAnswers;
      ui.toggleUnitTestAnswersBtn.textContent = state.unitTestShowAnswers ? "Hide Answers" : "Show Answers";
      renderUnitTestSet();
    });
  }

  if (ui.takeUnitTestBtn) {
    ui.takeUnitTestBtn.addEventListener("click", () => {
      openAssessmentRunner("unit");
    });
  }

  if (ui.exportUnitTestWordBtn) {
    ui.exportUnitTestWordBtn.addEventListener("click", () => {
      exportAssessmentWord("unit");
    });
  }

  if (ui.exportUnitTestGoogleBtn) {
    ui.exportUnitTestGoogleBtn.addEventListener("click", () => {
      void exportAssessmentGoogleDoc("unit");
    });
  }

  if (ui.generateMultiplicationFlashcardsBtn) {
    ui.generateMultiplicationFlashcardsBtn.addEventListener("click", () => {
      generateMultiplicationFlashcardsSet();
    });
  }

  if (ui.takeMultiplicationFlashcardsBtn) {
    ui.takeMultiplicationFlashcardsBtn.addEventListener("click", () => {
      openAssessmentRunner("multiplication");
    });
  }

  if (ui.exportMultiplicationWordBtn) {
    ui.exportMultiplicationWordBtn.addEventListener("click", () => {
      exportAssessmentWord("multiplication");
    });
  }

  if (ui.exportMultiplicationGoogleBtn) {
    ui.exportMultiplicationGoogleBtn.addEventListener("click", () => {
      void exportAssessmentGoogleDoc("multiplication");
    });
  }

  if (ui.generateDivisionFlashcardsBtn) {
    ui.generateDivisionFlashcardsBtn.addEventListener("click", () => {
      generateDivisionFlashcardsSet();
    });
  }

  if (ui.takeDivisionFlashcardsBtn) {
    ui.takeDivisionFlashcardsBtn.addEventListener("click", () => {
      openAssessmentRunner("division");
    });
  }

  if (ui.exportDivisionWordBtn) {
    ui.exportDivisionWordBtn.addEventListener("click", () => {
      exportAssessmentWord("division");
    });
  }

  if (ui.exportDivisionGoogleBtn) {
    ui.exportDivisionGoogleBtn.addEventListener("click", () => {
      void exportAssessmentGoogleDoc("division");
    });
  }

  if (ui.generateAdditionFlashcardsBtn) {
    ui.generateAdditionFlashcardsBtn.addEventListener("click", () => {
      generateAdditionFlashcardsSet();
    });
  }

  if (ui.takeAdditionFlashcardsBtn) {
    ui.takeAdditionFlashcardsBtn.addEventListener("click", () => {
      openAssessmentRunner("addition");
    });
  }

  if (ui.exportAdditionWordBtn) {
    ui.exportAdditionWordBtn.addEventListener("click", () => {
      exportAssessmentWord("addition");
    });
  }

  if (ui.exportAdditionGoogleBtn) {
    ui.exportAdditionGoogleBtn.addEventListener("click", () => {
      void exportAssessmentGoogleDoc("addition");
    });
  }

  if (ui.generateSubtractionFlashcardsBtn) {
    ui.generateSubtractionFlashcardsBtn.addEventListener("click", () => {
      generateSubtractionFlashcardsSet();
    });
  }

  if (ui.takeSubtractionFlashcardsBtn) {
    ui.takeSubtractionFlashcardsBtn.addEventListener("click", () => {
      openAssessmentRunner("subtraction");
    });
  }

  if (ui.exportSubtractionWordBtn) {
    ui.exportSubtractionWordBtn.addEventListener("click", () => {
      exportAssessmentWord("subtraction");
    });
  }

  if (ui.exportSubtractionGoogleBtn) {
    ui.exportSubtractionGoogleBtn.addEventListener("click", () => {
      void exportAssessmentGoogleDoc("subtraction");
    });
  }

  if (ui.finalExamGradeToggles) {
    ui.finalExamGradeToggles.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-grade]");
      if (!button) return;
      const grade = clamp(Number(button.dataset.grade), 0, gradeLabels.length - 1);
      normalizeFinalExamGrades();
      if (state.finalExamGrades.includes(grade)) {
        if (state.finalExamGrades.length <= 1) return;
        state.finalExamGrades = state.finalExamGrades.filter((value) => value !== grade);
      } else {
        state.finalExamGrades = [...state.finalExamGrades, grade].sort((a, b) => a - b);
      }
      syncFinalExamOutcomeSelection();
      renderFinalExamGradeToggles();
      renderFinalExamOutcomeChecklist();
      clearFinalExamSet("Final exam grade filters updated. Generate a new cumulative final exam.");
    });
  }

  if (ui.finalExamOutcomeChecklist) {
    ui.finalExamOutcomeChecklist.addEventListener("change", (event) => {
      const input = event.target.closest("input[type='checkbox'][data-outcome]");
      if (!input) return;
      const outcomeId = input.dataset.outcome;
      if (!outcomeId) return;
      if (input.checked) {
        if (!state.finalExamSelectedOutcomes.includes(outcomeId)) {
          state.finalExamSelectedOutcomes.push(outcomeId);
        }
      } else {
        state.finalExamSelectedOutcomes = state.finalExamSelectedOutcomes.filter((id) => id !== outcomeId);
      }
      clearFinalExamSet("Outcome selection updated. Generate a new cumulative final exam.");
    });
  }

  if (ui.selectAllFinalOutcomesBtn) {
    ui.selectAllFinalOutcomesBtn.addEventListener("click", () => {
      state.finalExamSelectedOutcomes = outcomesForFinalExamSelection().map((outcome) => outcome.id);
      renderFinalExamOutcomeChecklist();
      clearFinalExamSet("All visible outcomes selected. Generate a cumulative final exam.");
    });
  }

  if (ui.clearFinalOutcomesBtn) {
    ui.clearFinalOutcomesBtn.addEventListener("click", () => {
      state.finalExamSelectedOutcomes = [];
      renderFinalExamOutcomeChecklist();
      clearFinalExamSet("Outcome selection cleared.");
    });
  }

  if (ui.generateFinalExamBtn) {
    ui.generateFinalExamBtn.addEventListener("click", () => {
      generateFinalExamSet();
    });
  }

  if (ui.toggleFinalExamAnswersBtn) {
    ui.toggleFinalExamAnswersBtn.addEventListener("click", () => {
      if (!state.finalExamSet.length) return;
      state.finalExamShowAnswers = !state.finalExamShowAnswers;
      ui.toggleFinalExamAnswersBtn.textContent = state.finalExamShowAnswers ? "Hide Answers" : "Show Answers";
      renderFinalExamSet();
    });
  }

  if (ui.takeFinalExamTestBtn) {
    ui.takeFinalExamTestBtn.addEventListener("click", () => {
      openAssessmentRunner("final");
    });
  }

  if (ui.exportFinalExamWordBtn) {
    ui.exportFinalExamWordBtn.addEventListener("click", () => {
      exportAssessmentWord("final");
    });
  }

  if (ui.exportFinalExamGoogleBtn) {
    ui.exportFinalExamGoogleBtn.addEventListener("click", () => {
      void exportAssessmentGoogleDoc("final");
    });
  }

  if (ui.assessmentExitBtn) {
    ui.assessmentExitBtn.addEventListener("click", closeAssessmentRunner);
  }

  if (ui.assessmentPrevBtn) {
    ui.assessmentPrevBtn.addEventListener("click", () => moveAssessmentRunner(-1));
  }

  if (ui.assessmentNextBtn) {
    ui.assessmentNextBtn.addEventListener("click", advanceAssessmentRunner);
  }

  if (ui.assessmentCheckBtn) {
    ui.assessmentCheckBtn.addEventListener("click", () => {
      checkAssessmentRunnerAnswer();
    });
  }

  if (ui.assessmentSubmitBtn) {
    ui.assessmentSubmitBtn.addEventListener("click", finishAssessmentRunner);
  }

  if (ui.assessmentChoiceList) {
    ui.assessmentChoiceList.addEventListener("click", (event) => {
      if (!isAssessmentRunnerOpen() || state.assessmentRunner.completed) return;
      if (isFlashcardsRunnerSession()) return;
      const button = event.target.closest("button[data-choice]");
      if (!button) return;
      setAssessmentRunnerResponse(button.dataset.choice || "");
      renderAssessmentRunnerQuestion();
    });
  }

  if (ui.assessmentResponseInput) {
    ui.assessmentResponseInput.addEventListener("input", () => {
      setAssessmentRunnerResponse(ui.assessmentResponseInput.value);
    });

    ui.assessmentResponseInput.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      event.preventDefault();
      checkAssessmentRunnerAnswer();
    });
  }

  if (ui.voiceModeSelect) {
    ui.voiceModeSelect.addEventListener("change", () => {
      applyVoiceMode(ui.voiceModeSelect.value);
    });
  }

  if (ui.voiceAvatarSelect) {
    ui.voiceAvatarSelect.addEventListener("change", () => {
      applyAvatarStyle(ui.voiceAvatarSelect.value);
    });
  }

  if (ui.readQuestionAloudToggle) {
    ui.readQuestionAloudToggle.addEventListener("change", () => {
      state.readQuestionAloudK2 = Boolean(ui.readQuestionAloudToggle.checked);
      savePreference("numera_k2_question_read_aloud", state.readQuestionAloudK2 ? "1" : "0");
      if (!state.readQuestionAloudK2) {
        clearQueuedQuestionReadAloud();
        return;
      }
      if (state.started && state.currentQuestion && isEarlyLearnerGrade(state.currentQuestion.grade) && state.learningView === "question") {
        queueQuestionReadAloud(state.currentQuestion, Array.isArray(state.activeChoiceOptions) && state.activeChoiceOptions.length > 0, {
          deferReadAloudMs: 120
        });
      }
    });
  }

  if (ui.testVoiceBtn) {
    ui.testVoiceBtn.addEventListener("click", () => {
      speakFeedback("Voice check. Numera is ready to help you learn.");
    });
  }

  if (ui.personalVoiceInput) {
    ui.personalVoiceInput.addEventListener("change", () => {
      loadPersonalVoiceFiles(ui.personalVoiceInput.files);
    });
  }

  window.addEventListener("resize", () => {
    setupCanvasSize();
    if (isSessionLayoutActive()) {
      setSidebarOpen(state.sidebarOpen);
      return;
    }
    if (!isCompactLayout()) {
      setSidebarOpen(false);
    } else {
      setSidebarOpen(state.sidebarOpen);
    }
  });

  window.addEventListener(
    "scroll",
    () => {
      if (!isSessionLayoutActive() || !state.sidebarOpen) return;
      updateSessionSidebarTopOffset();
    },
    { passive: true }
  );

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (isAvatarShopRunnerOpen()) {
      event.preventDefault();
      closeAvatarShopRunner();
      return;
    }
    if (isAssessmentRunnerOpen()) {
      event.preventDefault();
      closeAssessmentRunner();
      return;
    }
    if (!isSessionLayoutActive() || !state.sidebarOpen) return;
    event.preventDefault();
    setSidebarOpen(false);
  });

  window.addEventListener("online", () => setConnectionState(true));
  window.addEventListener("offline", () => setConnectionState(false));

  if (supportsSpeechSynthesis()) {
    window.speechSynthesis.onvoiceschanged = () => {
      populateVoiceSelector();
      findTeacherVoice();
    };
  }
}

function registerServiceWorker() {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

function initializeDeviceFeatures() {
  const savedName = loadPreference("numera_student_name", "");
  const savedGradeRaw = loadPreference("numera_grade", "");
  const savedGrade = Number(savedGradeRaw);
  const savedPatGradeRaw = loadPreference("numera_pat_grade", String(state.patGrade));
  const savedPatGrade = Number(savedPatGradeRaw);
  const savedPatCourse = loadPreference("numera_pat_course", state.patCourse);
  if (savedName) {
    ui.studentName.value = savedName;
    state.studentName = savedName;
  }
  if (Number.isFinite(savedGrade) && savedGrade >= 0 && savedGrade <= 9) {
    state.grade = savedGrade;
    ui.gradeSelect.value = String(savedGrade);
  }
  if (Number.isFinite(savedPatGrade) && [6, 9, 12].includes(savedPatGrade)) {
    state.patGrade = savedPatGrade;
    if (ui.patGradeSelect) ui.patGradeSelect.value = String(savedPatGrade);
  }
  state.patCourse = savedPatCourse === "30-2" ? "30-2" : "30-1";
  if (ui.diplomaCourseSelect) ui.diplomaCourseSelect.value = state.patCourse;
  state.unitTestGrade = clamp(Number(state.grade || 0), 0, gradeLabels.length - 1);
  if (ui.unitTestGradeSelect) ui.unitTestGradeSelect.value = String(state.unitTestGrade);
  state.unitTestStrand = "all";
  state.unitTestOutcome = "all";
  renderUnitTestFilters();
  renderUnitTestSet();
  if (!state.multiplicationFlashcardsSet.length) {
    generateMultiplicationFlashcardsSet();
  } else {
    renderMultiplicationFlashcardsSet();
  }
  if (!state.divisionFlashcardsSet.length) {
    generateDivisionFlashcardsSet();
  } else {
    renderDivisionFlashcardsSet();
  }
  if (!state.additionFlashcardsSet.length) {
    generateAdditionFlashcardsSet();
  } else {
    renderAdditionFlashcardsSet();
  }
  if (!state.subtractionFlashcardsSet.length) {
    generateSubtractionFlashcardsSet();
  } else {
    renderSubtractionFlashcardsSet();
  }
  state.finalExamGrades = [state.unitTestGrade];
  state.finalExamSelectedOutcomes = [];
  renderFinalExamGradeToggles();
  renderFinalExamOutcomeChecklist();
  renderFinalExamSet();
  loadLearnerProfile(state.studentName, state.grade);
  initializeOutcomeStats();
  renderStrandAndOutcomeFilters();
  renderProgress();
  renderPatSources();

  state.avatarStyle = loadPreference("numera_avatar_style", state.avatarStyle);
  state.voiceMode = loadPreference("numera_voice_mode", state.voiceMode);
  state.selectedVoiceURI = loadPreference("numera_voice_uri", state.selectedVoiceURI);
  const savedQuestionReadAloud = normalize(loadPreference("numera_k2_question_read_aloud", state.readQuestionAloudK2 ? "1" : "0"));
  state.readQuestionAloudK2 = !["0", "false", "off", "no"].includes(savedQuestionReadAloud);
  if (ui.readQuestionAloudToggle) ui.readQuestionAloudToggle.checked = state.readQuestionAloudK2;
  const restoredVoiceClips = loadStoredPersonalVoiceClips();
  setConnectionState(state.isOnline);
  setSessionLayoutActive(Boolean(state.started));
  setSidebarOpen(false);
  applyAvatarStyle(state.avatarStyle);
  populateVoiceSelector();
  if (restoredVoiceClips.length) {
    const alternating = restoredVoiceClips.includes("welcome_male") && restoredVoiceClips.includes("welcome_female");
    setPersonalVoiceStatus(
      `Restored personal clips: ${restoredVoiceClips.join(", ")}.${alternating ? " Welcome intro will alternate male and female clips." : ""}`
    );
  }
  if (!ui.voiceModeSelect) {
    const modeValue = state.selectedVoiceURI !== "auto" ? `uri::${state.selectedVoiceURI}` : state.voiceMode;
    applyVoiceMode(modeValue);
  }
  registerServiceWorker();
  renderBillingStatus();
  applyEntitlementGate();
  handleBillingRedirectState();
  refreshBillingState({ silent: true });
}

function qaHooksEnabled() {
  if (typeof window === "undefined") return false;
  const host = String(window.location && window.location.hostname ? window.location.hostname : "");
  if (host === "localhost" || host === "127.0.0.1") return true;
  try {
    const params = new URLSearchParams(window.location.search || "");
    const value = normalize(params.get("qa") || params.get("quality") || "");
    return ["1", "true", "yes", "on"].includes(value);
  } catch (_) {
    return false;
  }
}

function attachQAHooks() {
  if (typeof window === "undefined" || !qaHooksEnabled()) return;
  window.__NUMERA_QA__ = {
    version: "2026.02",
    runQuestionBankAudit,
    sampleQuestionVariants,
    getOutcomesForGrade: (grade) => JSON.parse(JSON.stringify(getOutcomesForGrade(grade))),
    getStateSnapshot: () => ({
      started: Boolean(state.started),
      studentName: state.studentName,
      grade: state.grade,
      selectedStrand: state.selectedStrand,
      selectedOutcome: state.selectedOutcome,
      targetDifficulty: state.targetDifficulty,
      remediationOutcome: state.remediationOutcome,
      remediationConcept: state.remediationConcept
    }),
    getCurrentQuestion: () => questionAuditSnapshot(state.currentQuestion),
    getQuestionTemplateCount: () => questionTemplates.length
  };
}

attachQAHooks();

initializeGradeSelector();
initializeUnitTestGradeSelector();
initializeOutcomeStats();
renderStrandAndOutcomeFilters();
renderProgress();
renderPatSources();
renderPatSet();
renderUnitTestFilters();
renderUnitTestSet();
renderMultiplicationFlashcardsSet();
renderDivisionFlashcardsSet();
renderAdditionFlashcardsSet();
renderSubtractionFlashcardsSet();
renderFinalExamGradeToggles();
renderFinalExamOutcomeChecklist();
renderFinalExamSet();
renderCurriculumSources();
renderLearningScienceSources();
initializeSidebarAccordions();
bindEvents();
initializeDeviceFeatures();
setupCanvasSize();
setPenMode("pen");
setLearningEnabled(false);
setLearningView("onboarding");
setFeedbackVisual("idle", "Ready");
renderVoiceAvatar(false);
renderHeroStage(null);
renderProgress();

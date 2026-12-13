/* PLANET MANUAL card data, Chapter I (30 cards). Generated from docs/plans/ch1-script.md (final copy). badge is never VECTOR in Chapter I (badge audit). */
(function(root){
  root.RTP_DECK = { cards: [
 {
  "id": "c1.cond",
  "ch": 1,
  "sub": "I.1",
  "kind": "law",
  "title": "Heat flows down a temperature slope",
  "plain": "Heat moves through solid rock from hot to cold. The steeper the temperature slope, and the better the rock conducts, the faster the heat flows.",
  "eq": "q = k \\, \\Delta T / \\Delta z",
  "sym": [
   {
    "s": "q",
    "m": "heat flow per square metre",
    "u": "W/m²"
   },
   {
    "s": "k",
    "m": "thermal conductivity of the rock",
    "u": "W/(m·K)"
   },
   {
    "s": "\\Delta T",
    "m": "temperature difference",
    "u": "K"
   },
   {
    "s": "\\Delta z",
    "m": "depth difference",
    "u": "m"
   }
  ],
  "who": "Joseph Fourier",
  "when": "1822",
  "limits": "One-dimensional, straight up and down, so q is used as a size only. Only for heat moving through solid material; flowing rock carries heat much faster (I.2).",
  "stack": "",
  "bonus": false,
  "lesson": 1,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.skin",
  "ch": 1,
  "sub": "I.1",
  "kind": "law",
  "title": "The cooled skin grows with the square root of time",
  "plain": "A hot body cooling from its surface only cools a skin, and the skin thickens slowly: four times the time gives twice the depth. Rink ice and lava lakes follow the same rule.",
  "eq": "\\delta \\approx \\sqrt{\\kappa t}, \\quad \\kappa = k / (\\rho c)",
  "sym": [
   {
    "s": "\\delta",
    "m": "depth of the cooled skin",
    "u": "m"
   },
   {
    "s": "\\kappa",
    "m": "thermal diffusivity",
    "u": "m²/s"
   },
   {
    "s": "t",
    "m": "time since cooling began",
    "u": "s"
   },
   {
    "s": "\\rho",
    "m": "density",
    "u": "kg/m³"
   },
   {
    "s": "c",
    "m": "specific heat capacity",
    "u": "J/(kg·K)"
   }
  ],
  "who": "Fourier (diffusion); Kelvin (applied to Earth)",
  "when": "1822; 1862",
  "limits": "Conduction only, uniform rock, no heat sources, no flow.",
  "stack": "",
  "bonus": false,
  "lesson": 1,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.kelvin",
  "ch": 1,
  "sub": "I.1",
  "kind": "method",
  "title": "Kelvin's age from a borehole",
  "plain": "Measure how fast rock warms with depth. A young planet has a thin skin and a steep slope; an old one has a thick skin and a gentle slope. Turn the slope into a time.",
  "eq": "t = \\dfrac{\\Delta T^2}{\\pi \\kappa G^2}",
  "sym": [
   {
    "s": "t",
    "m": "time since the planet was molten",
    "u": "s"
   },
   {
    "s": "\\Delta T",
    "m": "starting temperature minus surface temperature",
    "u": "K"
   },
   {
    "s": "G",
    "m": "surface temperature gradient",
    "u": "K/m"
   },
   {
    "s": "\\kappa",
    "m": "thermal diffusivity",
    "u": "m²/s"
   },
   {
    "s": "\\pi",
    "m": "pi, about 3.14",
    "u": "none"
   }
  ],
  "who": "William Thomson (Lord Kelvin)",
  "when": "1862",
  "limits": "Assumes a solid planet that only conducts and has no heat source. Both assumptions fail (I.2).",
  "stack": "",
  "bonus": false,
  "lesson": 1,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.kelvin.d",
  "ch": 1,
  "sub": "I.1",
  "kind": "deep",
  "title": "DEEP MANUAL: the cooling half-space",
  "plain": "Kelvin solved the heat equation for rock that starts uniformly hot and has its surface held cold. The surface slope falls as one over the square root of time.",
  "eq": "\\frac{\\partial T}{\\partial t} = \\kappa \\frac{\\partial^2 T}{\\partial z^2}, \\; T = T_s + \\Delta T \\, \\mathrm{erf}\\!\\left(\\frac{z}{2\\sqrt{\\kappa t}}\\right), \\; G = \\left.\\frac{\\partial T}{\\partial z}\\right|_{0} = \\frac{\\Delta T}{\\sqrt{\\pi \\kappa t}}",
  "sym": [
   {
    "s": "\\mathrm{erf}",
    "m": "error function, rises from 0 to 1",
    "u": "none"
   },
   {
    "s": "z",
    "m": "depth",
    "u": "m"
   },
   {
    "s": "T_s",
    "m": "surface temperature",
    "u": "K"
   }
  ],
  "who": "Kelvin, after Fourier",
  "when": "1862",
  "limits": "Flat half-space approximation; fine while the skin is far thinner than Earth's radius.",
  "stack": "",
  "bonus": false,
  "lesson": 1,
  "lite": false,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.dep.6000",
  "ch": 1,
  "sub": "I.1",
  "kind": "deprecated",
  "title": "DEPRECATED: a 6,000-year Earth",
  "plain": "In 1650 James Ussher added up generations and reigns in written records and arrived at a creation date of 4004 BC. It was careful bookkeeping of the only records he had.",
  "eq": "",
  "sym": [],
  "who": "James Ussher",
  "when": "1650",
  "limits": "Written records reach back only a few thousand years. Rock layers, cooling and radioactive clocks keep far longer records. Replaced by radiometric ages (I.3, I.4).",
  "stack": "",
  "bonus": false,
  "lesson": 1,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.dep.kelvin",
  "ch": 1,
  "sub": "I.1",
  "kind": "deprecated",
  "title": "DEPRECATED: Kelvin's 20 to 40 million years",
  "plain": "A flawless calculation on two wrong assumptions: no heat source inside, and a solid interior that only conducts. Replaced by 4.54 billion years.",
  "eq": "t = \\Delta T^2 / (\\pi \\kappa G^2)",
  "sym": [],
  "who": "Lord Kelvin",
  "when": "1862 to 1897",
  "limits": "Wrong by a factor of about 100. Cold Case: Kelvin's Missing Heat, closed in Chapter III.",
  "stack": "",
  "bonus": false,
  "lesson": 1,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.radheat",
  "ch": 1,
  "sub": "I.2",
  "kind": "law",
  "title": "Radioactive rock makes its own heat",
  "plain": "Each kilogram of uranium, thorium or potassium keeps releasing heat as its unstable nuclei decay. Multiply by how much is there.",
  "eq": "P = m \\, h",
  "sym": [
   {
    "s": "P",
    "m": "heating power",
    "u": "W"
   },
   {
    "s": "m",
    "m": "mass of the element",
    "u": "kg"
   },
   {
    "s": "h",
    "m": "heat released per kilogram (U about 9.8 × 10⁻⁵, Th about 2.6 × 10⁻⁵, natural K about 3.5 × 10⁻⁹)",
    "u": "W/kg"
   }
  ],
  "who": "Marie Curie (radioactivity); Pierre Curie and Albert Laborde (radium heat)",
  "when": "1898; 1903",
  "limits": "Values for natural element mixes today; they were larger in the past.",
  "stack": "STACK LINK: Build the Suit, Chapter VIII (radioactivity and half-life).",
  "bonus": false,
  "lesson": 2,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.budget",
  "ch": 1,
  "sub": "I.2",
  "kind": "method",
  "title": "The planet's heat budget",
  "plain": "Heat out through the surface equals heat made inside plus heat the planet loses from storage. Earth today: about 47 TW out, about 20 TW made by decay.",
  "eq": "Q = q \\cdot 4\\pi R^2, \\quad Q = H_{\\text{rad}} + Q_{\\text{cooling}}",
  "sym": [
   {
    "s": "Q",
    "m": "total heat flow out",
    "u": "W"
   },
   {
    "s": "q",
    "m": "heat flow per square metre (about 0.09)",
    "u": "W/m²"
   },
   {
    "s": "R",
    "m": "Earth's radius, 6.371 × 10⁶",
    "u": "m"
   },
   {
    "s": "H_{\\text{rad}}",
    "m": "radioactive heat production",
    "u": "W"
   },
   {
    "s": "Q_{\\text{cooling}}",
    "m": "heat lost from storage",
    "u": "W"
   }
  ],
  "who": "Modern synthesis",
  "when": "20th century",
  "limits": "Radiogenic share is about 40 to 50%; geoneutrino measurements narrow it.",
  "stack": "",
  "bonus": false,
  "lesson": 2,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.fade",
  "ch": 1,
  "sub": "I.2",
  "kind": "law",
  "title": "The furnace burns down",
  "plain": "Every heat-making isotope halves on its own schedule, so early Earth made several times more heat than today. Run the clock backwards and the heat doubles every half-life.",
  "eq": "H(\\tau) = H_{\\text{now}} \\cdot 2^{\\tau / t_{1/2}}",
  "sym": [
   {
    "s": "H(\\tau)",
    "m": "heat production τ years ago",
    "u": "W"
   },
   {
    "s": "\\tau",
    "m": "time before present",
    "u": "yr"
   },
   {
    "s": "t_{1/2}",
    "m": "half-life",
    "u": "yr"
   }
  ],
  "who": "Follows from Rutherford and Soddy's decay law",
  "when": "1902",
  "limits": "Sum isotope by isotope; each has its own half-life.",
  "stack": "STACK LINK: Build the Suit, Chapter VIII.",
  "bonus": false,
  "lesson": 2,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.accrete",
  "ch": 1,
  "sub": "I.2",
  "kind": "law",
  "title": "Falling together makes heat",
  "plain": "Pulling scattered rock together under gravity releases energy as heat: enough, in Earth's case, to melt the planet many times over if none escaped.",
  "eq": "E = \\dfrac{3 G M^2}{5 R}",
  "sym": [
   {
    "s": "E",
    "m": "gravitational energy released",
    "u": "J"
   },
   {
    "s": "G",
    "m": "gravitational constant, 6.674 × 10⁻¹¹",
    "u": "N·m²/kg²"
   },
   {
    "s": "M",
    "m": "Earth's mass, 5.972 × 10²⁴",
    "u": "kg"
   },
   {
    "s": "R",
    "m": "Earth's radius",
    "u": "m"
   }
  ],
  "who": "Gravitational binding energy (19th-century physics)",
  "when": "1800s",
  "limits": "Uniform sphere. Most of this heat was radiated away during formation.",
  "stack": "Gravitational energy (M0 stack list)",
  "bonus": false,
  "lesson": 2,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.perry",
  "ch": 1,
  "sub": "I.2",
  "kind": "law",
  "title": "Flowing rock beats conducting rock",
  "plain": "If the interior can creep and churn, it carries heat to the base of a thin lid. The lid's thickness is set by the flow, not by the planet's age, so the surface stays steep for billions of years.",
  "eq": "q = k \\, (T_m - T_s) / \\delta_{\\text{lid}}",
  "sym": [
   {
    "s": "T_m",
    "m": "interior temperature",
    "u": "K"
   },
   {
    "s": "\\delta_{\\text{lid}}",
    "m": "thickness of the conducting lid",
    "u": "m"
   }
  ],
  "who": "John Perry",
  "when": "1895",
  "limits": "Full mechanism (mantle convection) arrives in Chapter III.",
  "stack": "",
  "bonus": false,
  "lesson": 2,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.accrete.d",
  "ch": 1,
  "sub": "I.2",
  "kind": "deep",
  "title": "DEEP MANUAL: building a planet shell by shell",
  "plain": "Add one thin shell at a time; each shell falls onto the sphere already built. Add up every shell.",
  "eq": "dE = \\frac{G\\,m(r)\\,dm}{r}, \\; m(r) = \\tfrac{4}{3}\\pi r^3 \\rho, \\; dm = 4\\pi r^2 \\rho\\,dr, \\; E = \\int_0^R \\tfrac{16}{3}\\pi^2 G \\rho^2 r^4 \\, dr = \\tfrac{16}{15}\\pi^2 G \\rho^2 R^5 = \\frac{3GM^2}{5R}",
  "sym": [
   {
    "s": "m(r)",
    "m": "mass inside radius r",
    "u": "kg"
   },
   {
    "s": "dm",
    "m": "mass of one thin shell",
    "u": "kg"
   },
   {
    "s": "\\rho",
    "m": "density (uniform)",
    "u": "kg/m³"
   }
  ],
  "who": "Classical mechanics",
  "when": "1800s",
  "limits": "Uniform density assumed.",
  "stack": "",
  "bonus": false,
  "lesson": 2,
  "lite": false,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.balance.d",
  "ch": 1,
  "sub": "I.2",
  "kind": "deep",
  "title": "DEEP MANUAL: the planet's thermal balance",
  "plain": "Stored heat changes at the rate income minus outgo. Exponentials in H make the early planet run hot.",
  "eq": "M c \\frac{dT_m}{dt} = \\sum_i H_i e^{-\\lambda_i (t - t_0)} - Q(t), \\quad \\mathrm{Ur} = H_{\\text{rad}} / Q",
  "sym": [
   {
    "s": "\\lambda_i",
    "m": "decay constant",
    "u": "1/yr"
   },
   {
    "s": "\\mathrm{Ur}",
    "m": "Urey ratio, income over outgo (about 0.3 to 0.5 for the mantle)",
    "u": "none"
   }
  ],
  "who": "Harold Urey (ratio); modern thermal-history models",
  "when": "1950s onward",
  "limits": "BONUS: Urey ratio value still debated.",
  "stack": "STACK LINK: Build the Suit, Chapter VIII.",
  "bonus": true,
  "lesson": 2,
  "lite": false,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.moonhit",
  "ch": 1,
  "sub": "I.2",
  "kind": "law",
  "title": "BONUS: The Bolide's big hit",
  "plain": "A Mars-sized body struck the young Earth; debris from the collision formed the Moon. It explains a large, iron-poor, dry Moon.",
  "eq": "",
  "sym": [],
  "who": "William Hartmann and Donald Davis; Alastair Cameron and William Ward",
  "when": "1975 to 1976",
  "limits": "Details of the impactor and the mixing are still argued.",
  "stack": "",
  "bonus": true,
  "lesson": 2,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.half",
  "ch": 1,
  "sub": "I.3",
  "kind": "law",
  "title": "Half-life: the same time for every halving",
  "plain": "In one half-life, half of whatever unstable atoms remain decay. It does not count down to zero; it halves, again and again.",
  "eq": "N = N_0 \\left(\\tfrac{1}{2}\\right)^{t / t_{1/2}}",
  "sym": [
   {
    "s": "N",
    "m": "parent atoms left",
    "u": "count"
   },
   {
    "s": "N_0",
    "m": "parent atoms at the start",
    "u": "count"
   },
   {
    "s": "t",
    "m": "time elapsed",
    "u": "yr"
   },
   {
    "s": "t_{1/2}",
    "m": "half-life",
    "u": "yr"
   }
  ],
  "who": "Ernest Rutherford and Frederick Soddy",
  "when": "1902 to 1903",
  "limits": "A statistical law: exact for huge numbers of atoms, meaningless for one atom.",
  "stack": "STACK LINK: Build the Suit, Chapter VIII (radioactivity and half-life).",
  "bonus": false,
  "lesson": 3,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.dpclock",
  "ch": 1,
  "sub": "I.3",
  "kind": "method",
  "title": "The daughter-to-parent clock",
  "plain": "Count the parent atoms left and the daughter atoms made. Their ratio tells you how many half-lives have passed, without ever knowing the starting number.",
  "eq": "\\frac{D}{P} = 2^{t / t_{1/2}} - 1, \\quad t = t_{1/2} \\log_2\\!\\left(1 + \\frac{D}{P}\\right)",
  "sym": [
   {
    "s": "D",
    "m": "daughter atoms made by decay",
    "u": "count"
   },
   {
    "s": "P",
    "m": "parent atoms left",
    "u": "count"
   },
   {
    "s": "\\log_2",
    "m": "how many doublings give this number",
    "u": "none"
   }
  ],
  "who": "Ernest Rutherford (idea, 1905); Bertram Boltwood (first uranium-lead ages, 1907); Arthur Holmes (1911)",
  "when": "1905 to 1911",
  "limits": "Assumes no daughter at the start and nothing gained or lost since (a closed system).",
  "stack": "STACK LINK: Build the Suit, Chapter VIII.",
  "bonus": false,
  "lesson": 3,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.uclocks",
  "ch": 1,
  "sub": "I.3",
  "kind": "constant",
  "title": "The two uranium clocks",
  "plain": "Uranium-238 decays to lead-206 slowly; uranium-235 decays to lead-207 about six times faster. Both live in the same crystal.",
  "eq": "t_{1/2}(^{238}\\mathrm{U}) = 4.468 \\times 10^9\\,\\mathrm{yr}, \\quad t_{1/2}(^{235}\\mathrm{U}) = 7.04 \\times 10^8\\,\\mathrm{yr}",
  "sym": [
   {
    "s": "^{238}\\mathrm{U}",
    "m": "uranium-238 (99.3% of natural uranium)",
    "u": "none"
   },
   {
    "s": "^{235}\\mathrm{U}",
    "m": "uranium-235 (0.72%)",
    "u": "none"
   }
  ],
  "who": "Measured by many labs; uranium-235 identified by Arthur Dempster",
  "when": "1935 onward",
  "limits": "Present-day ratio ²³⁸U/²³⁵U = 137.88.",
  "stack": "",
  "bonus": false,
  "lesson": 3,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.zircon",
  "ch": 1,
  "sub": "I.3",
  "kind": "method",
  "title": "Zircon: a clock that starts at zero",
  "plain": "Zircon takes uranium into its crystal (right size, right charge to replace zirconium) and shuts lead out. Any lead inside was made inside.",
  "eq": "",
  "sym": [],
  "who": "Mineral physics; zircon dating developed through the 20th century",
  "when": "1950s onward",
  "limits": "Cracks let lead escape; old cores can hide inside younger rims.",
  "stack": "",
  "bonus": false,
  "lesson": 3,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.concord",
  "ch": 1,
  "sub": "I.3",
  "kind": "method",
  "title": "Two clocks must agree",
  "plain": "Plot one clock against the other as time runs and you get a curve. A grain on the curve is trustworthy. A grain below it has lost lead.",
  "eq": "\\frac{^{206}\\mathrm{Pb}^*}{^{238}\\mathrm{U}} = 2^{t / 4.468} - 1, \\quad \\frac{^{207}\\mathrm{Pb}^*}{^{235}\\mathrm{U}} = 2^{t / 0.704} - 1 \\; (t \\text{ in billions of years})",
  "sym": [
   {
    "s": "\\mathrm{Pb}^*",
    "m": "lead made by decay",
    "u": "count"
   }
  ],
  "who": "George Wetherill",
  "when": "1956",
  "limits": "Lead loss pulls points toward the origin along a straight chord.",
  "stack": "",
  "bonus": false,
  "lesson": 3,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.timescale",
  "ch": 1,
  "sub": "I.3",
  "kind": "record",
  "title": "The first geological time scale with numbers",
  "plain": "Holmes lined up layers that geologists had ordered by hand and pinned ages on them with radioactive clocks.",
  "eq": "",
  "sym": [],
  "who": "Arthur Holmes",
  "when": "1913 (first), 1947 and 1960 (revisions)",
  "limits": "Early ages had large errors; the order of the layers held up.",
  "stack": "",
  "bonus": false,
  "lesson": 3,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.dpclock.d",
  "ch": 1,
  "sub": "I.3",
  "kind": "deep",
  "title": "DEEP MANUAL: the decay law from one rule",
  "plain": "Each atom has the same chance per second of decaying, so the rate of loss is proportional to how many are left. Solve it.",
  "eq": "\\frac{dN}{dt} = -\\lambda N \\Rightarrow N = N_0 e^{-\\lambda t}, \\; t_{1/2} = \\frac{\\ln 2}{\\lambda}, \\; D = N(e^{\\lambda t} - 1), \\; t = \\frac{1}{\\lambda} \\ln\\!\\left(1 + \\frac{D}{P}\\right)",
  "sym": [
   {
    "s": "\\lambda",
    "m": "decay constant (²³⁸U: 1.55125 × 10⁻¹⁰; ²³⁵U: 9.8485 × 10⁻¹⁰)",
    "u": "1/yr"
   },
   {
    "s": "e",
    "m": "Euler's number, about 2.718",
    "u": "none"
   },
   {
    "s": "\\ln",
    "m": "natural logarithm",
    "u": "none"
   }
  ],
  "who": "Rutherford and Soddy",
  "when": "1902",
  "limits": "Same closed-system assumption.",
  "stack": "STACK LINK: Build the Suit, Chapter VIII.",
  "bonus": false,
  "lesson": 3,
  "lite": false,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.blank",
  "ch": 1,
  "sub": "I.4",
  "kind": "method",
  "title": "The lab blank",
  "plain": "Run the whole procedure with no sample at all. Whatever lead turns up came from your lab. Subtract it from every real measurement.",
  "eq": "m_{\\text{true}} = m_{\\text{measured}} - m_{\\text{blank}}",
  "sym": [
   {
    "s": "m",
    "m": "mass of lead",
    "u": "ng"
   }
  ],
  "who": "Clair Patterson",
  "when": "1950s",
  "limits": "Only works if the blank is small and steady compared with the sample.",
  "stack": "",
  "bonus": false,
  "lesson": 4,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.isochron",
  "ch": 1,
  "sub": "I.4",
  "kind": "method",
  "title": "The lead-lead isochron",
  "plain": "Divide both decay-made leads by lead-204, which no decay makes. Samples that formed together from the same starting lead fall on one straight line whose slope depends only on their age.",
  "eq": "S = \\frac{1}{137.88} \\cdot \\frac{2^{t/0.704} - 1}{2^{t/4.468} - 1} \\quad (t \\text{ in billions of years})",
  "sym": [
   {
    "s": "S",
    "m": "slope of ²⁰⁷Pb/²⁰⁴Pb against ²⁰⁶Pb/²⁰⁴Pb",
    "u": "none"
   },
   {
    "s": "137.88",
    "m": "today's ²³⁸U/²³⁵U ratio",
    "u": "none"
   },
   {
    "s": "t",
    "m": "age",
    "u": "billion yr"
   }
  ],
  "who": "Friedrich Houtermans and Arthur Holmes (model, 1946); Clair Patterson (meteorites, 1953 to 1956)",
  "when": "1946 to 1956",
  "limits": "All samples must share one starting lead and stay closed systems.",
  "stack": "",
  "bonus": false,
  "lesson": 4,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.age",
  "ch": 1,
  "sub": "I.4",
  "kind": "constant",
  "title": "The age of the Earth",
  "plain": "Earth formed with the meteorites. Patterson's 1956 value has barely moved.",
  "eq": "t_{\\oplus} = 4.54 \\pm 0.05 \\times 10^9\\,\\mathrm{yr}",
  "sym": [
   {
    "s": "t_{\\oplus}",
    "m": "age of the Earth",
    "u": "yr"
   }
  ],
  "who": "Clair Patterson (4.55 ± 0.07 billion years)",
  "when": "1956; modern value from many methods",
  "limits": "Dates the formation of the Solar System's solids and Earth's lead; the oldest solids are about 4.567 billion years old.",
  "stack": "",
  "bonus": false,
  "lesson": 4,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.cdt",
  "ch": 1,
  "sub": "I.4",
  "kind": "constant",
  "title": "Canyon Diablo: the starting lead",
  "plain": "Iron-sulfide nodules (troilite) inside the Canyon Diablo iron meteorite hold almost no uranium, so their lead never grew. It is the Solar System's starting lead.",
  "eq": "\\left(\\tfrac{^{206}\\mathrm{Pb}}{^{204}\\mathrm{Pb}}\\right)_0 = 9.307, \\quad \\left(\\tfrac{^{207}\\mathrm{Pb}}{^{204}\\mathrm{Pb}}\\right)_0 = 10.294",
  "sym": [],
  "who": "Patterson (1953 to 1956); refined by later labs",
  "when": "1956; 1973 refinement",
  "limits": "The meteorite made Meteor Crater, Arizona, about 50,000 years ago.",
  "stack": "",
  "bonus": false,
  "lesson": 4,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.leadrecord",
  "ch": 1,
  "sub": "I.4",
  "kind": "record",
  "title": "Lead in the modern world",
  "plain": "Clean methods showed modern lead in air, seawater and ice far above natural levels, mostly from leaded gasoline. After phase-out, measured blood lead fell steeply.",
  "eq": "",
  "sym": [],
  "who": "Clair Patterson",
  "when": "1965 onward; US on-road phase-out complete 1996",
  "limits": "Full measurement story in Chapter IX.",
  "stack": "",
  "bonus": false,
  "lesson": 4,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "c1.isochron.d",
  "ch": 1,
  "sub": "I.4",
  "kind": "deep",
  "title": "DEEP MANUAL: why the isochron is a straight line",
  "plain": "Write each decay-made lead with its own exponential, divide one by the other, and the uranium amount cancels.",
  "eq": "\\frac{^{207}\\mathrm{Pb}}{^{204}\\mathrm{Pb}} - a_0 = \\frac{^{235}\\mathrm{U}}{^{204}\\mathrm{Pb}}(e^{\\lambda_{235} t} - 1), \\; \\frac{^{206}\\mathrm{Pb}}{^{204}\\mathrm{Pb}} - b_0 = \\frac{^{238}\\mathrm{U}}{^{204}\\mathrm{Pb}}(e^{\\lambda_{238} t} - 1), \\; S = \\frac{1}{137.88}\\frac{e^{\\lambda_{235}t} - 1}{e^{\\lambda_{238}t} - 1}",
  "sym": [
   {
    "s": "a_0, b_0",
    "m": "starting ratios (Canyon Diablo)",
    "u": "none"
   },
   {
    "s": "\\lambda_{235}, \\lambda_{238}",
    "m": "decay constants",
    "u": "1/yr"
   }
  ],
  "who": "Houtermans; Patterson",
  "when": "1946; 1956",
  "limits": "BONUS: solving S for t has no neat formula; the tool iterates.",
  "stack": "",
  "bonus": true,
  "lesson": 4,
  "lite": false,
  "deep": true,
  "badge": ""
 },
 {
  "id": "tool.ln",
  "ch": 1,
  "sub": "tool",
  "kind": "tool",
  "title": "e and ln",
  "plain": "e (about 2.718) is the growth number for anything that changes in proportion to its size. ln undoes it: ln(e^x) = x. Handy fact: ln 2 ≈ 0.693, so a half-life is 0.693 divided by the decay constant.",
  "eq": "\\ln(e^x) = x, \\quad t_{1/2} = \\frac{\\ln 2}{\\lambda}",
  "sym": [
   {
    "s": "e",
    "m": "Euler's number",
    "u": "none"
   },
   {
    "s": "\\ln",
    "m": "natural logarithm",
    "u": "none"
   }
  ],
  "who": "Leonhard Euler (named e)",
  "when": "1730s",
  "limits": "",
  "stack": "",
  "bonus": false,
  "lesson": 0,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "tool.log",
  "ch": 1,
  "sub": "tool",
  "kind": "tool",
  "title": "log: counting powers",
  "plain": "log₁₀ counts powers of ten (log₁₀ 1000 = 3); log₂ counts doublings (log₂ 8 = 3). The deep-time dial is logarithmic: each tick is ten times the last.",
  "eq": "\\log_b(b^x) = x, \\quad \\log_2 y = \\frac{\\ln y}{\\ln 2}",
  "sym": [
   {
    "s": "b",
    "m": "base",
    "u": "none"
   }
  ],
  "who": "John Napier",
  "when": "1614",
  "limits": "",
  "stack": "",
  "bonus": false,
  "lesson": 0,
  "lite": true,
  "deep": true,
  "badge": ""
 },
 {
  "id": "tool.sqrt",
  "ch": 1,
  "sub": "tool",
  "kind": "tool",
  "title": "Square root",
  "plain": "√x is the number that times itself gives x. Anything that grows with √t needs four times the time to double.",
  "eq": "\\sqrt{4t} = 2\\sqrt{t}",
  "sym": [],
  "who": "Ancient mathematics",
  "when": "Antiquity",
  "limits": "",
  "stack": "",
  "bonus": false,
  "lesson": 0,
  "lite": true,
  "deep": true,
  "badge": ""
 }
] };
})(typeof window !== "undefined" ? window : globalThis);

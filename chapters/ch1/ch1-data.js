/* Chapter I copy (final, from docs/plans/ch1-script.md): story panels, lesson headers, FIRMWARE NOTES, SYSTEM STABLE card. */
(function(root){
  var D = {
 "lessons": {
  "1": {
   "title": "Kelvin's Cooling Ball",
   "q": "If Earth started molten and only cooled, how old can it be?",
   "hook": "Why the greatest physicist of Victorian Britain calculated Earth was only tens of millions of years old, and why Darwin and the geologists knew something was missing.",
   "constraint": "rock gets hotter as you go down (about 25 to 30 °C per kilometre near the surface). A hot planet leaking heat is a planet cooling down, so the leak rate should say how long it has been cooling."
  },
  "2": {
   "title": "The Hidden Furnace",
   "q": "Is there a refill for the planet's heat, and is the tank even the right model?",
   "hook": "Radioactivity (STACK LINK: *Build the Suit* Chapter VIII) supplies internal heat that breaks Kelvin's assumption of a passively cooling rock, and a flowing interior breaks the other one.",
   "constraint": "Earth leaks about 47 terawatts through its surface today (about 0.09 W per square metre over 5.1 × 10¹⁴ m²). Show me the energy budget."
  },
  "3": {
   "title": "Clocks in Crystals",
   "q": "How can a half-life turn a rock into a stopwatch?",
   "hook": "Half-lives, zircon crystals, uranium-to-lead decay and Arthur Holmes's geological time scale. Derive the daughter-to-parent ratio clock before naming radiometric dating.",
   "constraint": "you can never count the atoms a rock started with. You can only count what is left and what it turned into."
  },
  "4": {
   "title": "Patterson's Clean Room",
   "q": "How do you date a planet that keeps erasing its own rocks?",
   "hook": "Clair Patterson's obsessive fight against stray lead, using lead from the Canyon Diablo iron meteorite to pin Earth's age at 4.55 billion years, and his later fight against leaded gasoline.",
   "constraint": "Earth recycles its surface. No rock from its first moments survives, so the birthday has to come from something else."
  }
 },
 "story": {
  "1": [
   {
    "id": "I.1-P1",
    "n": 1,
    "type": "LAB",
    "img": "p1.jpg",
    "alt": "Deep Time Control at night",
    "lines": [
     {
      "s": "n",
      "t": "CLOCK & INTERIOR HEAT: OFFLINE. PLANET AGE: UNKNOWN."
     },
     {
      "s": "v",
      "t": "First shift, and the planet won't tell you how old it is."
     },
     {
      "s": "a",
      "t": "Can't we just check the save-file date?"
     },
     {
      "s": "v",
      "t": "No save file. Just rock."
     }
    ]
   },
   {
    "id": "I.1-P2",
    "n": 2,
    "type": "LAB",
    "img": "p2.jpg",
    "alt": "Same room, chaos",
    "lines": [
     {
      "s": "f",
      "t": "Dial to 4.5 million years. Easy."
     },
     {
      "s": "n",
      "t": "WARNING: PLANET RE-MELTING. … OVERCORRECTED: 4.5 TRILLION. SUN BURNED OUT. CONSOLE FROZEN."
     },
     {
      "s": "f",
      "t": "Billion! I meant billion!"
     },
     {
      "s": "v",
      "t": "Factor of a thousand, Dusty. Each way."
     }
    ]
   },
   {
    "id": "I.1-P3",
    "n": 3,
    "type": "LAB",
    "img": "p3.jpg",
    "alt": "Rox holds a glowing-hot basalt cobble in long steel tongs over a workbench; a borehole cutaway hologram beside it shows warm colours deepening with depth",
    "lines": [
     {
      "s": "v",
      "t": "Constraint. Dig down and rock warms about 1 °C every 30 to 40 metres."
     },
     {
      "s": "a",
      "t": "So the planet's still cooling off. A puck straight out of the freezer, in reverse."
     },
     {
      "s": "v",
      "t": "If it started molten and only cools, the cooling is a clock."
     }
    ]
   },
   {
    "id": "I.1-P4",
    "n": 4,
    "type": "HIST",
    "img": "p4.jpg",
    "alt": "Glasgow University, 1862",
    "lines": [
     {
      "s": "n",
      "t": "Glasgow, 1862. William Thomson, later Lord Kelvin: the top physicist in Britain."
     },
     {
      "s": "n",
      "t": "His inputs: a molten start, solid rock that only conducts heat, and temperatures measured in mines."
     },
     {
      "s": "n",
      "t": "His output: Earth is 20 to 400 million years old. Best guess: about 100."
     }
    ]
   },
   {
    "id": "I.1-P5",
    "n": 5,
    "type": "LAB",
    "img": "p5.jpg",
    "alt": "Avram at the COOLING BALL toy: a large holographic cutaway sphere, the deep interior glowing orange, a thin cooled blue skin at the surface",
    "lines": [
     {
      "s": "v",
      "t": "Heat only leaks out through the cooled skin. And the skin thickens slowly."
     },
     {
      "s": "a",
      "t": "Rink ice. A slab twice as thick takes four times as long to freeze."
     },
     {
      "s": "v",
      "t": "Depth grows with the square root of time. Kelvin turned that into a stopwatch."
     }
    ]
   },
   {
    "id": "I.1-P6",
    "n": 6,
    "type": "HIST",
    "img": "p6.jpg",
    "alt": "Down House, Kent, 1859",
    "lines": [
     {
      "s": "n",
      "t": "Kent, 1859. Charles Darwin estimates one valley in southern England took about 300 million years to erode."
     },
     {
      "s": "n",
      "t": "Geologists stacking rock layers want even more time."
     },
     {
      "s": "n",
      "t": "Kelvin answers: the physics forbids it. Darwin calls Kelvin's age one of his sorest troubles."
     }
    ]
   },
   {
    "id": "I.1-P7",
    "n": 7,
    "type": "HIST",
    "img": "p7.jpg",
    "alt": "A Victorian lecture hall, 1897",
    "lines": [
     {
      "s": "n",
      "t": "1897. Older and still sure, Kelvin tightens his number: 20 to 40 million years."
     },
     {
      "s": "n",
      "t": "The maths is flawless. So the bug is in the inputs."
     }
    ]
   },
   {
    "id": "I.1-P8",
    "n": 8,
    "type": "LAB",
    "img": "p8.jpg",
    "alt": "Back in Deep Time Control",
    "lines": [
     {
      "s": "v",
      "t": "Physics this good, answer this wrong. That's a bug report."
     },
     {
      "s": "a",
      "t": "So which input is bugged?"
     },
     {
      "s": "v",
      "t": "Find out."
     },
     {
      "s": "n",
      "t": "COLD CASE OPENED: KELVIN'S MISSING HEAT."
     }
    ]
   }
  ],
  "2": [
   {
    "id": "I.2-P1",
    "n": 9,
    "type": "LAB",
    "img": "p9.jpg",
    "alt": "Rox projects a glowing energy-budget bar above the console: a tall bar of outgoing heat, an empty space beside it where income should be",
    "lines": [
     {
      "s": "v",
      "t": "Show me the energy budget. Earth leaks about 47 terawatts through its surface. Right now."
     },
     {
      "s": "a",
      "t": "And Kelvin's tank has no refill."
     },
     {
      "s": "v",
      "t": "So go find one."
     }
    ]
   },
   {
    "id": "I.2-P2",
    "n": 10,
    "type": "HIST",
    "img": "p10.jpg",
    "alt": "Paris, about 1900, a draughty wooden shed laboratory with a leaking glass roof",
    "lines": [
     {
      "s": "n",
      "t": "Paris, 1898. Marie Curie names the effect radioactivity and, with Pierre Curie, discovers polonium and radium."
     },
     {
      "s": "n",
      "t": "1903: Pierre Curie and Albert Laborde find radium salts give off heat nonstop, with no fuel going in."
     },
     {
      "s": "n",
      "t": "STACK LINK: Build the Suit, Chapter VIII."
     }
    ]
   },
   {
    "id": "I.2-P3",
    "n": 11,
    "type": "LAB",
    "img": "p11.jpg",
    "alt": "Avram at the console with a holographic cluster of atomic nuclei above his palm; a few nuclei flash and fire tiny bright particles that slow down and glow warm in surrounding grey ",
    "lines": [
     {
      "s": "a",
      "t": "So every atom's a loot box. Random drop, energy out."
     },
     {
      "s": "v",
      "t": "Analogy noted, now drop it. Unstable nuclei decay, and the particles they fire dump their energy as heat in the rock."
     },
     {
      "s": "v",
      "t": "No fuel, no switch. For billions of years."
     }
    ]
   },
   {
    "id": "I.2-P4",
    "n": 12,
    "type": "HIST",
    "img": "p12.jpg",
    "alt": "London, 1895",
    "lines": [
     {
      "s": "n",
      "t": "1895. John Perry, once Kelvin's assistant, questions a different input: the inside of the planet."
     },
     {
      "s": "n",
      "t": "If the deep Earth moves heat faster than solid rock conducts it, the surface stays steep far longer."
     },
     {
      "s": "n",
      "t": "Billions of years, not millions. Kelvin is unconvinced, and few others take it up."
     }
    ]
   },
   {
    "id": "I.2-P5",
    "n": 13,
    "type": "HIST",
    "img": "p13.jpg",
    "alt": "London, 1904, the Royal Institution lecture theatre: steep curved wooden tiers of seats",
    "lines": [
     {
      "s": "n",
      "t": "London, 1904. Ernest Rutherford lectures on radioactivity. Kelvin, 80, sits in the front row."
     },
     {
      "s": "n",
      "t": "Rutherford: Kelvin's limit only holds if no new heat source turns up. Here is one."
     },
     {
      "s": "n",
      "t": "Kelvin, who had dozed off, wakes and beams. He never accepts the fix."
     }
    ]
   },
   {
    "id": "I.2-P6",
    "n": 14,
    "type": "LAB",
    "img": "p14.jpg",
    "alt": "The COOLING BALL toy upgraded: the cutaway sphere now shows slow glowing convection loops in the mantle and scattered warm sparks of radioactive heat in the crust",
    "lines": [
     {
      "s": "v",
      "t": "Two broken inputs. No heat source, and no flow inside."
     },
     {
      "s": "a",
      "t": "Turn both on and the planet's still hot at 4.5 billion."
     },
     {
      "s": "v",
      "t": "Turn on one at a time and measure what's left of Kelvin's problem. That's your toy."
     }
    ]
   },
   {
    "id": "I.2-P7",
    "n": 15,
    "type": "LAB",
    "img": "p15.jpg",
    "alt": "The great window shows the newborn Earth: a red-hot magma-ocean world",
    "lines": [
     {
      "s": "n",
      "t": "TROUBLEMAKER: THE BOLIDE. \"Incoming!\""
     },
     {
      "s": "v",
      "t": "Starting heat: rubble falling together, iron sinking to the core, then one giant hit that makes the Moon."
     },
     {
      "s": "a",
      "t": "Enough energy to melt the planet several times over."
     },
     {
      "s": "v",
      "t": "And it all leaks away unless something tops it up."
     }
    ]
   },
   {
    "id": "I.2-P8",
    "n": 16,
    "type": "LAB",
    "img": "p16.jpg",
    "alt": "Calm after the impact",
    "lines": [
     {
      "s": "v",
      "t": "Decay supplies about half of Earth's heat flow today. The rest is heat left over from formation."
     },
     {
      "s": "a",
      "t": "So the tank has a refill, and a pump."
     },
     {
      "s": "v",
      "t": "You've met the refill. The pump gets a proper look in Chapter III."
     },
     {
      "s": "n",
      "t": "COLD CASE: KELVIN'S MISSING HEAT. STATUS: PARTIAL."
     }
    ]
   }
  ],
  "3": [
   {
    "id": "I.3-P1",
    "n": 17,
    "type": "LAB",
    "img": "p17.jpg",
    "alt": "Close on a binocular microscope at a lab bench; the eyepiece view projected as a hologram shows a single tiny honey-coloured zircon crystal, sharply faceted",
    "lines": [
     {
      "s": "v",
      "t": "The furnace is also a clock. Uranium turns into lead at a fixed rate."
     },
     {
      "s": "a",
      "t": "Fixed? You said each atom's random."
     },
     {
      "s": "v",
      "t": "Each one is. A billion billion of them aren't."
     }
    ]
   },
   {
    "id": "I.3-P2",
    "n": 18,
    "type": "LAB",
    "img": "p18.jpg",
    "alt": "Avram at the HALF-LIFE CLOCK toy: a large glowing grid of atoms, bright parent atoms flicking to dim daughter atoms in a random scatter; a holographic bar beside the grid shrinking",
    "lines": [
     {
      "s": "a",
      "t": "Like a respawn timer where you only know the average."
     },
     {
      "s": "n",
      "t": "1,000 → 500 → 250 → 125. Same time for every halving."
     },
     {
      "s": "a",
      "t": "It doesn't count down. It halves."
     }
    ]
   },
   {
    "id": "I.3-P3",
    "n": 19,
    "type": "LAB",
    "img": "p19.jpg",
    "alt": "Avram holds a small stopwatch, the hologram grid now split into bright parent and dim daughter atoms with a ratio bar between them",
    "lines": [
     {
      "s": "a",
      "t": "A penalty clock counts down two minutes flat. This one never hits zero."
     },
     {
      "s": "v",
      "t": "So what can you count, if not the start?"
     },
     {
      "s": "a",
      "t": "What's left, and what it turned into. One daughter per parent: one half-life. Three per parent: two."
     }
    ]
   },
   {
    "id": "I.3-P4",
    "n": 20,
    "type": "LAB",
    "img": "p20.jpg",
    "alt": "Dusty's cluttered desk: rock slabs, sticky notes, a desk globe",
    "lines": [
     {
      "s": "f",
      "t": "Found the perfect clock crystal! It's packed with lead already."
     },
     {
      "s": "v",
      "t": "Then you can't tell lead it started with from lead the clock made."
     },
     {
      "s": "a",
      "t": "We need a crystal that refuses lead when it grows."
     },
     {
      "s": "n",
      "t": "CANDIDATE: ZIRCON."
     }
    ],
    "trilobite": {
     "x": 0.06,
     "y": 0.7,
     "w": 0.12,
     "h": 0.14
    }
   },
   {
    "id": "I.3-P5",
    "n": 21,
    "type": "LAB",
    "img": "p21.jpg",
    "alt": "A holographic close-up of a crystal lattice: neat rows of atoms; one large glowing atom slots snugly into a lattice site while a differently coloured, larger atom bounces off the s",
    "lines": [
     {
      "s": "v",
      "t": "Uranium has the right size and charge to sit where zirconium goes. Lead doesn't fit."
     },
     {
      "s": "a",
      "t": "So any lead inside got made inside. The stopwatch starts at zero."
     },
     {
      "s": "v",
      "t": "And zircons survive erosion, heat and pressure. That's radiometric dating."
     }
    ]
   },
   {
    "id": "I.3-P6",
    "n": 22,
    "type": "HIST",
    "img": "p22.jpg",
    "alt": "London, 1911, a laboratory at Imperial College",
    "lines": [
     {
      "s": "n",
      "t": "London, 1911. Arthur Holmes, 21, measures uranium and lead in old minerals."
     },
     {
      "s": "n",
      "t": "His oldest age: about 1.6 billion years, already 40 times older than Kelvin allowed."
     },
     {
      "s": "n",
      "t": "1913: his book lines rock ages up on one timeline, the first geological time scale with numbers."
     }
    ]
   },
   {
    "id": "I.3-P7",
    "n": 23,
    "type": "HIST",
    "img": "p23.jpg",
    "alt": "Edinburgh, 1940s, a university study",
    "lines": [
     {
      "s": "n",
      "t": "Holmes keeps refining it for decades, often short of money and support."
     },
     {
      "s": "n",
      "t": "By 1946 his estimate for Earth: about 3.35 billion years, and climbing."
     }
    ]
   },
   {
    "id": "I.3-P8",
    "n": 24,
    "type": "LAB",
    "img": "p24.jpg",
    "alt": "Avram at the HALF-LIFE CLOCK with two clock faces glowing side by side above one zircon hologram, one ticking fast and one slow",
    "lines": [
     {
      "s": "v",
      "t": "Every zircon carries two uranium clocks, running at different speeds."
     },
     {
      "s": "a",
      "t": "If both clocks agree, nobody tampered with the evidence."
     },
     {
      "s": "v",
      "t": "If they don't, something leaked. Spot it, or I mark you down."
     }
    ]
   }
  ],
  "4": [
   {
    "id": "I.4-P1",
    "n": 25,
    "type": "LAB",
    "img": "p25.jpg",
    "alt": "Rox projects a hologram of the globe with crust being pulled down at ocean trenches and new crust forming at ridges, layers eroding",
    "lines": [
     {
      "s": "v",
      "t": "Oldest rock: about 4 billion years. Oldest grain: 4.4. Neither is the birthday."
     },
     {
      "s": "a",
      "t": "Plates and erosion keep wiping the save."
     },
     {
      "s": "v",
      "t": "So date something that formed with Earth and never got recycled."
     }
    ]
   },
   {
    "id": "I.4-P2",
    "n": 26,
    "type": "HIST",
    "img": "p26.jpg",
    "alt": "University of Chicago, 1948, a cramped chemistry lab",
    "lines": [
     {
      "s": "n",
      "t": "Chicago, 1948. Harrison Brown hands graduate student Clair Patterson a job: measure the lead in a meteorite."
     },
     {
      "s": "n",
      "t": "Iron meteorites hold almost no uranium, so their lead is a snapshot of the Solar System's starting lead."
     },
     {
      "s": "n",
      "t": "Brown expects a quick result. It takes years."
     }
    ]
   },
   {
    "id": "I.4-P3",
    "n": 27,
    "type": "HIST",
    "img": "p27.jpg",
    "alt": "Late-night 1950 laboratory: Patterson alone at a bench with rows of glass beakers under a single lamp; fine dust motes glowing in the lamp beam all around him",
    "lines": [
     {
      "s": "n",
      "t": "His lead numbers come out too high, and never the same twice."
     },
     {
      "s": "n",
      "t": "The culprit: lead in the air, the dust, the glassware, the reagents, his own hair."
     }
    ]
   },
   {
    "id": "I.4-P4",
    "n": 28,
    "type": "HIST",
    "img": "p28.jpg",
    "alt": "Pasadena, early 1950s, an early ultra-clean laboratory: bare scrubbed surfaces, filtered-air vents, quartz glass stills distilling acid",
    "lines": [
     {
      "s": "n",
      "t": "Pasadena, early 1950s. Patterson builds one of the first ultra-clean labs."
     },
     {
      "s": "n",
      "t": "Filtered air. Acids distilled again and again. Everything scrubbed. Visitors are told: touch nothing."
     },
     {
      "s": "a",
      "t": "Anti-cheat for chemistry."
     }
    ]
   },
   {
    "id": "I.4-P5",
    "n": 29,
    "type": "LAB",
    "img": "p29.jpg",
    "alt": "Avram at the HALF-LIFE CLOCK in Clean Room Mode: data points on a holographic plot surrounded by speckled noise",
    "lines": [
     {
      "s": "f",
      "t": "I suited up for solidarity!"
     },
     {
      "s": "v",
      "t": "Your sleeve's in the sample, Dusty."
     },
     {
      "s": "a",
      "t": "One fingerprint of lead and the age shifts by millions of years."
     },
     {
      "s": "n",
      "t": "BLANK: the lead your own lab adds. Measure it. Subtract it."
     }
    ]
   },
   {
    "id": "I.4-P6",
    "n": 30,
    "type": "LAB",
    "img": "p30.jpg",
    "alt": "A clean holographic plot: several glowing points falling on one straight sloped line",
    "lines": [
     {
      "s": "v",
      "t": "One kind of lead, lead-204, is made by no decay at all. Use it as the yardstick."
     },
     {
      "s": "a",
      "t": "Plot both decay-made leads against it, and samples with one birthday land on one line."
     },
     {
      "s": "v",
      "t": "The slope depends only on time. That's the isochron."
     }
    ]
   },
   {
    "id": "I.4-P7",
    "n": 31,
    "type": "HIST",
    "img": "p31.jpg",
    "alt": "A national laboratory near Chicago, 1953: a large 1950s mass spectrometer with a curved magnet, valves and analogue dials, cables everywhere",
    "lines": [
     {
      "s": "n",
      "t": "1953. Lead from the Canyon Diablo meteorite, the iron that blasted Arizona's Meteor Crater, finally reads clean."
     },
     {
      "s": "n",
      "t": "Meteorites and Earth sit on one line: 4.55 billion years. Published 1956. Today's best value: 4.54."
     }
    ]
   },
   {
    "id": "I.4-P8",
    "n": 32,
    "type": "HIST",
    "img": "p32.jpg",
    "alt": "Greenland ice sheet, mid-1960s: a field camp of canvas tents and a drilling tower on blinding white snow",
    "lines": [
     {
      "s": "n",
      "t": "Second fight. His clean methods show lead in modern air, seawater and ice far above natural, mostly from leaded gasoline."
     },
     {
      "s": "n",
      "t": "Greenland ice: hundreds of times more lead than ancient layers. He faces heavy pushback, and keeps measuring."
     },
     {
      "s": "n",
      "t": "US gasoline for cars is lead-free by 1996. Average blood lead falls by more than 90%."
     }
    ]
   },
   {
    "id": "I.4-P9",
    "n": 33,
    "type": "LAB",
    "img": "p33.jpg",
    "alt": "Deep Time Control at dawn: the CLOCK & INTERIOR HEAT gauge glows steady green; the globe in the window looks calm and blue with a thin cooled crust",
    "lines": [
     {
      "s": "n",
      "t": "CLOCK & INTERIOR HEAT: SYSTEM STABLE. PLANET AGE: 4.54 BILLION YEARS."
     },
     {
      "s": "a",
      "t": "From 100 million to 4.54 billion. Two bad inputs and one very clean room."
     },
     {
      "s": "v",
      "t": "… Acceptable. Checkride's next. Bring units."
     }
    ],
    "halfsmile": true
   }
  ]
 },
 "firmware": {
  "v1.1": [
   {
    "k": "NEW FEATURE",
    "t": "Borehole age estimator. Reads the temperature slope in rock and returns time since the planet was molten."
   },
   {
    "k": "HARDWARE",
    "t": "Conductive-cooling model (Fourier 1822, Kelvin 1862). Inputs: starting temperature, diffusivity κ, surface gradient G."
   },
   {
    "k": "THE NUMBERS",
    "t": "Kelvin's inputs give about 96 million years. Cooled skin at that age: about 60 km of a 6,371 km planet."
   },
   {
    "k": "DEPRECATED",
    "t": "6,000-year Earth (written-record chronology, 1650)."
   },
   {
    "k": "ROLLED BACK",
    "t": "Nothing yet. Kelvin's age is flagged, not removed."
   },
   {
    "k": "KEPT / FIX",
    "t": "The square-root law and the heat equation are correct and stay. The fault is in the inputs."
   },
   {
    "k": "SIDE EFFECT",
    "t": "Darwin and the geologists need hundreds of millions of years; the physics says no. Open conflict."
   },
   {
    "k": "LEDGER",
    "t": "Measured gradient about 25 to 30 K/km. Model gradient at 4.54 billion years: about 5 K/km. Short by a factor of about 6."
   },
   {
    "k": "NEXT",
    "t": "v1.2. Look for a heat source, and question the solid interior."
   }
  ],
  "v1.2": [
   {
    "k": "NEW FEATURE",
    "t": "Internal heat source. Radioactive decay of uranium, thorium and potassium heats the rock from inside."
   },
   {
    "k": "HARDWARE",
    "t": "Decay heating (Curie 1898; Curie and Laborde 1903; Rutherford 1904). Interior flow model (Perry 1895). Accretion budget E = 3GM²/5R."
   },
   {
    "k": "THE NUMBERS",
    "t": "Heat out about 47 TW; decay supplies about 20 TW. Accretion energy about 2.2 × 10³² J. Early Earth made about 4 to 5 times today's radioactive heat."
   },
   {
    "k": "DEPRECATED",
    "t": "\"Earth is a passively cooling rock.\""
   },
   {
    "k": "ROLLED BACK",
    "t": "Kelvin's conduction-only interior."
   },
   {
    "k": "KEPT / FIX",
    "t": "Heat equation kept for the thin outer lid. Fix: add sources, and let the interior flow."
   },
   {
    "k": "SIDE EFFECT",
    "t": "The same decay that heats the planet runs at a fixed rate. It can be used as a clock."
   },
   {
    "k": "LEDGER",
    "t": "Radiogenic share of today's heat flow about 40 to 50%. Cold Case Kelvin's Missing Heat: PARTIAL."
   },
   {
    "k": "NEXT",
    "t": "v1.3. Turn the furnace into a stopwatch."
   }
  ],
  "v1.3": [
   {
    "k": "NEW FEATURE",
    "t": "Radiometric clock. The daughter-to-parent ratio gives elapsed time without knowing the starting amount."
   },
   {
    "k": "HARDWARE",
    "t": "Decay law (Rutherford and Soddy 1902). Uranium-lead ages (Boltwood 1907, Holmes 1911). Zircon as a zero-lead starter. Two-clock check (Wetherill 1956)."
   },
   {
    "k": "THE NUMBERS",
    "t": "²³⁸U half-life 4.468 billion years; ²³⁵U 0.704 billion years. Holmes 1911: about 1.6 billion years. Holmes 1946: about 3.35 billion years for Earth."
   },
   {
    "k": "DEPRECATED",
    "t": "Ages from sediment thickness and ocean saltiness (too many unknown rates)."
   },
   {
    "k": "ROLLED BACK",
    "t": "Kelvin's age ceiling, now contradicted by direct measurement."
   },
   {
    "k": "KEPT / FIX",
    "t": "The relative order of rock layers is kept; the clocks put numbers on it."
   },
   {
    "k": "SIDE EFFECT",
    "t": "A clock is only as good as its sample. Lead that sneaks in or leaks out corrupts the reading."
   },
   {
    "k": "LEDGER",
    "t": "Oldest rocks about 4.0 billion years; oldest zircon grains about 4.4. The planet is older than any rock it kept."
   },
   {
    "k": "NEXT",
    "t": "v1.4. Date something that never got recycled, in a lab with no stray lead."
   }
  ],
  "v1.4": [
   {
    "k": "NEW FEATURE",
    "t": "Planet birthday. Lead-lead isochron of meteorites plus Earth's average lead."
   },
   {
    "k": "HARDWARE",
    "t": "Ultra-clean lab and procedure blank (Patterson, early 1950s). Lead-lead model (Houtermans and Holmes, 1946). Canyon Diablo starting lead."
   },
   {
    "k": "THE NUMBERS",
    "t": "Patterson 1956: 4.55 ± 0.07 billion years. Today: 4.54 ± 0.05. Isochron slope about 0.618."
   },
   {
    "k": "DEPRECATED",
    "t": "Kelvin's 20 to 40 million years."
   },
   {
    "k": "ROLLED BACK",
    "t": "\"Earth's age must come from Earth's own rocks.\""
   },
   {
    "k": "KEPT / FIX",
    "t": "Kelvin's heat equation, kept for the lid. Holmes's clocks, kept. Fix: clean the lab, then use material that never got recycled."
   },
   {
    "k": "SIDE EFFECT",
    "t": "The clean lab exposed lead from gasoline in air, water and ice. Phase-out followed; blood lead fell by more than 90% in the US. (Full story: Chapter IX.)"
   },
   {
    "k": "LEDGER",
    "t": "Clock & interior heat: age 4.54 billion years; heat out 47 TW; radioactive share about 40 to 50%."
   },
   {
    "k": "NEXT",
    "t": "Chapter II, The Engine Room. What keeps a liquid-iron core stirring, and what happens when it stops?"
   }
  ]
 },
 "stable": [
  "Planet age: 4.54 billion years (Patterson 1956, confirmed since). Interior heat: about 47 TW out, about half from radioactive decay, the rest left over from formation. Clocks: uranium to lead, two clocks per crystal, cross-checked.",
  "Offline: all Chapter I files, toys and the Field Surveys are saved on this device.",
  "NEXT: Chapter II · The Engine Room. ROX ASKS for Chapter I is open."
 ]
};
  root.RTP_CH1_DATA = D;
  root.RTP_CH1_FK_STORY = D.story;
})(typeof window !== "undefined" ? window : globalThis);

/* Chapter II copy (from docs/plans/ch2-script.md): story panels, file headers, FIRMWARE NOTES, SYSTEM STABLE card. Learner name is substituted at render time. */
(function(root){
  var D = {
 "lessons": {
  "1": {
   "title": "Listening Through the Planet",
   "q": "How do you see a core 2,900 km down that no one can visit?",
   "hook": "Earthquake waves bend and vanish in shadow zones; Inge Lehmann finds the solid inner core from faint arrivals (1936).",
   "constraint": "no one can visit the core. The only messengers are earthquake waves, and where they arrive, and where they do not, is the evidence."
  },
  "2": {
   "title": "The Self-Winding Dynamo",
   "q": "Moving liquid iron, a spinning planet and a seed field: what keeps the field from dying?",
   "hook": "From Gilbert's model Earth (1600) to a dynamo that powers itself.",
   "constraint": "a permanent magnet loses its magnetism when hot, and the core is thousands of degrees. The field must be made continuously."
  },
  "3": {
   "title": "Flipped Compass",
   "q": "Why do some old lavas point the wrong way?",
   "hook": "Brunhes (1906) and Matuyama (1929) find reversed rocks and are doubted for decades.",
   "constraint": "lava locks in the field direction as it cools. A rock that points south is a record, not a mistake."
  },
  "4": {
   "title": "What Happened to Mars?",
   "q": "A small planet loses its dynamo. What happens to its air and water?",
   "hook": "Mars as the control experiment Earth never had to run.",
   "constraint": "Mars is smaller than Earth, cooled faster, and today has about 0.6% of Earth's surface pressure."
  }
 },
 "story": {
  "1": [
   {
    "id": "II.1-P1",
    "n": 1,
    "type": "LAB",
    "img": "p1.jpg",
    "alt": "Deep Time Control at night, an aurora over the globe; the learner points at it while Rox and Dusty look on",
    "lines": [
     {
      "s": "n",
      "t": "CLOCK & INTERIOR HEAT: STABLE. CORE & DYNAMO: OFFLINE. THE CORE: UNSEEN."
     },
     {
      "s": "v",
      "t": "The clock works. Now the planet wants its engine checked, and nobody has ever been down there."
     },
     {
      "s": "a",
      "t": "How far down?"
     },
     {
      "s": "v",
      "t": "About 2,900 kilometres. The deepest hole ever drilled is about 12. That is like checking a hockey rink by scratching the paint."
     }
    ]
   },
   {
    "id": "II.1-P2",
    "n": 2,
    "type": "LAB",
    "img": "p2.jpg",
    "alt": "Dusty bangs a desk globe with a rubber mallet beside a seismograph",
    "lines": [
     {
      "s": "f",
      "t": "If you cannot go there, listen! Every big earthquake rings the whole planet like a drum."
     },
     {
      "s": "a",
      "t": "I play drums. You can tell a hollow shell from a solid one by the sound."
     },
     {
      "s": "v",
      "t": "Good. Now tell me which kind of wave refuses to cross a liquid."
     },
     {
      "s": "f",
      "t": "The loud one?"
     }
    ]
   },
   {
    "id": "II.1-P3",
    "n": 3,
    "type": "LAB",
    "img": "p3.jpg",
    "alt": "A holographic cutaway of Earth showing the mantle, liquid outer core and solid inner core",
    "lines": [
     {
      "s": "v",
      "t": "Two kinds of wave. P waves squeeze rock back and forth. S waves shake it sideways."
     },
     {
      "s": "a",
      "t": "A liquid cannot hold a sideways shake. It just slides."
     },
     {
      "s": "v",
      "t": "So if S waves never show up on the far side of the planet, what did they run into?"
     },
     {
      "s": "a",
      "t": "Something that will not shear. A liquid."
     }
    ]
   },
   {
    "id": "II.1-P4",
    "n": 4,
    "type": "HIST",
    "img": "p4.jpg",
    "alt": "Inge Lehmann among cabinets of cardboard boxes of seismic records",
    "lines": [
     {
      "s": "n",
      "t": "COPENHAGEN, 1936. INGE LEHMANN SORTS THOUSANDS OF SEISMOGRAMS BY HAND, IN CARDBOARD BOXES."
     },
     {
      "s": "n",
      "t": "Her nickname among colleagues: the only Danish seismologist, in her own joking words."
     }
    ]
   },
   {
    "id": "II.1-P5",
    "n": 5,
    "type": "HIST",
    "img": "p5.jpg",
    "alt": "Inge Lehmann studies seismogram strips with a magnifying glass",
    "lines": [
     {
      "s": "n",
      "t": "Inside the zone where P waves should be missing, Lehmann finds faint arrivals nobody could explain."
     },
     {
      "s": "n",
      "t": "Her answer: a solid inner core that reflects some waves back into the shadow. Published as a paper titled simply P prime."
     }
    ]
   },
   {
    "id": "II.1-P6",
    "n": 6,
    "type": "LAB",
    "img": "p6.jpg",
    "alt": "A holographic globe with a dark band on its far side and curved rays",
    "lines": [
     {
      "s": "a",
      "t": "So there is a dead band for S waves past about 103 degrees from the quake."
     },
     {
      "s": "v",
      "t": "Map the edge. The edge is a ruler for the core's size."
     },
     {
      "s": "a",
      "t": "The shadow is the shape of the thing casting it."
     }
    ]
   },
   {
    "id": "II.1-P7",
    "n": 7,
    "type": "LAB",
    "img": "p14.jpg",
    "alt": "A holographic Earth with glowing magnetic field lines looping from pole to pole",
    "lines": [
     {
      "s": "f",
      "t": "Wait. Liquid outside, solid in the middle, and the middle is hotter? That is backwards."
     },
     {
      "s": "v",
      "t": "Pressure wins. Squeeze iron hard enough and it stays solid even when it is hotter than the surface of the Sun."
     },
     {
      "s": "a",
      "t": "So the core is a jawbreaker. Liquid shell, solid centre."
     }
    ]
   }
  ],
  "2": [
   {
    "id": "II.2-P1",
    "n": 1,
    "type": "LAB",
    "img": "p9.jpg",
    "alt": "The learner spins a small iron sphere on a turntable beside a glowing coil",
    "lines": [
     {
      "s": "n",
      "t": "CORE FOUND: LIQUID IRON SHELL, SOLID CENTRE. MAGNETIC FIELD: UNEXPLAINED."
     },
     {
      "s": "a",
      "t": "Why does a planet have a magnetic field at all?"
     },
     {
      "s": "v",
      "t": "Good question. Hold that thought for 400 years of history."
     }
    ]
   },
   {
    "id": "II.2-P2",
    "n": 2,
    "type": "HIST",
    "img": "p10.jpg",
    "alt": "William Gilbert holds a lodestone sphere with small compasses around it",
    "lines": [
     {
      "s": "n",
      "t": "LONDON, 1600. WILLIAM GILBERT CARVES A SPHERE FROM LODESTONE AND CALLS IT A TERRELLA, A LITTLE EARTH."
     },
     {
      "s": "n",
      "t": "Compass needles around it behave like compasses around the real Earth. His conclusion: the Earth itself is a giant magnet."
     }
    ]
   },
   {
    "id": "II.2-P3",
    "n": 3,
    "type": "HIST",
    "img": "p11.jpg",
    "alt": "William Gilbert demonstrates the terrella to two Elizabethan gentlemen",
    "lines": [
     {
      "s": "n",
      "t": "Gilbert's magnet works, but a permanent magnet loses its magnetism when heated, and the core is far hotter than that."
     },
     {
      "s": "v",
      "t": "So the magnet idea gets us the shape of the field, and then runs out of road."
     }
    ]
   },
   {
    "id": "II.2-P4",
    "n": 4,
    "type": "LAB",
    "img": "p12.jpg",
    "alt": "A holographic pot of glowing liquid iron churning in spiralling convection columns",
    "lines": [
     {
      "s": "v",
      "t": "Here is the fix. The outer core is liquid iron, and liquid iron conducts electricity and moves."
     },
     {
      "s": "a",
      "t": "Moving conductor plus magnetic field makes electric current. That is the generator in a power station."
     },
     {
      "s": "v",
      "t": "And the current makes a magnetic field. A loop that feeds itself, if it is strong enough."
     },
     {
      "s": "f",
      "t": "So the planet is a power station with no off switch?"
     }
    ]
   },
   {
    "id": "II.2-P5",
    "n": 5,
    "type": "LAB",
    "img": "p13.jpg",
    "alt": "The learner spins on an office chair holding dumbbells while Rox holds a clipboard",
    "lines": [
     {
      "s": "a",
      "t": "Skater spin move: pull your arms in and you spin faster."
     },
     {
      "s": "v",
      "t": "Same idea, bigger rink. Rising and sinking iron gets twisted by the planet's rotation. That is the Coriolis effect, and it lines the flow up into columns."
     },
     {
      "s": "a",
      "t": "So spin does not make the field. It organises it."
     }
    ]
   },
   {
    "id": "II.2-P6",
    "n": 6,
    "type": "LAB",
    "img": "p16.jpg",
    "alt": "A holographic stack of lava layers with glowing arrows",
    "lines": [
     {
      "s": "v",
      "t": "Three ingredients: a conducting liquid, motion driven by escaping heat, and spin. Take away any one and the field dies."
     },
     {
      "s": "a",
      "t": "Like a line change: lose a forward, a defenceman or the goalie and the play falls apart."
     },
     {
      "s": "f",
      "t": "I lost a goalie once. Long story."
     }
    ]
   },
   {
    "id": "II.2-P7",
    "n": 7,
    "type": "LAB",
    "img": "p15.jpg",
    "alt": "Rox points to a stack of lava layers on a volcanic hillside",
    "lines": [
     {
      "s": "n",
      "t": "CORE & DYNAMO: FIELD GENERATED. NEXT: WHY DO OLD ROCKS DISAGREE ABOUT WHICH WAY IS NORTH?"
     }
    ]
   }
  ],
  "3": [
   {
    "id": "II.3-P1",
    "n": 1,
    "type": "LAB",
    "img": "p17.jpg",
    "alt": "Rows of basalt samples with glowing arrows, some pointing opposite ways, beside a compass",
    "lines": [
     {
      "s": "n",
      "t": "OLD LAVA SAMPLES ON THE BENCH. SOME ARE MAGNETISED THE WRONG WAY."
     },
     {
      "s": "a",
      "t": "Half of these point south. Did someone glue the magnets in backwards?"
     },
     {
      "s": "v",
      "t": "Nobody glued anything. Work out what could flip a whole planet's compass."
     }
    ]
   },
   {
    "id": "II.3-P2",
    "n": 2,
    "type": "HIST",
    "img": "p18.jpg",
    "alt": "Bernard Brunhes crouches beside cooled lava holding a brass compass",
    "lines": [
     {
      "s": "n",
      "t": "AUVERGNE, FRANCE, 1906. BERNARD BRUNHES FINDS LAVA AND BAKED CLAY MAGNETISED OPPOSITE TO TODAY'S FIELD."
     },
     {
      "s": "n",
      "t": "He suggests the field itself reversed. Most scientists are not convinced."
     }
    ]
   },
   {
    "id": "II.3-P3",
    "n": 3,
    "type": "HIST",
    "img": "p19.jpg",
    "alt": "Bernard Brunhes examines lava samples with a magnetometer",
    "lines": [
     {
      "s": "v",
      "t": "Why trust a rock? Because lava locks the field in as it cools past about 580 °C, the Curie temperature of magnetite."
     },
     {
      "s": "a",
      "t": "Like a save point. Whatever the field was doing at that moment gets written in."
     }
    ]
   },
   {
    "id": "II.3-P4",
    "n": 4,
    "type": "HIST",
    "img": "p20.jpg",
    "alt": "Motonori Matuyama stands on a basalt plateau with a rock sample and compass",
    "lines": [
     {
      "s": "n",
      "t": "JAPAN, 1929. MOTONORI MATUYAMA SHOWS THAT OLDER ROCKS ARE REVERSED AND YOUNGER ONES ARE NORMAL."
     },
     {
      "s": "n",
      "t": "The flip is not a fluke of one rock. It is a chapter of the planet's history."
     }
    ]
   },
   {
    "id": "II.3-P5",
    "n": 5,
    "type": "HIST",
    "img": "p21.jpg",
    "alt": "Motonori Matuyama arranges basalt samples beside a magnetometer",
    "lines": [
     {
      "s": "n",
      "t": "PROOF ARRIVES IN THE 1960s, WHEN DATED LAVAS WORLDWIDE LINE UP IN THE SAME PATTERN OF NORMAL AND REVERSED."
     }
    ]
   },
   {
    "id": "II.3-P6",
    "n": 6,
    "type": "LAB",
    "img": "p22.jpg",
    "alt": "The learner looks closely at a small fossil on a rock slab while Rox stands behind",
    "lines": [
     {
      "s": "a",
      "t": "Found it."
     },
     {
      "s": "v",
      "t": "Found it. Moving on."
     },
     {
      "s": "f",
      "t": "The last flip was about 780,000 years ago. That is only a little bit of a billion."
     }
    ],
    "trilobite": {
     "x": 0.33,
     "y": 0.62,
     "w": 0.14,
     "h": 0.16
    }
   },
   {
    "id": "II.3-P7",
    "n": 7,
    "type": "LAB",
    "img": "p23.jpg",
    "alt": "A holographic Earth with tangled faint field lines and solar wind pressing in",
    "lines": [
     {
      "s": "v",
      "t": "During a reversal the field weakens and gets messy, but it does not switch off, and a flip takes thousands of years."
     },
     {
      "s": "a",
      "t": "So a reversal is a line change, not the end of the game."
     }
    ]
   }
  ],
  "4": [
   {
    "id": "II.4-P1",
    "n": 1,
    "type": "LAB",
    "img": "p25.jpg",
    "alt": "Earth with a faint blue magnetic shield beside rust-red Mars losing wisps of air",
    "lines": [
     {
      "s": "n",
      "t": "TWO PLANETS. ONE SHIELDED. ONE NOT."
     },
     {
      "s": "a",
      "t": "Mars is right next door. Why is it rusty and dry while we have oceans?"
     },
     {
      "s": "v",
      "t": "Because it ran the experiment Earth never had to."
     }
    ]
   },
   {
    "id": "II.4-P2",
    "n": 2,
    "type": "LAB",
    "img": "p26.jpg",
    "alt": "Two holographic planets cooling: a large one still hot inside, a small one dull",
    "lines": [
     {
      "s": "v",
      "t": "Small planets cool faster. Surface grows as R squared, stored heat as R cubed, so loss per unit volume scales as one over R."
     },
     {
      "s": "a",
      "t": "A small coffee cools faster than a big thermos. Got it."
     },
     {
      "s": "f",
      "t": "Mars is about half Earth's radius, so it cools about twice as fast, give or take the details."
     }
    ]
   },
   {
    "id": "II.4-P3",
    "n": 3,
    "type": "LAB",
    "img": "p29.jpg",
    "alt": "The learner and Rox study a holographic Mars with dry river channels",
    "lines": [
     {
      "s": "v",
      "t": "As the core cools, convection slows. Below the critical drive, the dynamo stops."
     },
     {
      "s": "a",
      "t": "And with no dynamo, no shield."
     },
     {
      "s": "v",
      "t": "And with no shield, the solar wind gets to work on the top of the atmosphere."
     }
    ]
   },
   {
    "id": "II.4-P4",
    "n": 4,
    "type": "LAB",
    "img": "p27.jpg",
    "alt": "Mars from the control room window with pale streams of atmosphere blown away",
    "lines": [
     {
      "s": "n",
      "t": "MARS TODAY: SURFACE PRESSURE ABOUT 0.6% OF EARTH'S. ORBITERS MEASURE IONS ESCAPING TO SPACE."
     },
     {
      "s": "a",
      "t": "So the air did not vanish in a puff. It leaked, for billions of years."
     },
     {
      "s": "v",
      "t": "Mars still has patches of crustal magnetism, fossils of a dynamo that once ran."
     }
    ]
   },
   {
    "id": "II.4-P5",
    "n": 5,
    "type": "LAB",
    "img": "p28.jpg",
    "alt": "Two figures watch green and violet aurora curtains through the window",
    "lines": [
     {
      "s": "a",
      "t": "And the auroras? Those are the shield doing its job, visibly."
     },
     {
      "s": "v",
      "t": "Charged particles steered down field lines, hitting the upper air. Pretty, and a status light."
     },
     {
      "s": "f",
      "t": "Best status light ever."
     }
    ]
   },
   {
    "id": "II.4-P6",
    "n": 6,
    "type": "LAB",
    "img": "p30.jpg",
    "alt": "Deep Time Control, calm; Dusty gives a thumbs up and Rox shows a faint half-smile",
    "lines": [
     {
      "s": "n",
      "t": "CORE & DYNAMO: SYSTEM STABLE."
     },
     {
      "s": "v",
      "t": "You listened through the planet, wound the dynamo, read the flips and ran the Mars comparison."
     },
     {
      "s": "a",
      "t": "So, what keeps the shield up?"
     },
     {
      "s": "v",
      "t": "Heat leaving the core, liquid iron moving, a spinning planet. Show me the energy budget, and I might sign."
     }
    ],
    "halfsmile": true
   }
  ]
 },
 "firmware": {
  "v2.1": [
   {
    "k": "NEW",
    "t": "P and S waves. S waves cannot cross liquid, so the S-wave shadow beyond about 103° reveals a liquid outer core."
   },
   {
    "k": "NEW",
    "t": "Inge Lehmann (1936): faint P arrivals inside the P shadow come from a solid inner core."
   },
   {
    "k": "KEPT",
    "t": "Chapter I clocks: the planet is 4.54 billion years old."
   }
  ],
  "v2.2": [
   {
    "k": "NEW",
    "t": "Gilbert (1600): Earth is a magnet. But hot iron cannot stay permanently magnetised."
   },
   {
    "k": "FIX",
    "t": "A self-winding dynamo: conducting liquid iron, motion driven by escaping heat, and spin (Coriolis) to organise it."
   },
   {
    "k": "NEW",
    "t": "Magnetic Reynolds number Rₘ = μ₀ σ U L: above about 50 the field can be amplified."
   }
  ],
  "v2.3": [
   {
    "k": "NEW",
    "t": "Lava locks the field direction in as it cools. Brunhes (1906) and Matuyama (1929) found reversed rocks."
   },
   {
    "k": "NEW",
    "t": "The last reversal was about 780,000 years ago. A flip takes a few thousand years; the field weakens but does not vanish."
   }
  ],
  "v2.4": [
   {
    "k": "NEW",
    "t": "Small planets cool faster: cooling rate scales roughly as 1/R."
   },
   {
    "k": "NEW",
    "t": "Mars lost its dynamo; without a shield the solar wind stripped much of its air. Surface pressure today is about 0.6% of Earth's."
   },
   {
    "k": "NEXT",
    "t": "Chapter III, Moving Plates."
   }
  ]
 },
 "stable": [
  "Core: liquid iron outer core around a solid inner core, found by listening to earthquake waves. Dynamo: conducting liquid iron, convection driven by escaping heat, and rotation. Shield: deflects most of the solar wind; auroras are its status light.",
  "Offline: all Chapter II files, consoles and Field Surveys are saved on this device.",
  "NEXT: Chapter III · Moving Plates. ROX ASKS for Chapter II is open."
 ]
};
  root.RTP_CH2_DATA = D;
})(typeof window !== 'undefined' ? window : globalThis);

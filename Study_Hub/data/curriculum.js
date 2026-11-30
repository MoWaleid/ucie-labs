window.STUDY_HUB_DATA = {
  "meta": {
    "subtitle": "UCIe Link Training, One Idea at a Time",
    "lede": "The core ideas behind link training, each with plain-language notes and a simulator to play with."
  },
  "concepts": [
    {
      "id": "01-wire-blur-isi",
      "num": "01",
      "title": "Wire Blur & ISI (Inter-Symbol Interference)",
      "shortTitle": "Wire Blur & ISI",
      "oneLiner": "A fast wire cannot jump instantaneously between 0 and 1, so every bit leaves leftover voltage behind that helps or hurts the next bit.",
      "mentalModel": [
        "Think of the microscopic wire like filling and draining a cup (or heating and cooling a pan) — voltage takes time to climb or fall.",
        "When bits arrive slowly, the wire reaches full 1 or full 0 well before the next bit begins.",
        "At billions of bits per second, each new bit starts from wherever the previous bit ended — giving consecutive 1s (1-1-1) a head start while starving a lonely 1 surrounded by 0s (0-1-0).",
        "Engineers call this leftover bleed from earlier bits ISI (Inter-Symbol Interference)."
      ],
      "tryThis": [
        "Click 'Lonely 1' and slide Wire speed all the way right to 'Very fast' — watch Bit 4 fail to cross 0.5.",
        "Switch to 'Row of 1s' at the exact same speed and compare Bit 3 against Bit 5.",
        "Click individual bits in the strip to test what a long run of 1s does to the very next 0."
      ],
      "labPath": "labs/01-wire-blur-isi.html",
      "labHeight": 420,
      "labForceLight": false,
      "vocab": [
        {
          "term": "Unit Interval (UI)",
          "meaning": "Duration of one bit time (1 / bit rate). For example, 62.5 ps at 16 GT/s."
        },
        {
          "term": "NRZ",
          "meaning": "Two-level signalling where each symbol carries 1 bit: high voltage = 1, low voltage = 0."
        },
        {
          "term": "ISI (Inter-Symbol Interference)",
          "meaning": "Pattern-dependent blurring where leftover energy from earlier bits shifts where the current bit starts."
        }
      ],
      "selfCheck": {
        "q": "At very fast speed, why does the single 1 in 0-0-0-1-0-0-0-0 get misread while the third 1 in 0-0-1-1-1-0-0-0 passes cleanly?",
        "a": "The lonely 1 starts from resting at 0.0 and runs out of time before crossing 0.5. In 1-1-1, each 1 leaves leftover voltage higher than the last, giving the third 1 a head start."
      },
      "tags": [
        "Time domain",
        "Channel",
        "Foundation"
      ]
    },
    {
      "id": "02-eye-diagram",
      "num": "02",
      "title": "The Eye Diagram: Height, Width & Margin",
      "shortTitle": "Eye Diagram & Margin",
      "oneLiner": "Cutting a blurry bit stream into bit-sized slices and stacking them on top of each other reveals the open safe window ('eye') between 1s and 0s.",
      "mentalModel": [
        "Instead of scrolling through thousands of bits side-by-side, slice the received waveform into uniform bit windows and stamp every slice on the same graph.",
        "All the 1-bit paths pile up to form the top eyelid; all the 0-bit paths pile up to form the bottom eyelid.",
        "The clear opening in the middle is the safe decision zone: Eye Height is the vertical voltage cushion, and Eye Width is the horizontal timing cushion.",
        "Together, the size of that clean opening is the link's margin. Worse ISI shrinks both height and width until the eye slams shut."
      ],
      "tryThis": [
        "Click '1' slice, then tap '+1 slice' repeatedly while watching the top message ribbon step through real transitions and stack them below.",
        "Click '120' slices and drag Wire speed right — watch which exact bits in the real message turn red when the eye closes."
      ],
      "labPath": "labs/02-eye-diagram.html",
      "labHeight": 450,
      "labForceLight": false,
      "vocab": [
        {
          "term": "Eye Diagram",
          "meaning": "Overlay of many short slices of a bit stream showing all bit transitions and steady paths at once."
        },
        {
          "term": "Eye Height",
          "meaning": "Vertical safety cushion — the voltage gap between the weakest 1 and highest 0."
        },
        {
          "term": "Eye Width",
          "meaning": "Horizontal safety cushion — how wide the safe time window is where 1s stay cleanly above 0s."
        },
        {
          "term": "Margin",
          "meaning": "How much spare voltage and timing cushion the link has before bit errors start."
        }
      ],
      "selfCheck": {
        "q": "Which bit patterns pinch BOTH the Eye Height and Eye Width inward?",
        "a": "0-0-0-1-0 (worst-case lonely 1, forming the lowest top eyelid and narrowest high-side crossing) and 1-1-1-0-1 (worst-case lonely 0, forming the highest bottom eyelid)."
      },
      "tags": [
        "Measurement",
        "Margin",
        "Visualisation"
      ]
    },
    {
      "id": "03-phase-vref-knobs",
      "num": "03",
      "title": "Receiver Knobs: Phase & Vref",
      "shortTitle": "Phase & Vref Knobs",
      "oneLiner": "Chip B decides 0 vs 1 at one crosshair point inside the eye — moved left/right by Phase (when to look) and up/down by Vref (0-vs-1 voltage threshold).",
      "mentalModel": [
        "Real chips do not rise and fall symmetrically, so the open eye is often shifted and lopsided rather than centered at 0.5.",
        "Phase moves the receiver's sampling instant left and right across the bit window (controlled in hardware by a Phase Interpolator).",
        "Vref moves the 0-vs-1 voltage decision line up and down (controlled by a Vref DAC).",
        "Because the eye is lopsided, Phase and Vref are coupled: locking Vref at 0.50 and sweeping only Phase traps you near the top eyelid, and maximizing timing margin may trade off against voltage margin."
      ],
      "tryThis": [
        "Start on 'Real wire (lopsided)' at (0.50, 0.50) and move ONLY Phase while leaving Vref at 0.50 — see how thin the top vertical cushion stays.",
        "Drag the crosshair down and right toward (~0.92 bit, ~0.36 Vref) to balance both cushions.",
        "Switch to 'Ideal wire (symmetric)' to compare a centered eye against a real lopsided one."
      ],
      "labPath": "labs/03-phase-vref-knobs.html",
      "labHeight": 430,
      "labForceLight": false,
      "vocab": [
        {
          "term": "Phase / Phase Interpolator (PI)",
          "meaning": "Knob that shifts WHEN the receiver samples the wire within a bit window (left/right inside the eye)."
        },
        {
          "term": "Vref (Reference Voltage)",
          "meaning": "Knob setting WHERE to draw the 0-vs-1 threshold line (up/down inside the eye)."
        },
        {
          "term": "Sampler",
          "meaning": "The receiver circuit that compares the incoming wire voltage against Vref at the chosen Phase instant and outputs 0 or 1."
        }
      ],
      "selfCheck": {
        "q": "Why can't Chip B just leave Vref fixed at 0.50 and tune Phase alone?",
        "a": "When rising and falling edges aren't symmetric (or offsets exist), the eye shifts vertically. Fixing Vref at 0.50 slices close to one eyelid, leaving tiny voltage margin and a narrower timing window."
      },
      "tags": [
        "Receiver",
        "Coupling",
        "Crosshair"
      ]
    },
    {
      "id": "04-blind-search-bo",
      "num": "04",
      "title": "Blind Search & Bayesian Optimisation",
      "shortTitle": "Blind Search & BO",
      "oneLiner": "Chip B cannot see the eye diagram; Bayesian optimisation uses every single test to update a live mental map so it finds the tilted peak in far fewer tests than 1D sweeps.",
      "mentalModel": [
        "During training, Chip B is blind — testing one (Phase, Vref) setting only reveals the safety score at that single dot, and UCIe enforces an 8 ms sub-state timeout.",
        "1D Sequential Sweep (today's industry baseline) locks Vref, sweeps Phase, then locks the best Phase and sweeps Vref — getting trapped far from the peak when the margin hill is tilted.",
        "Grid Search wastes most of its test budget probing dead error zones.",
        "Bayesian Optimisation (BO) fits a live interpolated mental map (surrogate model) after every measurement and uses an acquisition function to pick the next point balancing high predicted margin and unexplored fog."
      ],
      "tryThis": [
        "Run '1D Sweep' ('Run all') and note where its best margin stalls (~39%).",
        "Switch to 'Smart Search (BO)' and click '+1 test' step by step from #5 onward — watch the shaded mental map reshape after each dot.",
        "Toggle 'Peek under fog' to reveal the hidden tilted hill and verify why 1D Sweep missed the true 100% peak."
      ],
      "labPath": "labs/04-blind-search-bo.html",
      "labHeight": 405,
      "labForceLight": false,
      "vocab": [
        {
          "term": "Bayesian Optimisation (BO)",
          "meaning": "Sample-efficient black-box search that models an unknown score surface from past tests to pick the smartest next test."
        },
        {
          "term": "Surrogate Model",
          "meaning": "BO's live interpolated mental map estimating the score and uncertainty across untried knob settings."
        },
        {
          "term": "Acquisition Function",
          "meaning": "The rule that scores candidate points (balancing high guessed margin vs. thick fog) to choose the single best next test."
        }
      ],
      "selfCheck": {
        "q": "Why does 1D sequential sweep fail on a tilted 2D (Phase, Vref) margin hill?",
        "a": "Sweeping Phase at a fixed starting Vref picks the best point along that horizontal slice, not the true 2D ridge. Locking that Phase and sweeping vertically still misses the diagonal peak."
      },
      "tags": [
        "Optimisation",
        "BO",
        "8 ms budget"
      ]
    },
    {
      "id": "05-equalisation",
      "num": "05",
      "title": "Equalisation (TX Presets & RX CTLE)",
      "shortTitle": "Equalisation",
      "oneLiner": "Holding back voltage slightly on repeated bits saves full kick for transitions, cutting down ISI to pry open a closed eye — up to a sweet spot.",
      "mentalModel": [
        "A transmitter cannot exceed its supply ceiling (1.0) or floor (0.0), so it cannot boost a weak transition by simply yelling louder.",
        "Instead, TX equalisation (de-emphasis) holds back repeated bits (1-1-1 or 0-0-0) at a milder mid-level, while keeping full 1.0 / 0.0 drive whenever the bit flips.",
        "Because repeated 0s stay slightly higher and repeated 1s stay slightly lower, the next lonely flip starts much closer to the middle and easily crosses 0.5 — opening a completely closed eye.",
        "Over-equalising shrinks the eye back down: holding repeated bits back too far parks 1-1-1 and 0-0-0 too close to Vref, making consecutive runs fragile."
      ],
      "tryThis": [
        "At 0% (Off), check Bit 3 (lonely 1 = 0.45, red) on the left and the completely closed eye on the right.",
        "Slide TX Equalisation up toward ~35% and watch the dashed TX signal step down on repeated bits while the eye opens wide.",
        "Push past 42% up to 46–48% and watch Bit 7 (the 3rd consecutive 1) sag back toward 0.5 as the eye narrows."
      ],
      "labPath": "labs/05-equalisation.html",
      "labHeight": 405,
      "labForceLight": false,
      "vocab": [
        {
          "term": "TX Equalisation (De-emphasis / Presets)",
          "meaning": "Sender-side bit shaping that reduces amplitude on repeated bits while preserving full drive on transitions. UCIe defines numbered TX presets."
        },
        {
          "term": "RX Equalisation (CTLE)",
          "meaning": "Receiver-side equaliser that sharpens fast transitions to undo wire blur before the sampler."
        }
      ],
      "selfCheck": {
        "q": "If equalisation opens the eye, why not crank TX de-emphasis all the way to 48%?",
        "a": "Over-equalising weakens consecutive repeated bits (1-1-1 and 0-0-0) so much that they hover close to Vref, squeezing the eye shut from the opposite side."
      },
      "tags": [
        "TX Presets",
        "CTLE",
        "Fighting ISI"
      ]
    },
    {
      "id": "06-clock-skew-deskew",
      "num": "06",
      "title": "Forwarded Clock, Skew & Per-Wire Deskew",
      "shortTitle": "Clock Skew & Deskew",
      "oneLiner": "When wires in a bundle have different delays (skew), shifting one shared clock moves all wires together — so each wire needs its own independent delay trim (deskew).",
      "mentalModel": [
        "UCIe sends a forwarded clock alongside the bundle of parallel data wires so the receiver knows when bits arrive.",
        "Tiny length or electrical differences between wires cause skew: Wire A arrives early while Wire C arrives late.",
        "Shifting the shared clock moves every wire's read moment together — helping one wire can push another into an unsafe edge, especially at 16–32 GT/s where one UI shrinks to 31–62.5 ps.",
        "Per-lane deskew adds an independent small delay trim per wire so every wire's safe eye window lines up cleanly with the clock edge."
      ],
      "tryThis": [
        "Start at 16 GT/s with per-wire delay OFF and try sweeping only the shared Clock knob — try getting all 3 wires green at once.",
        "Switch to 32 GT/s to see the safe windows shrink, then enable per-wire delay (deskew) to align all 3 wires."
      ],
      "labPath": "../Visuals/skew-timing/index.html",
      "labHeight": 680,
      "labForceLight": false,
      "vocab": [
        {
          "term": "Forwarded Clock",
          "meaning": "A dedicated clock signal transmitted alongside data lanes to time when Chip B samples incoming bits."
        },
        {
          "term": "Skew",
          "meaning": "Static arrival-time mismatch between different wires in the same link bundle."
        },
        {
          "term": "Per-Lane Deskew",
          "meaning": "Adjusting an individual delay per wire during training (RXDESKEW) so every lane samples safely in the center of its eye."
        }
      ],
      "selfCheck": {
        "q": "Why does moving the shared forwarded clock fail when two lanes have large opposite skew at 32 GT/s?",
        "a": "A shared clock shift moves every lane's sampling point by the same amount; if their safe windows don't overlap in time, no single global shift lands inside both windows."
      },
      "tags": [
        "Clocking",
        "Multi-lane"
      ]
    }
  ],
  "glossary": [
    {
      "term": "Unit Interval (UI)",
      "meaning": "Time duration of one bit (1 / bit rate). E.g., 62.5 ps at 16 GT/s, 31.25 ps at 32 GT/s.",
      "conceptId": "01-wire-blur-isi"
    },
    {
      "term": "NRZ",
      "meaning": "Non-Return-to-Zero signalling: two voltage levels representing 0 and 1 (1 bit per symbol).",
      "conceptId": "01-wire-blur-isi"
    },
    {
      "term": "ISI (Inter-Symbol Interference)",
      "meaning": "Wire memory where leftover voltage from earlier bits shifts where the current bit begins.",
      "conceptId": "01-wire-blur-isi"
    },
    {
      "term": "Eye Diagram",
      "meaning": "Stacked overlay of bit-sized slices of a signal showing all transitions and the open safe window.",
      "conceptId": "02-eye-diagram"
    },
    {
      "term": "Eye Height",
      "meaning": "Vertical voltage cushion between the weakest 1 and highest 0 inside the eye.",
      "conceptId": "02-eye-diagram"
    },
    {
      "term": "Eye Width",
      "meaning": "Horizontal timing cushion across which 1s stay cleanly separated from 0s.",
      "conceptId": "02-eye-diagram"
    },
    {
      "term": "Margin",
      "meaning": "Combined spare voltage and timing cushion before errors occur.",
      "conceptId": "02-eye-diagram"
    },
    {
      "term": "Phase / Phase Interpolator (PI)",
      "meaning": "Receiver timing knob shifting WHEN Chip B samples within the bit window (left/right).",
      "conceptId": "03-phase-vref-knobs"
    },
    {
      "term": "Vref (Reference Voltage)",
      "meaning": "Receiver voltage knob setting WHERE the 0-vs-1 threshold line sits (up/down).",
      "conceptId": "03-phase-vref-knobs"
    },
    {
      "term": "Sampler",
      "meaning": "Decision circuit comparing wire voltage to Vref at the Phase instant to output 0 or 1.",
      "conceptId": "03-phase-vref-knobs"
    },
    {
      "term": "Bayesian Optimisation (BO)",
      "meaning": "Sample-efficient search that updates a live mental map after every test to locate optima fast.",
      "conceptId": "04-blind-search-bo"
    },
    {
      "term": "Surrogate Model",
      "meaning": "Interpolated probability map inside BO estimating scores and uncertainty between tested points.",
      "conceptId": "04-blind-search-bo"
    },
    {
      "term": "Acquisition Function",
      "meaning": "Scoring rule picking the next best test point by balancing predicted margin and uncertainty.",
      "conceptId": "04-blind-search-bo"
    },
    {
      "term": "Digital Twin",
      "meaning": "A software model of real hardware, used to try ideas without needing the hardware itself.",
      "conceptId": "04-blind-search-bo"
    },
    {
      "term": "TX Equalisation / Presets",
      "meaning": "Holding back repeated bits at the sender so transitions keep full kick to open a closed eye.",
      "conceptId": "05-equalisation"
    },
    {
      "term": "RX Equalisation (CTLE)",
      "meaning": "Receiver-side boost restoring sharp edges blurred by the channel before sampling.",
      "conceptId": "05-equalisation"
    },
    {
      "term": "Forwarded Clock",
      "meaning": "Dedicated clock sent alongside data lanes to time receiver sampling.",
      "conceptId": "06-clock-skew-deskew"
    },
    {
      "term": "Skew & Per-Lane Deskew",
      "meaning": "Arrival-time mismatch across wires (skew) and per-wire delay trimming (deskew) to realign them.",
      "conceptId": "06-clock-skew-deskew"
    }
  ]
};

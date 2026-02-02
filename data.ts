import { RepairJob, ReferenceItem, QuizQuestion } from './types';

export const REPAIR_JOBS: RepairJob[] = [
  // --- EXISTING JOBS ---
  {
    id: 'job-01',
    title: 'The Buzzing Strat',
    customerName: 'Jimi H.',
    difficulty: 'Apprentice',
    guitarType: 'Electric',
    description: 'High E string buzzes at 12th fret. Bridge raised but stiff.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "Standard Stratocaster. Action is high, still buzzes. First step?",
        options: [
          { label: "Lower saddles.", isCorrect: false, feedback: "No, action is already high." },
          { label: "Check neck relief.", isCorrect: true, feedback: "Correct. Always check relief first.", nextStepId: 2 },
          { label: "File 12th fret.", isCorrect: false, feedback: "Never file without diagnosis." }
        ]
      },
      {
        id: 2,
        text: "Measured relief: NO gap at 8th fret (string touches fret). Diagnosis?",
        options: [
          { label: "Neck bowed forward.", isCorrect: false, feedback: "No gap means back-bow." },
          { label: "Neck back-bowed.", isCorrect: true, feedback: "Correct. Neck is bending backwards.", nextStepId: 3 }
        ]
      },
      {
        id: 3,
        text: "How to fix a back-bowed neck?",
        options: [
          { label: "Tighten rod (Clockwise).", isCorrect: false, feedback: "Tightening straightens it more." },
          { label: "Loosen rod (Counter-Clockwise).", isCorrect: true, feedback: "Correct! Adds relief.", nextStepId: 4 }
        ]
      },
      {
        id: 4,
        text: "Relief is now .010\". Buzz gone, but action is high. Next?",
        options: [
          { label: "Leave it.", isCorrect: false, feedback: "Too hard to play." },
          { label: "Lower saddles to spec.", isCorrect: true, feedback: "Set action to 4/64\"." }
        ]
      }
    ]
  },
  {
    id: 'job-02',
    title: 'Sharp Fret Ends',
    customerName: 'Slash',
    difficulty: 'Journeyman',
    guitarType: 'Electric',
    description: 'Fret ends feel like a saw blade tearing up hands.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "Metal fret ends protrude past wood. Cause?",
        options: [
          { label: "Metal grew.", isCorrect: false, feedback: "Physics says no." },
          { label: "Wood shrank (low humidity).", isCorrect: true, feedback: "Dryness shrinks wood.", nextStepId: 2 }
        ]
      },
      {
        id: 2,
        text: "Before filing, what is crucial?",
        options: [
          { label: "Safety goggles.", isCorrect: false, feedback: "Good, but protect the guitar first." },
          { label: "Tape fretboard/pickups.", isCorrect: true, feedback: "Protect finish and magnets.", nextStepId: 3 }
        ]
      },
      {
        id: 3,
        text: "Best tool for flush filing?",
        options: [
          { label: "Flat mill file.", isCorrect: true, feedback: "File flush to edge." },
          { label: "Sandpaper.", isCorrect: false, feedback: "Too slow." }
        ]
      }
    ]
  },
  {
    id: 'job-03',
    title: 'Acoustic Dead Note',
    customerName: 'Willie N.',
    difficulty: 'Master',
    guitarType: 'Acoustic',
    description: 'Open B string sounds like a sitar. Fretted notes ok.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "Problem only on OPEN string. Location?",
        options: [
          { label: "Saddle.", isCorrect: false, feedback: "Would affect fretted notes too." },
          { label: "The Nut.", isCorrect: true, feedback: "The nut is the zero fret.", nextStepId: 2 }
        ]
      },
      {
        id: 2,
        text: "Inspecting B string nut slot. What to look for?",
        options: [
          { label: "Slot too flat/back-angled.", isCorrect: true, feedback: "Vibration against slot floor.", nextStepId: 3 },
          { label: "Slot too high.", isCorrect: false, feedback: "Just affects playability." }
        ]
      },
      {
        id: 3,
        text: "Fix for sitar-buzzing nut slot?",
        options: [
          { label: "Fill (superglue+bone dust) & recut.", isCorrect: true, feedback: "Raise and correct angle." },
          { label: "File deeper.", isCorrect: false, feedback: "Will lower action too much." }
        ]
      }
    ]
  },
  // --- NEW ELECTRIC SCENARIOS ---
  {
    id: 'job-04',
    title: 'Crackling Volume Pot',
    customerName: 'Keef R.',
    difficulty: 'Apprentice',
    guitarType: 'Electric',
    description: 'Telecaster volume knob makes loud scratching noise when turned.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "Scratchy noise when turning knob. Most likely cause?",
        options: [
          { label: "Broken pickup.", isCorrect: false, feedback: "Pickup failure usually means no sound." },
          { label: "Dirty potentiometer track.", isCorrect: true, feedback: "Dust/oxidization inside the pot.", nextStepId: 2 }
        ]
      },
      {
        id: 2,
        text: "How do you fix a dirty pot?",
        options: [
          { label: "Replace immediately.", isCorrect: false, feedback: "Try cleaning first." },
          { label: "Spray contact cleaner.", isCorrect: true, feedback: "DeoxIT or similar inside the casing.", nextStepId: 3 }
        ]
      },
      {
        id: 3,
        text: "Where do you spray the cleaner?",
        options: [
          { label: "On the shaft.", isCorrect: false, feedback: "Won't reach the internals." },
          { label: "Into the opening of the metal casing.", isCorrect: true, feedback: "Directly onto the carbon track." }
        ]
      }
    ]
  },
  {
    id: 'job-05',
    title: 'Loose Output Jack',
    customerName: 'Stevie R.',
    difficulty: 'Apprentice',
    guitarType: 'Electric',
    description: 'Stratocaster jack plate is wobbling. Signal cuts out.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "The nut on the jack is loose. What is the danger of just tightening it from the outside?",
        options: [
          { label: "You might scratch the chrome.", isCorrect: false, feedback: "Possible, but not the main risk." },
          { label: "Twisting the wires inside.", isCorrect: true, feedback: "If the jack spins, wires snap.", nextStepId: 2 }
        ]
      },
      {
        id: 2,
        text: "How do you safely tighten a Strat jack?",
        options: [
          { label: "Remove the plate, hold jack, tighten nut.", isCorrect: true, feedback: "Prevent internal rotation." },
          { label: "Hold the cable while tightening.", isCorrect: false, feedback: "Not secure enough." }
        ]
      }
    ]
  },
  {
    id: 'job-06',
    title: 'Intonation Sharp',
    customerName: 'Eddie V.',
    difficulty: 'Journeyman',
    guitarType: 'Electric',
    description: 'Chords sound bad high up the neck. 12th fret note is sharper than the open string.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "12th fret fretted note is SHARP compared to the harmonic. What needs to happen to the saddle?",
        options: [
          { label: "Move saddle forward (towards neck).", isCorrect: false, feedback: "Shortening string makes it sharper." },
          { label: "Move saddle back (away from neck).", isCorrect: true, feedback: "Lengthening string lowers pitch.", nextStepId: 2 }
        ]
      },
      {
        id: 2,
        text: "You moved it back, now it's flat. What next?",
        options: [
          { label: "Move it slightly forward.", isCorrect: true, feedback: "Trial and error until perfect." },
          { label: "Change the string.", isCorrect: false, feedback: "Adjust saddle first." }
        ]
      }
    ]
  },
  {
    id: 'job-07',
    title: 'Humbucker Too Loud',
    customerName: 'Angus Y.',
    difficulty: 'Apprentice',
    guitarType: 'Electric',
    description: 'Neck pickup is way louder than bridge pickup. Muddy sound.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "Neck pickup overpowers bridge. Visually, the neck pickup is very close to strings. Fix?",
        options: [
          { label: "Lower the neck pickup.", isCorrect: true, feedback: "Increases distance, lowers volume/bass.", nextStepId: 2 },
          { label: "Raise the bridge pickup.", isCorrect: false, feedback: "Maybe, but lower neck first to clean up mud." }
        ]
      },
      {
        id: 2,
        text: "Turning the height screw... which way lowers it?",
        options: [
          { label: "Clockwise (Tighten).", isCorrect: false, feedback: "Usually raises it (pulls up)." },
          { label: "Counter-Clockwise (Loosen).", isCorrect: true, feedback: "Lowers pickup into body." }
        ]
      }
    ]
  },
  {
    id: 'job-08',
    title: 'Broken String in Tuner',
    customerName: 'B.B. K.',
    difficulty: 'Apprentice',
    guitarType: 'Electric',
    description: 'High E broke inside the vintage Kluson tuner post hole. Cannot get new string in.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "Old string piece is jammed in the hole. How to remove?",
        options: [
          { label: "Drill it out.", isCorrect: false, feedback: "Too risky for tuner gears." },
          { label: "Push with needle/stiff wire.", isCorrect: true, feedback: "Push from opposite side.", nextStepId: 2 }
        ]
      },
      {
        id: 2,
        text: "It's stuck fast. Kinked inside. Next trick?",
        options: [
          { label: "Dental pick or fine pliers.", isCorrect: true, feedback: "Grab the tiny end poking out." },
          { label: "Hammer it.", isCorrect: false, feedback: "No!" }
        ]
      }
    ]
  },
  {
    id: 'job-09',
    title: 'Ground Hum',
    customerName: 'David G.',
    difficulty: 'Journeyman',
    guitarType: 'Electric',
    description: 'Loud hum that stops when I touch the strings.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "Hum stops when touching strings. This indicates?",
        options: [
          { label: "Bad ground.", isCorrect: false, feedback: "Actually, it means the guitar IS grounded to the bridge." },
          { label: "Normal operation / Shielding issue.", isCorrect: true, feedback: "Your body acts as an antenna. Grounding drains it.", nextStepId: 2 }
        ]
      },
      {
        id: 2,
        text: "Wait, customer says hum is UNBEARABLY loud compared to other guitars. Likely culprit?",
        options: [
          { label: "Bridge ground wire disconnected.", isCorrect: false, feedback: "If disconnected, touching strings would do nothing." },
          { label: "Output jack wires reversed.", isCorrect: true, feedback: "Hot to ground causes massive hum.", nextStepId: 3 }
        ]
      },
      {
        id: 3,
        text: "You open the jack. Tip is connected to Sleeve (Ground). Fix?",
        options: [
          { label: "Swap wires.", isCorrect: true, feedback: "Hot to Tip, Ground to Sleeve." },
          { label: "Add a capacitor.", isCorrect: false, feedback: "Won't fix reversed phase." }
        ]
      }
    ]
  },
  {
    id: 'job-10',
    title: 'Selector Switch Fails',
    customerName: 'Jimmy P.',
    difficulty: 'Apprentice',
    guitarType: 'Electric',
    description: 'Les Paul toggle switch cuts out in Treble position.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "Open the back cavity. Switch contacts look bent. Diagnosis?",
        options: [
          { label: "Metal fatigue/bending.", isCorrect: true, feedback: "Leaf springs lose tension.", nextStepId: 2 },
          { label: "Bad wood.", isCorrect: false, feedback: "Irrelevant." }
        ]
      },
      {
        id: 2,
        text: "Can you fix leaf contacts without replacing?",
        options: [
          { label: "Bend them back together gently.", isCorrect: true, feedback: "Re-tension the leaves." },
          { label: "Solder them together.", isCorrect: false, feedback: "Switch won't work!" }
        ]
      }
    ]
  },
  {
    id: 'job-11',
    title: 'Strap Button Strip',
    customerName: 'Pete T.',
    difficulty: 'Apprentice',
    guitarType: 'Electric',
    description: 'Screw keeps falling out of the strap button hole.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "Hole is stripped larger than screw. Quick reliable fix?",
        options: [
          { label: "Bigger screw.", isCorrect: false, feedback: "Might crack finish/not fit button." },
          { label: "Toothpick and wood glue.", isCorrect: true, feedback: "Fill hole, let dry, redrill.", nextStepId: 2 }
        ]
      },
      {
        id: 2,
        text: "Glue is dry. Do you screw straight in?",
        options: [
          { label: "Drill pilot hole first.", isCorrect: true, feedback: "Prevent cracking." },
          { label: "Force it.", isCorrect: false, feedback: "Risk splitting wood." }
        ]
      }
    ]
  },
  {
    id: 'job-12',
    title: 'Tremolo Too High',
    customerName: 'Jeff B.',
    difficulty: 'Journeyman',
    guitarType: 'Electric',
    description: 'Strat tremolo is floating at 45 degrees. Action is mile high.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "Bridge is pulled way up. String tension > Spring tension. Fix?",
        options: [
          { label: "Remove strings.", isCorrect: false, feedback: "Band-aid fix." },
          { label: "Tighten claw screws in back.", isCorrect: true, feedback: "Increase spring tension.", nextStepId: 2 }
        ]
      },
      {
        id: 2,
        text: "You tightened screws. Bridge is flat against body now. Customer wants it 'floating' slightly. What now?",
        options: [
          { label: "Loosen claw screws slowly.", isCorrect: true, feedback: "Balance tension until bridge lifts 1/8\"." },
          { label: "Add another spring.", isCorrect: false, feedback: "Will deck it harder." }
        ]
      }
    ]
  },
  {
    id: 'job-13',
    title: 'Nut Binding Pings',
    customerName: 'Eric C.',
    difficulty: 'Apprentice',
    guitarType: 'Electric',
    description: 'High ' + 'ping' + ' sound when tuning G string. Staying in tune is hard.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "The 'ping' is the string catching in the slot then releasing. Cause?",
        options: [
          { label: "Slot too narrow.", isCorrect: true, feedback: "Pinching the string.", nextStepId: 2 },
          { label: "Tuner gears broken.", isCorrect: false, feedback: "Ping comes from nut." }
        ]
      },
      {
        id: 2,
        text: "How to ease the slot?",
        options: [
          { label: "Widen with abrasive cord/file.", isCorrect: true, feedback: "Gently widen, add graphite/lube." },
          { label: "Lower the slot.", isCorrect: false, feedback: "Might buzz." }
        ]
      }
    ]
  },

  // --- NEW ACOUSTIC SCENARIOS ---
  {
    id: 'job-14',
    title: 'Saddle Too Low',
    customerName: 'Neil Y.',
    difficulty: 'Journeyman',
    guitarType: 'Acoustic',
    description: 'Action is too low, strings buzzing. Saddle has no height left.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "Saddle is filed down to the wood. Need to raise action. Best pro fix?",
        options: [
          { label: "Put paper under saddle.", isCorrect: false, feedback: "Tone loss." },
          { label: "Make new bone saddle.", isCorrect: true, feedback: "Best tone and structural integrity.", nextStepId: 2 }
        ]
      },
      {
        id: 2,
        text: "Customer is broke. Needs temp fix. Acceptable shim material?",
        options: [
          { label: "Hardwood veneer strip.", isCorrect: true, feedback: "Transfers vibration well." },
          { label: "Cardboard.", isCorrect: false, feedback: "Absorbs sound." }
        ]
      }
    ]
  },
  {
    id: 'job-15',
    title: 'Bridge Lifting',
    customerName: 'Taylor S.',
    difficulty: 'Master',
    guitarType: 'Acoustic',
    description: 'Can slide a piece of paper under the back corner of the bridge.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "Glue failure. Gap under bridge. Risk?",
        options: [
          { label: "Bridge flies off, damages top.", isCorrect: true, feedback: "Catastrophic failure.", nextStepId: 2 },
          { label: "Just intonation issues.", isCorrect: false, feedback: "Much worse than that." }
        ]
      },
      {
        id: 2,
        text: "Fixing a lifted bridge. Do you just squeeze glue in?",
        options: [
          { label: "Yes, clamp it.", isCorrect: false, feedback: "Old glue blocks new glue adhesion." },
          { label: "Remove bridge, clean old glue, re-glue.", isCorrect: true, feedback: "Wood-to-wood contact needed.", nextStepId: 3 }
        ]
      },
      {
        id: 3,
        text: "Bridge removed. What glue for re-attachment?",
        options: [
          { label: "Epoxy.", isCorrect: false, feedback: "Tone killer, hard to reverse." },
          { label: "Titebond (Aliphatic Resin) or Hide Glue.", isCorrect: true, feedback: "Industry standard." }
        ]
      }
    ]
  },
  {
    id: 'job-16',
    title: 'Dry Guitar Symptom',
    customerName: 'Bob D.',
    difficulty: 'Journeyman',
    guitarType: 'Acoustic',
    description: 'Action suddenly very low, buzzing everywhere. Top looks flat/sunken.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "Sunken top + low action + sharp fret ends. Diagnosis?",
        options: [
          { label: "Severe Dehydration.", isCorrect: true, feedback: "Wood shrank/collapsed.", nextStepId: 2 },
          { label: "Truss rod too tight.", isCorrect: false, feedback: "Wouldn't sink the top." }
        ]
      },
      {
        id: 2,
        text: "First course of action?",
        options: [
          { label: "Raise saddle.", isCorrect: false, feedback: "Band-aid." },
          { label: "Humidify guitar (case humidifier).", isCorrect: true, feedback: "Re-swell the wood over 1-2 weeks.", nextStepId: 3 }
        ]
      },
      {
        id: 3,
        text: "After 1 week at 45% humidity, top rose. Action is good. What if we had adjusted saddle first?",
        options: [
          { label: "Action would now be too high.", isCorrect: true, feedback: "Exactly." },
          { label: "No change.", isCorrect: false, feedback: "Incorrect." }
        ]
      }
    ]
  },
  {
    id: 'job-17',
    title: 'Ball End Rattle',
    customerName: 'Tommy E.',
    difficulty: 'Master',
    guitarType: 'Acoustic',
    description: 'Metallic rattle from bridge area. Bridge pins are loose.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "Pins are popping up. Ball ends likely eating into bridge plate (inside). Diagnosis?",
        options: [
          { label: "Worn Bridge Plate.", isCorrect: true, feedback: "Ball ends pulled through wood.", nextStepId: 2 },
          { label: "Wrong strings.", isCorrect: false, feedback: "Unlikely." }
        ]
      },
      {
        id: 2,
        text: "Repair method for chewed up bridge plate?",
        options: [
          { label: "Bridge Plate Mate / Overlay.", isCorrect: true, feedback: "Reinforce with brass/wood patch." },
          { label: "Superglue the pins.", isCorrect: false, feedback: "Never glue pins!" }
        ]
      }
    ]
  },
  {
    id: 'job-18',
    title: 'Tuner Button Crack',
    customerName: 'Elvis P.',
    difficulty: 'Apprentice',
    guitarType: 'Acoustic',
    description: 'Plastic tuner button crumbled in hand.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "Old plastic rot. Can you replace just the button on sealed tuners?",
        options: [
          { label: "Usually no.", isCorrect: true, feedback: "Often need to replace full machine head.", nextStepId: 2 },
          { label: "Yes, always.", isCorrect: false, feedback: "Depends on brand, often molded on." }
        ]
      },
      {
        id: 2,
        text: "Replacing tuners. Screw holes don't match. What do you do?",
        options: [
          { label: "Leave empty holes.", isCorrect: false, feedback: "Ugly." },
          { label: "Fill old holes (toothpick/glue), drill new.", isCorrect: true, feedback: "Professional install." }
        ]
      }
    ]
  },
  {
    id: 'job-19',
    title: 'High Nut Slots',
    customerName: 'Dolly P.',
    difficulty: 'Journeyman',
    guitarType: 'Acoustic',
    description: 'Cowboy chords (first position) are extremely hard to press down. Pitch goes sharp.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "Hard to press at fret 1. Nut slots likely too high. Check?",
        options: [
          { label: "Press string at 3rd fret, check gap at 1st fret.", isCorrect: true, feedback: "Should be tiny gap (paper thickness).", nextStepId: 2 },
          { label: "Measure at 12th fret.", isCorrect: false, feedback: "That's bridge action." }
        ]
      },
      {
        id: 2,
        text: "Gap is huge. Need to file slots down. Danger?",
        options: [
          { label: "Going too low = Open string buzz.", isCorrect: true, feedback: "One stroke too many ruins nut." },
          { label: "Breaking the file.", isCorrect: false, feedback: "Unlikely." }
        ]
      }
    ]
  },
  {
    id: 'job-20',
    title: 'Plastic Saddle Burr',
    customerName: 'Ed S.',
    difficulty: 'Apprentice',
    guitarType: 'Acoustic',
    description: 'High E string keeps breaking at the bridge.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "String breaks at same spot. Inspect saddle.",
        options: [
          { label: "Look for sharp groove/burr.", isCorrect: true, feedback: "String cuts into plastic, creates knife edge.", nextStepId: 2 },
          { label: "Check tuners.", isCorrect: false, feedback: "Break is at bridge." }
        ]
      },
      {
        id: 2,
        text: "Fix for sharp saddle groove?",
        options: [
          { label: "Sand out the groove gently.", isCorrect: true, feedback: "Smooth the contact point." },
          { label: "Raise action.", isCorrect: false, feedback: "Irrelevant." }
        ]
      }
    ]
  },
  {
    id: 'job-21',
    title: 'Broken Headstock',
    customerName: 'Kurt C.',
    difficulty: 'Master',
    guitarType: 'Electric',
    description: 'Dropped Mustang. Headstock cracked but not detached.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "Crack runs through tuner holes. Openable by hand. First step?",
        options: [
          { label: "Remove tuners/strings.", isCorrect: true, feedback: "Clear the work area.", nextStepId: 2 },
          { label: "Pour glue over finish.", isCorrect: false, feedback: "Messy." }
        ]
      },
      {
        id: 2,
        text: "How to get glue DEEP into crack?",
        options: [
          { label: "Just surface glue.", isCorrect: false, feedback: "Weak joint." },
          { label: "Flex crack open, use suction cup or dental floss to pump glue.", isCorrect: true, feedback: "Hydraulic pressure forces glue in.", nextStepId: 3 }
        ]
      },
      {
        id: 3,
        text: "Clamping strategy?",
        options: [
          { label: "As tight as possible, squeeze out everything.", isCorrect: false, feedback: "Starved joint." },
          { label: "Firm pressure, wipe squeeze out, let sit 24hr.", isCorrect: true, feedback: "Patience." }
        ]
      }
    ]
  },
  {
    id: 'job-22',
    title: 'Pickup Microphonics',
    customerName: 'Jack W.',
    difficulty: 'Journeyman',
    guitarType: 'Electric',
    description: 'Guitar squeals uncontrollably at high gain.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "High pitched feedback even when not playing. Tapping pickup makes loud thud.",
        options: [
          { label: "Microphonic Pickup coils.", isCorrect: true, feedback: "Internal coil windings loose.", nextStepId: 2 },
          { label: "Bad cable.", isCorrect: false, feedback: "Would crackle, not squeal." }
        ]
      },
      {
        id: 2,
        text: "Fix for loose windings?",
        options: [
          { label: "Wax Potting.", isCorrect: true, feedback: "Dip pickup in hot wax to solidify coils." },
          { label: "Tape over pickup.", isCorrect: false, feedback: "Does nothing." }
        ]
      }
    ]
  },
  {
    id: 'job-23',
    title: 'Fret Sprout',
    customerName: 'Winter Tour',
    difficulty: 'Apprentice',
    guitarType: 'Electric',
    description: 'Sharp fret ends again. Quick fix for show.',
    completed: false,
    steps: [
      {
        id: 1,
        text: "User needs quick fix. No time for full humidity treatment.",
        options: [
          { label: "File ends carefully.", isCorrect: true, feedback: "Treat the symptom for the gig.", nextStepId: 2 },
          { label: "Soak neck in water.", isCorrect: false, feedback: "NO!" }
        ]
      },
      {
        id: 2,
        text: "After filing, metal is shiny but sharp edge is gone. Finish touch?",
        options: [
          { label: "Polish fret ends with high grit/eraser.", isCorrect: true, feedback: "Smooth feel for hand." },
          { label: "Leave rough.", isCorrect: false, feedback: "Uncomfortable." }
        ]
      }
    ]
  }
];

export const REFERENCE_DATA: ReferenceItem[] = [
  // --- Measurements ---
  { category: 'Measurements', title: 'Action: Stratocaster', content: 'Bass E: 4/64" (1.6mm)\nTreble E: 3.5/64" (1.4mm)\n@ 17th Fret (Fender Spec) or 12th Fret (Common)' },
  { category: 'Measurements', title: 'Action: Les Paul', content: 'Bass E: 5/64" (2.0mm)\nTreble E: 3/64" (1.2mm)\n@ 12th Fret' },
  { category: 'Measurements', title: 'Action: Acoustic', content: 'Bass E: 6/64" (2.4mm)\nTreble E: 4/64" (1.6mm)\n@ 12th Fret' },
  { category: 'Measurements', title: 'Action: Bass Guitar', content: 'Bass E: 6/64" (2.4mm)\nTreble G: 5/64" (2.0mm)\n@ 12th Fret' },
  { category: 'Measurements', title: 'Relief: Fender (9.5" Radius)', content: '.010" - .012" (0.25mm)\nCapo 1st, press last fret, measure @ 8th.' },
  { category: 'Measurements', title: 'Relief: Gibson (12" Radius)', content: '.012" (0.3mm)\nCapo 1st, press last fret, measure @ 7th-9th.' },
  { category: 'Measurements', title: 'Relief: Bass', content: '.014" (0.35mm)\nMore relief needed for larger string oscillation.' },
  { category: 'Measurements', title: 'Pickup Height: Strat (Single)', content: 'Bass side: 3.5mm\nTreble side: 2.5mm\n(Distance from pole to string, string depressed at last fret)' },
  { category: 'Measurements', title: 'Pickup Height: Humbucker', content: 'Neck: 3/32" (2.4mm)\nBridge: 1/16" (1.6mm)\n(Distance from pole to string, string depressed at last fret)' },
  { category: 'Measurements', title: 'Nut Slot Height (1st Fret)', content: 'Bass E: .020" (.5mm)\nTreble E: .010" (.25mm)\nClearance over 1st fret when open.' },
  
  // --- Troubleshooting ---
  { category: 'Troubleshooting', title: 'Buzz: Open String Only', content: 'Cause: Nut slot too low, wide, or back-angled.\nFix: Fill/recut slot or replace nut.' },
  { category: 'Troubleshooting', title: 'Buzz: First 5 Frets', content: 'Cause: Not enough relief (Back-bow).\nFix: Loosen truss rod (Counter-Clockwise).' },
  { category: 'Troubleshooting', title: 'Buzz: Upper Frets (12+)', content: 'Cause: Too much relief (bow) or high tongue/hump.\nFix: Tighten truss rod slightly, then raise saddles.' },
  { category: 'Troubleshooting', title: 'Buzz: All Frets', content: 'Cause: Action too low everywhere.\nFix: Raise bridge/saddles.' },
  { category: 'Troubleshooting', title: 'Intonation: Sharp', content: 'Note at 12th fret is higher than harmonic.\nFix: Move saddle BACK (lengthen string).' },
  { category: 'Troubleshooting', title: 'Intonation: Flat', content: 'Note at 12th fret is lower than harmonic.\nFix: Move saddle FORWARD (shorten string).' },
  { category: 'Troubleshooting', title: 'Electronics: Hum', content: 'Constant hum.\nFix: Check ground wire to bridge. Check output jack polarity.' },
  { category: 'Troubleshooting', title: 'Electronics: Buzz Stops on Touch', content: 'Normal behavior. Your body is shielding the guitar via the bridge ground.' },
  { category: 'Troubleshooting', title: 'Electronics: Crackle', content: 'Dirty Potentiometer or Switch.\nFix: DeoxIT D5 Contact Cleaner.' },
  { category: 'Troubleshooting', title: 'Structural: Bridge Lift', content: 'Gap under acoustic bridge.\nFix: Remove, clean glue, re-glue with Titebond. Do not just fill gap.' },
  { category: 'Troubleshooting', title: 'Structural: Belly Bulge', content: 'Acoustic top pulling up behind bridge.\nCause: High humidity or age.\nFix: "Bridge Doctor" install or humidity control.' },
  { category: 'Troubleshooting', title: 'Tuning: Pinging Nut', content: 'String catches in slot.\nFix: Lubricate (Graphite/Nut Sauce), widen slot slightly.' },
  { category: 'Troubleshooting', title: 'Tuning: Slipping', content: 'Pitch drops suddenly.\nCause: Bad string winding (lock method needed) or broken tuner gear.' },
  { category: 'Troubleshooting', title: 'Tone: Muddy Humbucker', content: 'Sound is undefined.\nFix: Lower pickup (especially bass side), raise pole pieces.' },
  { category: 'Troubleshooting', title: 'Tone: Harsh/Icepick', content: 'Sound hurts ears.\nFix: Lower pickup treble side, change pot to 250k (if SC).' },
  { category: 'Troubleshooting', title: 'Hardware: Loose Jack', content: 'Jack cup wobbles.\nFix: Tighten inner nut. Use Loctite Blue (removable) to prevent recurrence.' },
  { category: 'Troubleshooting', title: 'Hardware: Striped Button', content: 'Strap falls off.\nFix: Toothpick + Wood Glue in hole, redrill.' },

  // --- Electronics Reference ---
  { category: 'Electronics', title: 'Pot Value: 250k', content: 'Standard for Single Coil (Strat/Tele). Bleeds more highs to ground.' },
  { category: 'Electronics', title: 'Pot Value: 500k', content: 'Standard for Humbuckers. Retains more highs.' },
  { category: 'Electronics', title: 'Capacitor: .047uF', content: 'Standard for Fender. Darker tone roll-off.' },
  { category: 'Electronics', title: 'Capacitor: .022uF', content: 'Standard for Gibson. Brighter tone roll-off.' },
  { category: 'Electronics', title: 'Treble Bleed', content: 'Keeps highs when turning down volume knob. Resistor+Capacitor on volume lugs.' },
  { category: 'Electronics', title: 'Switch: 3-Way Blade', content: 'Telecaster (Bridge / Both / Neck).' },
  { category: 'Electronics', title: 'Switch: 5-Way Blade', content: 'Stratocaster (Bridge / B+M / Mid / M+N / Neck).' },
  { category: 'Electronics', title: 'Jack: Mono', content: 'Tip (Hot), Sleeve (Ground). Standard guitar jack.' },
  { category: 'Electronics', title: 'Jack: Stereo', content: 'Tip (Hot), Ring (Battery Switch), Sleeve (Ground). Used for Active Pickups.' },

  // --- Adhesives & Finish ---
  { category: 'Materials', title: 'Titebond Original (Red)', content: 'Standard wood glue. Hard dry, heat reversible. Interior use.' },
  { category: 'Materials', title: 'Titebond II (Blue)', content: 'Water resistant. Good for repairs, slightly softer dry.' },
  { category: 'Materials', title: 'Titebond III (Green)', content: 'Waterproof. Not recommended for general lutherie (creep issues).' },
  { category: 'Materials', title: 'Superglue (CA) Thin', content: 'Wicking into cracks, fret ends.' },
  { category: 'Materials', title: 'Superglue (CA) Medium/Thick', content: 'Drop fills, nut slot filling.' },
  { category: 'Materials', title: 'Hide Glue', content: 'Traditional. Protein based. Reversible with heat/moisture. Invisible line.' },
  { category: 'Materials', title: 'Nitrocellulose Lacquer', content: 'Vintage style. Melts into previous layers. Checks (cracks) with temp changes.' },
  { category: 'Materials', title: 'Polyurethane', content: 'Modern standard. Durable, hard shell. Harder to patch invisibly.' },
  { category: 'Materials', title: 'Naphtha (Lighter Fluid)', content: 'Safe cleaner for most finishes. Removes sticker gunk.' },
  { category: 'Materials', title: 'Lemon Oil', content: 'Conditioner for Rosewood/Ebony. DO NOT use on Maple.' },

  // --- Tools ---
  { category: 'Tools', title: 'Radius Gauge', content: 'Matches fretboard curve. Essential for saddle setup.' },
  { category: 'Tools', title: 'Fret Rocker', content: 'Short straightedge. Finds high spots on individual frets.' },
  { category: 'Tools', title: 'Notched Straightedge', content: 'Reads fretboard wood straightness ignoring frets. For truss rod check.' },
  { category: 'Tools', title: 'Fret Crowning File', content: 'Rounds the top of fret after leveling.' },
  { category: 'Tools', title: 'Nut Slotting Files', content: 'Gauged specifically for string widths (.010, .013, .017, etc).' },
  { category: 'Tools', title: 'Soldering Iron', content: '40-60 Watts recommended for guitar pots (grounding to back requires heat).' },
  { category: 'Tools', title: 'Multimeter', content: 'Check continuity (beeps) and resistance (Ohms).' }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  { id: 1, question: "Which tool is used to check if frets are level?", options: ["Radius Gauge", "Fret Rocker", "Feeler Gauge", "String Winder"], correctAnswer: 1 },
  { id: 2, question: "What is the standard scale length of a Stratocaster?", options: ["24.75 inch", "25.0 inch", "25.5 inch", "26.0 inch"], correctAnswer: 2 },
  { id: 3, question: "Which direction do you turn a truss rod to tighten it?", options: ["Clockwise", "Counter-Clockwise"], correctAnswer: 0 },
  { id: 4, question: "What creates the 'hum' in single coil pickups?", options: ["60-cycle mains interference", "Bad grounding", "The wood type", "Old strings"], correctAnswer: 0 },
  { id: 5, question: "What glue is heat reversible and traditional?", options: ["Epoxy", "Superglue", "Hide Glue", "Gorilla Glue"], correctAnswer: 2 },
  { id: 6, question: "Pot value for Humbuckers?", options: ["250k", "500k", "1 Meg", "25k"], correctAnswer: 1 },
];

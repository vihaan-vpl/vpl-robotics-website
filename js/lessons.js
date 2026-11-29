/*
 * VPL Robotics lesson content. Edit the text here; the platform builds every tab from it.
 *   learn: teaching cards (t = title, b = body), one idea per card
 *   flash: flashcards (term / def)
 *   match: matching pairs (term / def), keep definitions short
 *   quiz:  multiple choice; the FIRST option is the correct one (they get shuffled on screen)
 *   study: study guide sections (h = heading, items = bullet points)
 *   cram:  6 to 8 must-remember one-liners
 *   drill: sentences to type 20 times each
 * Rule: no drivetrain content anywhere.
 */
window.VPL_LESSONS = [
  {
    id: 1,
    title: "Parts",
    blurb: "Meet the metal, screws, nuts, gears and electronics that every VEX robot is made from.",
    learn: [
      { t: "C-channels", b: "A C-channel is a long metal piece shaped like the letter C. It's the main \"bone\" of a robot. The rows of holes let you attach things almost anywhere." },
      { t: "Halfcuts", b: "A halfcut is a skinnier C-channel, about half as wide. Use it when a full C-channel would be too big or too heavy." },
      { t: "Star screws", b: "VEX robots use #8-32 screws with a star-shaped hole on top. The star shape lets your tool grip tightly, so the screw head doesn't get chewed up." },
      { t: "Lock nuts", b: "A lock nut has a nylon ring inside. The ring grips the screw so the nut won't wiggle loose. Use lock nuts for parts that should stay put for good." },
      { t: "Keps nuts", b: "A Keps nut has a toothed washer stuck to it. It goes on and comes off fast, so it's great while you're still testing an idea." },
      { t: "Standoffs", b: "A standoff is a metal post with screw threads on both ends. It holds two parts apart at an exact distance, like a pillar." },
      { t: "Spacers", b: "Spacers are small plastic rings that slide onto screws or axles. They fill empty gaps so parts don't slide around." },
      { t: "Axles", b: "Axles are square metal rods that turn gears and wheels. Low strength axles are thin. High strength axles are thicker and tougher for heavy jobs." },
      { t: "Gears", b: "Gears are wheels with teeth that push on each other. VEX gears come in sizes from a small 12-tooth gear up to a big 84-tooth gear." },
      { t: "Wheels", b: "Omni wheels have tiny rollers around the edge so they can slide sideways. Traction wheels are grippy and don't slide. Flex wheels are squishy and great for grabbing things." },
      { t: "Bearings", b: "A bearing is a small plastic piece that sits where an axle goes through metal. It lets the axle spin smoothly without rubbing on the metal." },
      { t: "Shaft collars", b: "A shaft collar clamps onto an axle with a tiny screw. It stops the axle from sliding out of place." },
      { t: "Motors", b: "Motors make things move. A V5 motor plugs into the brain with a cable and spins an axle." },
      { t: "Tools", b: "Use a star-shaped driver for screws and a small wrench or nut driver to hold the nut on the other side." },
      { t: "Electronics", b: "The brain is the robot's computer. The battery gives it power. The radio lets the brain talk to the controller without wires." }
    ],
    flash: [
      { term: "C-channel", def: "The main metal building piece, shaped like the letter C." },
      { term: "Halfcut", def: "A skinnier C-channel, about half as wide." },
      { term: "Star screw", def: "The standard #8-32 VEX screw with a star-shaped hole on top." },
      { term: "Hex screw", def: "A screw with a six-sided hole. Don't use it: it strips too easily." },
      { term: "Lock nut", def: "A nut with a nylon ring inside that keeps it tight. For permanent parts." },
      { term: "Keps nut", def: "A nut with a toothed washer attached. Quick on and off for testing ideas." },
      { term: "Standoff", def: "A metal post that holds two parts apart at an exact distance." },
      { term: "Spacer", def: "A plastic ring that fills a gap on a screw or axle." },
      { term: "Axle", def: "A square metal rod that turns gears and wheels." },
      { term: "Bearing", def: "A plastic piece that helps an axle spin smoothly through metal." },
      { term: "Shaft collar", def: "A clamp that stops an axle from sliding out." },
      { term: "Brain", def: "The robot's computer. Motors and sensors plug into it." }
    ],
    match: [
      { term: "C-channel", def: "Main metal piece shaped like a C" },
      { term: "Lock nut", def: "Has a nylon ring and stays tight" },
      { term: "Keps nut", def: "Quick nut for testing ideas" },
      { term: "Standoff", def: "Post that holds parts apart" },
      { term: "Shaft collar", def: "Stops an axle from sliding out" },
      { term: "Bearing", def: "Helps an axle spin smoothly" },
      { term: "Brain", def: "The robot's computer" }
    ],
    quiz: [
      { q: "What is a C-channel?", o: ["The main metal building piece, shaped like a C", "A type of wheel", "A kind of battery"] },
      { q: "Which screws should you always use?", o: ["Star screws", "Hex screws", "Any screw you can find"] },
      { q: "Which nut is best for a permanent connection?", o: ["Lock nut", "Keps nut", "It doesn't matter"] },
      { q: "What does a shaft collar do?", o: ["Stops an axle from sliding out", "Makes a gear spin faster", "Charges the battery"] },
      { q: "Which part is the robot's computer?", o: ["The brain", "The radio", "The standoff"] },
      { q: "What does a standoff do?", o: ["Holds two parts apart at an exact distance", "Makes wheels grippy", "Connects to the controller"] }
    ],
    study: [
      { h: "Metal building pieces", items: [
        "<b>C-channels</b> are the main metal pieces. They're shaped like the letter C.",
        "<b>Halfcuts</b> are skinnier C-channels for tight or light spots.",
        "The holes let you attach parts almost anywhere."
      ]},
      { h: "Screws and nuts", items: [
        "Standard VEX screws are <b>#8-32 star screws</b>.",
        "<b>Never use hex screws.</b> They strip too easily.",
        "<b>Lock nuts</b> have a nylon ring and are for permanent connections.",
        "<b>Keps nuts</b> are quick on and off, for prototyping and screw joints."
      ]},
      { h: "Spacing parts", items: [
        "<b>Standoffs</b> hold parts apart at an exact distance.",
        "<b>Spacers</b> fill gaps so parts don't slide around."
      ]},
      { h: "Parts that spin", items: [
        "<b>Axles</b> are square rods. Low strength = thin, high strength = thick and tough.",
        "<b>Gears</b> come from 12 teeth up to 84 teeth.",
        "<b>Omni</b> wheels slide sideways, <b>traction</b> wheels grip, <b>flex</b> wheels squish.",
        "<b>Bearings</b> help axles spin smoothly through metal.",
        "<b>Shaft collars</b> stop axles from sliding out."
      ]},
      { h: "Power, brains and tools", items: [
        "<b>Motors</b> make things move and plug into the brain.",
        "<b>Brain</b> = computer. <b>Battery</b> = power. <b>Radio</b> = talks to the controller.",
        "Use a <b>star driver</b> for screws and a <b>wrench or nut driver</b> for nuts."
      ]}
    ],
    cram: [
      "C-channels are the robot's main metal bones.",
      "Always use #8-32 star screws. Never hex screws.",
      "Lock nut = permanent. Keps nut = quick testing.",
      "Standoffs hold parts apart. Spacers fill gaps.",
      "High strength axles are thicker and tougher.",
      "Bearings let axles spin smoothly through metal.",
      "Shaft collars keep axles from sliding out.",
      "Brain = computer, battery = power, radio = wireless link."
    ],
    drill: [
      "Always use star screws.",
      "Never use hex screws.",
      "Lock nuts are for permanent connections.",
      "Keps nuts are for quick prototyping."
    ]
  },

  {
    id: 2,
    title: "Bracing and Joints",
    blurb: "Learn why some robots wobble and others stay rock solid, plus how to make parts that pivot.",
    learn: [
      { t: "What is bracing?", b: "Bracing means adding extra pieces that hold a structure steady, like the cross pieces on a ladder or a bookshelf." },
      { t: "Why brace?", b: "Without bracing, tall parts can wobble, bend or twist when the robot bumps into things. Bracing makes them stiff and strong." },
      { t: "Triangles are strongest", b: "Push on a square and it can squish into a diamond. A triangle can't change shape unless a side breaks. That's why bridges and towers are full of triangles." },
      { t: "Two points of connection", b: "If a part is held by only one screw, it can spin around that screw. Add a second screw and it's locked in place." },
      { t: "Cantilevers", b: "A cantilever is a part supported on one side only, like a diving board. The free end can bend and droop." },
      { t: "Fixing a cantilever", b: "Support the part on both sides when you can. If you can't, add a brace so the free end stays straight." },
      { t: "Screw joints", b: "A screw joint lets a part turn around a screw, like a hinge. Leave the nut snug but not tight, so the part can still move." },
      { t: "Smooth joints", b: "Put a spacer between parts that move against each other, so metal doesn't rub on metal." }
    ],
    flash: [
      { term: "Bracing", def: "Extra pieces that hold a structure steady and strong." },
      { term: "Structure", def: "The frame of parts that holds everything together." },
      { term: "Triangle", def: "The strongest shape. It can't squish into a new shape." },
      { term: "Two points of connection", def: "Two screws holding a part, so it can't rotate." },
      { term: "Cantilever", def: "A part supported on one side only, like a diving board." },
      { term: "Screw joint", def: "A joint where a part turns around a screw, like a hinge." },
      { term: "Pivot", def: "The point that something turns around." },
      { term: "Stiff", def: "Hard to bend or wobble. Bracing makes parts stiff." }
    ],
    match: [
      { term: "Bracing", def: "Extra pieces that hold a structure steady" },
      { term: "Triangle", def: "The strongest shape" },
      { term: "Two points of connection", def: "Stops a part from spinning" },
      { term: "Cantilever", def: "Supported on one side only" },
      { term: "Screw joint", def: "Lets a part turn around a screw" },
      { term: "Pivot", def: "The point something turns around" }
    ],
    quiz: [
      { q: "What is the strongest shape for building?", o: ["Triangle", "Square", "Circle"] },
      { q: "Why do we add bracing?", o: ["To make a structure stiff and strong", "To make the robot heavier on purpose", "To make the robot look cool"] },
      { q: "How many points of connection stop a part from spinning?", o: ["Two", "One", "Zero"] },
      { q: "What is a cantilever?", o: ["A part supported on one side only", "A part held on both sides", "A type of nut"] },
      { q: "What does a screw joint let a part do?", o: ["Turn around a screw", "Stay completely still", "Hold the battery"] }
    ],
    study: [
      { h: "Bracing", items: [
        "<b>Bracing</b> adds extra pieces so a structure doesn't wobble, bend or twist.",
        "Braced robots survive bumps much better."
      ]},
      { h: "Triangles", items: [
        "<b>Triangles are the strongest shape.</b>",
        "Squares can squish into diamonds. Triangles can't change shape.",
        "Add a diagonal piece to turn a square into two triangles."
      ]},
      { h: "Holding parts still", items: [
        "One screw lets a part spin around it.",
        "<b>Two points of connection stop parts from rotating.</b>"
      ]},
      { h: "Cantilevers", items: [
        "A <b>cantilever</b> is supported on one side only, like a diving board.",
        "The free end can droop. Support both sides or add a brace."
      ]},
      { h: "Screw joints", items: [
        "A <b>screw joint</b> lets a part turn around a screw, like a hinge.",
        "Keep the nut snug, not tight, so the part can move.",
        "Use a spacer so metal doesn't rub on metal."
      ]}
    ],
    cram: [
      "Bracing makes structures stiff and strong.",
      "Triangles are the strongest shape.",
      "One screw lets a part spin. Two screws stop it.",
      "Cantilever = supported on one side only.",
      "Support cantilevers on both sides or brace them.",
      "Screw joint = a part turns around a screw, like a hinge.",
      "Snug, not tight, so screw joints can move."
    ],
    drill: [
      "Triangles are the strongest shape.",
      "Two points of connection stop parts from rotating.",
      "A cantilever is supported on one side only.",
      "Bracing makes structures strong."
    ]
  },

  {
    id: 3,
    title: "Gear Ratios",
    blurb: "Discover how gears trade speed for strength, and how to work out how fast a gear will spin.",
    learn: [
      { t: "Gears work in pairs", b: "When two gears touch, turning one makes the other turn too, in the opposite direction." },
      { t: "Driving and driven", b: "The driving gear is the one the motor turns. The driven gear is the one getting pushed." },
      { t: "What is torque?", b: "Torque is turning force: how hard something can twist. More torque means it can lift or push heavier things." },
      { t: "What is rpm?", b: "Speed is measured in rpm, which means rotations per minute: how many full turns something makes in one minute." },
      { t: "Gearing up", b: "When a big gear drives a small gear, the small gear spins faster but with less force. Gear up = faster but weaker." },
      { t: "Gearing down", b: "When a small gear drives a big gear, the big gear spins slower but with more force. Gear down = stronger but slower." },
      { t: "Motor cartridges", b: "V5 motors have a cartridge inside that sets their speed. Red = 100 rpm, green = 200 rpm, blue = 600 rpm." },
      { t: "The speed formula", b: "Output rpm = motor rpm × driving teeth ÷ driven teeth." },
      { t: "Worked example", b: "A green 200 rpm motor turns a 60-tooth gear, which drives a 12-tooth gear. 200 × 60 ÷ 12 = 1000 rpm. A big gear driving a small gear made it much faster!" }
    ],
    flash: [
      { term: "Gear", def: "A wheel with teeth that pushes on other gears." },
      { term: "Teeth", def: "The bumps around a gear. Bigger gears have more teeth." },
      { term: "Driving gear", def: "The gear the motor turns." },
      { term: "Driven gear", def: "The gear that gets pushed by the driving gear." },
      { term: "Torque", def: "Turning force: how hard something can twist." },
      { term: "RPM", def: "Rotations per minute: how many full turns in one minute." },
      { term: "Gear up", def: "Big gear drives small gear: faster but weaker." },
      { term: "Gear down", def: "Small gear drives big gear: stronger but slower." },
      { term: "Cartridge", def: "The part inside a V5 motor that sets its speed: red 100, green 200, blue 600 rpm." }
    ],
    match: [
      { term: "Torque", def: "Turning force" },
      { term: "RPM", def: "Turns per minute" },
      { term: "Gear up", def: "Faster but weaker" },
      { term: "Gear down", def: "Stronger but slower" },
      { term: "Driving gear", def: "The gear the motor turns" },
      { term: "Driven gear", def: "The gear being pushed" }
    ],
    quiz: [
      { q: "What is torque?", o: ["Turning force", "How fast something spins", "A type of gear"] },
      { q: "A big gear drives a small gear. What happens?", o: ["Faster but weaker", "Slower but stronger", "Nothing changes"] },
      { q: "A small gear drives a big gear. What happens?", o: ["Stronger but slower", "Faster but weaker", "The gears stop"] },
      { q: "How fast is a green cartridge?", o: ["200 rpm", "100 rpm", "600 rpm"] },
      { q: "Which cartridge is the fastest?", o: ["Blue (600 rpm)", "Red (100 rpm)", "Green (200 rpm)"] },
      { q: "What does rpm stand for?", o: ["Rotations per minute", "Robots per meter", "Rolls per motor"] }
    ],
    study: [
      { h: "How gears work", items: [
        "Touching gears turn each other in opposite directions.",
        "The <b>driving gear</b> is turned by the motor. The <b>driven gear</b> gets pushed."
      ]},
      { h: "Torque and speed", items: [
        "<b>Torque</b> is turning force.",
        "<b>RPM</b> means rotations per minute."
      ]},
      { h: "Gear up vs. gear down", items: [
        "<b>Gear up:</b> big gear drives small gear = faster but weaker.",
        "<b>Gear down:</b> small gear drives big gear = stronger but slower."
      ]},
      { h: "Motor cartridges", items: [
        "<b>Red</b> = 100 rpm (strongest, slowest).",
        "<b>Green</b> = 200 rpm.",
        "<b>Blue</b> = 600 rpm (fastest)."
      ]},
      { h: "The formula", items: [
        "<b>Output rpm = motor rpm × driving teeth ÷ driven teeth</b>",
        "Example: 200 × 60 ÷ 12 = 1000 rpm."
      ]}
    ],
    cram: [
      "Torque = turning force.",
      "RPM = rotations per minute.",
      "Gear up: big drives small = faster, weaker.",
      "Gear down: small drives big = stronger, slower.",
      "Red 100, green 200, blue 600 rpm.",
      "Output rpm = motor rpm × driving teeth ÷ driven teeth.",
      "200 × 60 ÷ 12 = 1000 rpm."
    ],
    drill: [
      "Output rpm equals motor rpm times driving teeth divided by driven teeth.",
      "Gear up means faster but weaker.",
      "Gear down means stronger but slower.",
      "Torque is turning force."
    ]
  },

  {
    id: 4,
    title: "Intakes",
    blurb: "Build the part of the robot that grabs game pieces and pulls them in.",
    learn: [
      { t: "What is an intake?", b: "An intake is the part of the robot that grabs game pieces and pulls them in." },
      { t: "The first stage", b: "The first stage is the part of the intake that touches the game piece first. It should reach out in front and grab quickly." },
      { t: "Rollers", b: "Most intakes use rollers: spinning axles covered with grippy things that pull pieces in." },
      { t: "Flex wheel rollers", b: "Flex wheels are squishy. They squeeze around a game piece and grip it well." },
      { t: "Rubber band rollers", b: "Rubber bands stretched along a roller make a cheap, grippy surface that bends around odd shapes." },
      { t: "Moving pieces through", b: "After grabbing a piece, the robot has to carry it across or up to where it's stored or scored." },
      { t: "Hooks", b: "Hooks on a moving chain or belt catch pieces and carry them along." },
      { t: "Flaps", b: "Flaps are bendy paddles that spin around and push pieces forward." },
      { t: "Rows of rollers", b: "Several rollers in a row can pass a piece along, like a conveyor belt at the grocery store." }
    ],
    flash: [
      { term: "Intake", def: "The part of the robot that picks up game pieces." },
      { term: "Game piece", def: "The object robots pick up and score in a competition." },
      { term: "First stage", def: "The part of the intake that touches the game piece first." },
      { term: "Roller", def: "A spinning axle with grippy parts that pulls pieces in." },
      { term: "Flex wheel", def: "A squishy wheel that squeezes and grips game pieces." },
      { term: "Rubber band roller", def: "A roller wrapped with rubber bands to make it grippy." },
      { term: "Hook", def: "A small catch on a chain or belt that carries pieces along." },
      { term: "Flap", def: "A bendy paddle that spins and pushes pieces forward." }
    ],
    match: [
      { term: "Intake", def: "Picks up game pieces" },
      { term: "First stage", def: "Touches the piece first" },
      { term: "Roller", def: "Spinning axle that pulls pieces in" },
      { term: "Flex wheel", def: "Squishy wheel that grips" },
      { term: "Hook", def: "Catches pieces on a chain or belt" },
      { term: "Flap", def: "Bendy paddle that pushes pieces" }
    ],
    quiz: [
      { q: "What does an intake do?", o: ["Picks up game pieces", "Lifts the whole robot off the ground", "Charges the battery"] },
      { q: "What is the first stage of an intake?", o: ["The part that touches the game piece first", "The last part you build", "The robot's brain"] },
      { q: "Why are flex wheels good for intakes?", o: ["They're squishy and grip pieces well", "They're the heaviest wheels", "They never spin"] },
      { q: "What do rubber bands on a roller do?", o: ["Make a grippy surface that bends around pieces", "Make the roller slippery", "Hold the battery in place"] },
      { q: "Which of these can move pieces across the robot?", o: ["Hooks, flaps, or rollers", "Only screws", "Only the battery"] }
    ],
    study: [
      { h: "What intakes do", items: [
        "An <b>intake</b> picks up game pieces and pulls them in.",
        "The <b>first stage</b> touches the piece first and should grab fast."
      ]},
      { h: "Rollers", items: [
        "Rollers are spinning axles with grippy parts.",
        "<b>Flex wheels</b> squish and grip.",
        "<b>Rubber bands</b> make a cheap grippy surface that bends around odd shapes."
      ]},
      { h: "Moving pieces through the robot", items: [
        "<b>Hooks</b> on a chain or belt carry pieces.",
        "<b>Flaps</b> spin and push pieces forward.",
        "<b>Rows of rollers</b> pass pieces along like a conveyor belt."
      ]}
    ],
    cram: [
      "An intake picks up game pieces.",
      "The first stage touches the piece first.",
      "Rollers spin and pull pieces in.",
      "Flex wheels squish and grip.",
      "Rubber bands make rollers grippy.",
      "Hooks, flaps, or rollers move pieces through the robot."
    ],
    drill: [
      "An intake picks up game pieces.",
      "The first stage touches the game piece first.",
      "Flex wheels grip game pieces."
    ]
  },

  {
    id: 5,
    title: "Lifts",
    blurb: "Raise game pieces up high with two-bars, four-bars, chain bars and linear lifts.",
    learn: [
      { t: "What is a lift?", b: "A lift raises things up, like lifting a game piece so the robot can score it up high." },
      { t: "Two-bar", b: "A two-bar is an arm that swings up around one pivot point. The whole arm rotates, so whatever is on the end tilts as it rises." },
      { t: "Four-bar", b: "A four-bar uses two arms that move together. As it lifts, the load stays level, so game pieces don't slide off." },
      { t: "Chain bar", b: "A chain bar uses a chain to keep the load level as the arm swings. It's lighter than a four-bar." },
      { t: "Towers", b: "Towers are the tall, braced parts that hold the lift up. Strong towers stop the lift from wobbling." },
      { t: "Linear lifts", b: "A linear lift moves straight up and down instead of swinging in a curve, kind of like an elevator." },
      { t: "Picking a lift", b: "Simple and quick? Two-bar. Load must stay flat? Four-bar or chain bar. Need to go straight up? Linear lift." },
      { t: "Lifts need strength", b: "Lifting heavy things takes torque, so lifts are usually geared down: stronger but slower." }
    ],
    flash: [
      { term: "Lift", def: "A mechanism that raises things up." },
      { term: "Two-bar", def: "A lift where the whole arm rotates around one pivot." },
      { term: "Four-bar", def: "A lift with two arms that keeps its load level." },
      { term: "Chain bar", def: "A lighter lift that uses a chain to keep the load level." },
      { term: "Tower", def: "The tall, braced part that holds the lift up." },
      { term: "Linear lift", def: "A lift that moves straight up and down." },
      { term: "Pivot", def: "The point an arm turns around." },
      { term: "Level load", def: "A load that stays flat instead of tilting." }
    ],
    match: [
      { term: "Lift", def: "Raises things up" },
      { term: "Two-bar", def: "The whole arm rotates" },
      { term: "Four-bar", def: "Keeps its load level" },
      { term: "Chain bar", def: "Lighter, uses a chain to stay level" },
      { term: "Tower", def: "Holds the lift up" },
      { term: "Linear lift", def: "Moves straight up" }
    ],
    quiz: [
      { q: "What does a lift do?", o: ["Raises things up", "Picks things up off the floor", "Makes the robot faster"] },
      { q: "On a two-bar, what moves?", o: ["The whole arm rotates", "Nothing moves", "It slides straight up"] },
      { q: "What is special about a four-bar?", o: ["It keeps its load level", "It is the lightest lift", "It uses no screws"] },
      { q: "What keeps the load level on a chain bar?", o: ["A chain", "A rubber band", "A magnet"] },
      { q: "Which lift moves straight up?", o: ["Linear lift", "Two-bar", "Chain bar"] }
    ],
    study: [
      { h: "What lifts do", items: [
        "A <b>lift</b> raises things up so the robot can score high.",
        "<b>Towers</b> hold the lift up. Brace them so they don't wobble."
      ]},
      { h: "Arms that swing", items: [
        "<b>Two-bar:</b> the whole arm rotates around one pivot. The load tilts.",
        "<b>Four-bar:</b> two arms move together and keep the load level.",
        "<b>Chain bar:</b> lighter, and a chain keeps the load level."
      ]},
      { h: "Going straight up", items: [
        "<b>Linear lifts</b> move straight up and down, like an elevator."
      ]},
      { h: "Picking a lift", items: [
        "Simple and quick: <b>two-bar</b>.",
        "Load must stay flat: <b>four-bar</b> or <b>chain bar</b>.",
        "Straight up: <b>linear lift</b>."
      ]}
    ],
    cram: [
      "A lift raises things up.",
      "Two-bar: the whole arm rotates.",
      "Four-bar: keeps its load level.",
      "Chain bar: lighter, chain keeps the load level.",
      "Towers hold the lift up.",
      "Linear lifts move straight up.",
      "Lifts are usually geared down for strength."
    ],
    drill: [
      "A four-bar keeps its load level.",
      "A two-bar rotates the whole arm.",
      "Towers hold the lift.",
      "Linear lifts move straight up."
    ]
  }
];

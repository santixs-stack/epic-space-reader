// Authored content only. Each choice list starts with the supported answer.
// Positions are shuffled at runtime. Recaps finish with a plausible false event.
const issues = [
  {
    "title": "Pickle’s Signal",
    "topic": "Air in motion",
    "place": "Bio lab",
    "toy": "Moon mug",
    "intro": "I woke up hanging from a ceiling hook by my underpants. BOLT was yelling, “Gran’s ship is stuck outside! We need Pickle. Where’s Pickle?”",
    "joke": "I checked the breakfast bowls. Found six pieces of toast, zero newts and one pair of pants. Hang on. I’ll get you down.",
    "signal": "Cadet, it’s Gran. Everyone on my ship is safe. On the lab camera I saw Pickle’s travel pod come loose when the fan started. His lid stayed shut. Can you find him?",
    "listen": [
      "What did the doctor see come loose?",
      "Pickle’s travel pod",
      "A fan blade",
      "The lid of the pod"
    ],
    "log": "In our orbiting lab, loose objects float. Yesterday I opened my notebook and three pages drifted away. I switched on the big fan. All three slid across the room in the same direction. I found them stuck to the screen where air enters the fan. That screen is called the air intake.",
    "goal": "Where would you search for a light, loose pod?",
    "spots": [
      "Air intake",
      "Lunch locker",
      "Floor hatch"
    ],
    "hint": "Trace the path of the paper when the fan came on. What else could take that trip?",
    "find": "A round glass pod was pressed against the screen where air entered the fan. Two green feet waved at me. Then two more. Pickle was inside!",
    "claim": "Pickle must have steered his pod to the screen. I always knew he was a pilot.",
    "evidence": [
      "Which clue shows what carried the pod there?",
      "Loose pages and the duck took the same path.",
      "Pickle waved all four feet.",
      "The lid stayed shut the whole time."
    ],
    "finish": "Pickle sneezed on my face. His collar flashed a message from Gran. GET TO THE WINDOW. I NEED THREE TAPS BACK.",
    "recap": [
      "The fan started as the pod came loose.",
      "We found the pod against a screen.",
      "Pickle’s collar flashed a message.",
      "Pickle steered his pod down the hall."
    ],
    "mission": "Find Pickle so we can read Gran’s message.",
    "talk": "How did a rubber duck help you find Pickle?"
  },
  {
    "title": "The Silent Boom",
    "topic": "Sound waves",
    "place": "Lookout",
    "toy": "Comet poster",
    "intro": "Gran needed three taps back. It was our family signal for “Save me a seat.” The big door between us was stuck, and our radio could only listen. How could I answer her?",
    "joke": "I saw the beacon go BOOM. My ears heard absolutely nothing. Should I send them in for repairs?",
    "signal": "The rock broke our beacon before our ship reached the dock. My first tap came later, when the ship touched the station. You should feel three taps. Can you send three back?",
    "listen": [
      "When did the tapping start?",
      "When the ship touched the station",
      "Before the beacon broke",
      "As the beacon flashed"
    ],
    "log": "A sound starts with a vibration, a tiny back and forth motion. In air, particles bump their neighbors and pass it on. A solid like metal can pass it on too. In the nearly empty space between our ships there are too few particles to carry a sound we can hear. Light can cross that gap.",
    "goal": "Where could the taps travel from the docked ship?",
    "spots": [
      "Metal rail",
      "Empty gap",
      "Beacon light"
    ],
    "hint": "Find something solid that links the two ships.",
    "find": "I pressed my glove to the rail. TAP TAP TAP. A tiny contact speaker hung loose. We needed to join it to the rail so the crew could hear us tap back.",
    "claim": "The taps came from the beacon breaking up. The sound just took its time crossing empty space.",
    "evidence": [
      "What breaks BOLT’s theory?",
      "The taps began only after the ships touched.",
      "The flash looked like glitter.",
      "Gran held up three fingers."
    ],
    "finish": "The mail tube spat out a note. SAVE THE BEANS! On the back Gran had drawn a birthday cake with one crooked candle. I knew exactly whose birthday was coming.",
    "recap": [
      "The beacon broke apart in silence.",
      "Vibrations reached us through metal.",
      "The crew sent a note about beans.",
      "Sound raced through empty space."
    ],
    "mission": "Send Gran three taps through the closed dock.",
    "talk": "Why could Pickle feel the taps but nobody could hear the beacon break?"
  },
  {
    "title": "The Hungry Garden",
    "topic": "Photosynthesis",
    "place": "Greenhouse",
    "toy": "Bean garden",
    "intro": "Gran’s note said SAVE THE BEANS. We’d planted them for BOLT’s first birthday dinner. Now one tray looked like a tiny forest. The other looked like my hair on a Monday.",
    "joke": "I combed every leaf. They still look terrible. Please tell me you have a better idea.",
    "signal": "Both trays have water. Both are warm. The healthy tray sits under the reading lamp I left on. The other tray has been in shadow for days. I can see the difference on the garden camera.",
    "listen": [
      "What did only the healthy tray have?",
      "A working light",
      "Extra water",
      "A warmer room"
    ],
    "log": "A seed has a little stored food to help it sprout. As that supply runs low, a plant needs to make food in its leaves. It uses energy from light to turn water and carbon dioxide from the air into sugars. This process is called photosynthesis. A plant can have wet soil and still go hungry.",
    "goal": "Which part of the dark tray’s setup needs a closer look?",
    "spots": [
      "Grow lamp",
      "Water tank",
      "Heater"
    ],
    "hint": "Compare the trays. What was different even though the air and soil were alike?",
    "find": "The lamp over the pale beans was off. Pickle had curled around the green switch like a tiny scarf. I moved him to my shoulder so I could test the lamp.",
    "claim": "The pale beans are hungry. Double the water! Triple it! I can borrow a swimming pool.",
    "evidence": [
      "Why would extra water alone fail?",
      "Leaves need light energy to make sugars.",
      "The room was warm.",
      "BOLT put flags by the beans."
    ],
    "finish": "Gran’s reply came through the tube. WE NEED WATER FOR OUR SEEDLINGS. GET THE BLUE KEY FROM THE DINING ROOM. A red dot blinked on the locked door.",
    "recap": [
      "One tray sat in shadow for days.",
      "We restored light to its leaves.",
      "New leaves grew on the pale plants.",
      "The beans needed a colder room."
    ],
    "mission": "Find out why BOLT’s birthday beans are turning yellow.",
    "talk": "What would you say to BOLT to show the sick plants weren’t his fault?"
  },
  {
    "title": "The Turnaround Beam",
    "topic": "Reflection",
    "place": "Optics deck",
    "toy": "Prism lamp",
    "intro": "Gran needed water for the seedlings on the docked ship. The key to our spare tank was in the dining room. When I pressed OPEN, a red spot appeared on my shoe. The door didn’t budge.",
    "joke": "We could move the door down to your shoe. Give me a week and a very big wrench.",
    "signal": "The blue key is under the plate on the cake cart. Light on the top sensor opens the dining room. Light on the bottom one starts the party. Whatever you do, spare us the trumpet.",
    "listen": [
      "Which sensor opens the hatch?",
      "The upper one",
      "The lower one",
      "The one on my shoe"
    ],
    "log": "Light travels in straight lines through the clear air of the dining room. A mirror turns its path. Think of a ball bouncing off a wall. When you tilt a flat mirror, light bounces off in a new direction. A clear window lets most of the light through. Dark cloth soaks most of it up.",
    "goal": "Which object could turn the beam toward the sensor?",
    "spots": [
      "Flat mirror",
      "Clear window",
      "Black cloth"
    ],
    "hint": "Look for the surface that bounces light back in a new direction.",
    "find": "The door had a small mirror on a stand. Its handle had slipped out of a slot. When BOLT held the stand steady, I could turn the handle a little at a time.",
    "claim": "Maybe we could have left the mirror alone and just made the lamp brighter.",
    "evidence": [
      "What changes the beam’s direction?",
      "Tilting the mirror moves the reflected spot.",
      "The sensor is high up.",
      "The bottom sensor played a song."
    ],
    "finish": "The wrapped key slid through the floor grate. BOLT stared down through the bars. “I picked the wrong thing.”",
    "recap": [
      "The beam missed the upper sensor.",
      "A mirror redirected the light.",
      "The key fell through the bars.",
      "We bent light by making it brighter."
    ],
    "mission": "Open the dining room to get the water key.",
    "talk": "How did BOLT’s shiny head help you open the dining room?"
  },
  {
    "title": "The Key Below",
    "topic": "Magnetism",
    "place": "Cargo rail",
    "toy": "Crane model",
    "intro": "The key to Gran’s water tank was stuck below the dining room floor. BOLT had saved his birthday cake and dropped the key. He set the cake down and turned his face to the wall.",
    "joke": "I could hook it with my nose. Small problem. I put in the order for a nose last year. Still waiting.",
    "signal": "The key is made of the same steel as my tool clips. The crane picked up those clips through my coat pocket. It completely ignored my brass badge.",
    "listen": [
      "What did the crane lift before?",
      "Steel clips",
      "A brass badge",
      "A plastic spoon"
    ],
    "log": "A magnet pulls strongly on iron and on many kinds of steel. Some shiny metals, including brass, do not stick to an ordinary magnet. A thin layer of paper does little to block the pull. Distance matters. In my test the magnet lifted a clip from one finger away. From a whole hand away the clip stayed put.",
    "goal": "Which cargo tool can reach the wrapped key without touching it?",
    "spots": [
      "Magnetic crane",
      "Plastic scoop",
      "Sticky glove"
    ],
    "hint": "The doctor already tested the same material through a pocket.",
    "find": "The crane woke up. Its magnet hung over the brass token, far above the grate. The key lay in the middle slot.",
    "claim": "Maybe the crane goes for shiny things. Can we go back for the spoon? It’s my best soup spoon.",
    "evidence": [
      "Which test best predicts what the key will do?",
      "A magnet lifted clips made of the same steel.",
      "The spoon shone under a lamp.",
      "The token was round."
    ],
    "finish": "The cabinet opened in a puff of mist. The reserve tank was empty. A single drop rolled down the inside of the glass.",
    "recap": [
      "A wrapped steel key lay below the grate.",
      "The crane pulled it up.",
      "The key opened a damp cabinet.",
      "The crane lifted the brass token."
    ],
    "mission": "Lift Gran’s wrapped key through the grate.",
    "talk": "Why could the crane lift a wrapped key but leave a shiny spoon behind?"
  },
  {
    "title": "The Last Drop",
    "topic": "Changes of state",
    "place": "Water works",
    "toy": "Bubble tank",
    "intro": "Gran’s seedlings needed water. The spare tank in our water collector was empty. The little room around it was sealed tight. Where could the water have gone?",
    "joke": "The thief left a mustache! I’ll question it. You take the beard.",
    "signal": "I left a tray of water in the sealed collector. The heater ran all night. On the camera this morning the tray looked dry, but the cold pipe was covered in drops.",
    "listen": [
      "Where did the doctor see drops?",
      "On a cold pipe",
      "Under the heater",
      "Inside the dry tray"
    ],
    "log": "Liquid water can slowly become an invisible gas called water vapor. That change is evaporation. Warming water can speed it up. When damp air cools enough, vapor becomes liquid drops again. That is condensation. Our water collector catches those drops before they drip away. It needs a cool surface above a clean tank.",
    "goal": "Where could we collect the missing water?",
    "spots": [
      "Cooling plate",
      "Warm tray",
      "Ceiling lamp"
    ],
    "hint": "The cold pipe and foggy window have something in common.",
    "find": "The cooling plate was off. Its drain pointed into BOLT’s boot. A mushroom was growing in there. We agreed never to speak of it again.",
    "claim": "The water disappeared forever when the tray dried out.",
    "evidence": [
      "What suggests the water stayed in the room?",
      "Drops formed on cold surfaces in the sealed room.",
      "The tray felt warm.",
      "Pickle drew a mustache."
    ],
    "finish": "“Nobody sends a thing till that light comes on,” he said. We followed the lamp wire down the hall. Tiny green footprints ran beside it.",
    "recap": [
      "Heat helped water leave the tray as vapor.",
      "A cold surface formed drops.",
      "We caught the drops in a tank.",
      "The water escaped through a hole."
    ],
    "mission": "Get the missing water back into the tank.",
    "talk": "Where was the water hiding when the tray looked empty?"
  },
  {
    "title": "Lights Out!",
    "topic": "Electric circuits",
    "place": "Power bay",
    "toy": "Neon sign",
    "intro": "Our water tank was ready to send to Gran’s ship. The green light on the cargo tube was dark. Until it lit up, we couldn’t tell if the other end was ready.",
    "joke": "I speak fluent snore. He says, “Five more minutes.” That was also his answer five minutes ago.",
    "signal": "I’m ready on my end. The battery is full, and the lamp lit up when we tested it yesterday. Check the path from the battery to the lamp and all the way back.",
    "listen": [
      "What did yesterday’s test show?",
      "The lamp works.",
      "The tank is full.",
      "The battery is empty."
    ],
    "log": "A circuit is a path for electric current. This ready light has its own small battery. There’s one loop, out through the lamp and back to the battery. An open switch makes a gap. A closed switch joins the metal ends. If there’s a gap anywhere, current stops all the way around the loop.",
    "goal": "The lamp and battery work. Where should we look for gaps?",
    "spots": [
      "Switch board",
      "Spare lamp",
      "Battery meter"
    ],
    "hint": "Which part can break a path even with a fresh battery?",
    "find": "There were two switches on one loop. The red one lay on the way to the lamp. The blue one lay on the way back. Both were open.",
    "claim": "I bet the red switch did it all by itself. Once you’ve reached the lamp, why bother going back?",
    "evidence": [
      "What tells us both gaps matter?",
      "One break anywhere stops current in this loop.",
      "The battery has a full charge.",
      "Pickle snores on switches."
    ],
    "finish": "Gran’s note went on. THE PART NUMBER IS BEHIND THE OLD FISH TANK. MOVE THE FISH BEFORE YOU SLIDE IT OUT. Big Fin, our biggest fish, was already blocking the exit.",
    "recap": [
      "The signal lamp went dark.",
      "We closed the gaps in its loop.",
      "Gran sent a photo of the cracked mirror.",
      "We replaced a broken lamp."
    ],
    "mission": "Fix the ready light so Gran can receive the water.",
    "talk": "Why did the lamp need the switch on the way back too?"
  },
  {
    "title": "Shrimp Trouble",
    "topic": "Food chains",
    "place": "Aqua deck",
    "toy": "Shrimp plush",
    "intro": "Gran needed the part number for a new door mirror. It was on the wall behind our old fish tank. To slide the tank out, we had to move every fish to the tank next door. Big Fin refused to budge.",
    "joke": "Big Fin has never missed lunch. Once he turned up for lunch while he was still eating breakfast.",
    "signal": "The trouble started three days after someone removed the green fuzz. That’s when the shrimp ran out of food. Remember what Big Fin follows at lunchtime.",
    "listen": [
      "What changed before the shortage?",
      "Someone removed the green fuzz.",
      "The fish stopped eating shrimp.",
      "The tank ran dry."
    ],
    "log": "A food chain shows how energy moves from one living thing to another. In our model tank, tiny green algae use light to make sugars. Shrimp graze on the algae. The fish in this tank eat shrimp. If the algae vanish, the shrimp lose their food first. Later, fewer shrimp means less food for the fish. Healthy tanks need time for each group to recover.",
    "goal": "What should we restore first to rebuild this food chain?",
    "spots": [
      "Algae nursery",
      "Fish hatchery",
      "Water tap"
    ],
    "hint": "Work backward from the fish. What feeds their food?",
    "find": "A patch of algae had survived under a label in the algae nursery. We could use it to start the next tank. BOLT set down his sponge very carefully.",
    "claim": "We only need extra fish. They look the hungriest.",
    "evidence": [
      "Why would adding fish make things worse?",
      "Even more fish would need the few remaining shrimp.",
      "Algae are green.",
      "The water level is fine."
    ],
    "finish": "The depot called back. The crate was ready, but the cargo lander wouldn’t lift it. The scale said almost everything inside was missing.",
    "recap": [
      "The green algae were scrubbed away.",
      "The shrimp lost their food.",
      "We rebuilt the chain from algae up.",
      "Extra fish fed the shrimp."
    ],
    "mission": "Move the fish safely to reach the mirror number.",
    "talk": "Why did moving a little green fuzz help you move a giant fish?"
  },
  {
    "title": "One Giant Hop",
    "topic": "Gravity and mass",
    "place": "Lander controls",
    "toy": "Moon rock",
    "intro": "The crew couldn’t get through the door without mirror 413. Its crate was waiting on the Moon below our station. I could fly the cargo lander from my desk, but the lander refused to lift the box.",
    "joke": "I volunteer to check the packing list. Last time you read one upside down, we ordered ninety chairs instead of six.",
    "signal": "The crate’s seal is intact. This same crate weighed six times as much on Earth. Put its mass on the cargo list. Use its weight to set the lifting hook.",
    "listen": [
      "Which measurement goes on the cargo list?",
      "Mass",
      "Weight",
      "Height"
    ],
    "log": "Mass measures how much matter an object contains. Moving a sealed crate from Earth to the Moon does not remove any of its matter. Weight is the force of gravity pulling on that mass. At the Moon’s surface, gravity is about one sixth as strong as at Earth’s surface. Our hook shows six bars of force on Earth for this crate. Each bar stands for the same force wherever we go.",
    "goal": "Where can we check how hard gravity pulls on the crate?",
    "spots": [
      "Hook gauge",
      "Cargo list",
      "Seal camera"
    ],
    "hint": "The pilot uses two instruments. Look for the one that measures force.",
    "find": "The hook needed the number of bars to expect on the Moon. The cargo list asked for the mass in kilograms. We had been trying to put the same answer in both boxes.",
    "claim": "If it weighs that much less, maybe five kilograms of mirror are missing.",
    "evidence": [
      "Why is that a shaky conclusion?",
      "The seal held and weaker gravity explains the weight.",
      "The label says mirror 413.",
      "The lander has a hook."
    ],
    "finish": "The cart’s motor hummed. One green stripe inside the crate blinked. “Stop!” I yelled. BOLT hit the brake.",
    "recap": [
      "A sealed crate weighed less on the Moon.",
      "We kept the same mass on the list.",
      "A moving stripe appeared in the cargo.",
      "Five kilograms vanished in transit."
    ],
    "mission": "Bring mirror 413 back from the Moon.",
    "talk": "If the crate came back to Earth unopened, what would change on the gauge? Why?"
  },
  {
    "title": "Hide and Squeak",
    "topic": "Camouflage",
    "place": "Supply dock",
    "toy": "Pickle pillow",
    "intro": "Just as BOLT started the cart carrying Gran’s new mirror, something in the striped packing blinked. He hit the brake. Both newt beds were empty. We had to find Pickle and Pepper before the wheels rolled again.",
    "joke": "I counted seven. Then I remembered I’d counted one sneeze and three blinks. Please take the pencil away from me.",
    "signal": "Listen for their tiny footsteps. Pickle and Pepper both squeak when they walk. Against those stripes I lose sight of their feet even when I can hear them.",
    "listen": [
      "How can we track a newt we can’t see?",
      "Listen for its footsteps.",
      "Wait for a flash of light.",
      "Watch the wheels."
    ],
    "log": "Camouflage can make an animal hard to spot. Colors that match its surroundings help. Stripes can also break up the outline of its body. A pattern that works well against striped leaves may be easy to see on a plain rock. Camouflage does not make an animal invisible. A moving tail, a sound or a shadow can still give it away.",
    "goal": "Where is the striped newt hardest to see?",
    "spots": [
      "Striped boxes",
      "Plain wall",
      "White mat"
    ],
    "hint": "Compare its pattern to each background.",
    "find": "On the striped mat I could see a row of little feet, then nothing. We could switch mats under the scanner and freeze a picture. We needed a picture that showed every tail.",
    "claim": "Those newts turn invisible. Let’s give up and eat crackers.",
    "evidence": [
      "What proves they are still visible?",
      "Their outline shows against a plain surface.",
      "They squeak when they walk.",
      "The crate has a lid."
    ],
    "finish": "Gran called Earth for the plan. A bright curl of light rose from the Sun on our monitor. Her call dissolved into a long, loud hiss.",
    "recap": [
      "A stripe blinked on a box.",
      "A plain mat made the newts easier to see.",
      "Both pets were safe before the cart rolled again.",
      "The newts vanished into thin air."
    ],
    "mission": "Find Pickle and Pepper before the mirror cart moves.",
    "talk": "Why did BOLT want a single picture with both newts in it?"
  },
  {
    "title": "Solar Soup",
    "topic": "Space weather",
    "place": "Radio deck",
    "toy": "Sun sticker",
    "intro": "We needed Earth’s plan to aim our new mirror and open the door for Gran. A solar flare had cut off the call. Every time we tried again, the radio sounded like a blender full of soup.",
    "joke": "I finally got a nose. I’d like to report a problem. It sounds better than your radio.",
    "signal": "The cargo tube can carry calls now that its ready light works. Plug in the local cable to talk to me. Save the request for Earth. Send it when the radio alert clears.",
    "listen": [
      "What link still works?",
      "The local cable",
      "Earth radio",
      "Neither link"
    ],
    "log": "A solar flare is a burst of energy from the Sun. It can change a layer of air high above Earth. Some long-distance radio signals bounce off that layer. During a strong flare, the layer can soak up those signals instead. A cable between two ships carries a message along a different path.",
    "goal": "How can we reach the crew while Earth radio is down?",
    "spots": [
      "Dock cable",
      "Earth antenna",
      "Lamp switch"
    ],
    "hint": "Only one path avoids the disturbed layer and connects to the crew.",
    "find": "I plugged in the cable and said, “Gran?” Her face filled the screen. “There you are,” she said. It was the first time since the crash she’d heard my voice.",
    "claim": "What if the whole station lost power for a while? That would explain the silence.",
    "evidence": [
      "Which detail rules out a total power loss?",
      "The local cable and lights still worked.",
      "A flare preceded the silence.",
      "The radio sounded strange."
    ],
    "finish": "A kid with my freckles waved at me from the screen. “Hi, BOLT,” the kid said. “When you’re ready to try this on your own, start here.”",
    "recap": [
      "A flare disrupted the Earth link.",
      "A cable carried a local message.",
      "We sent the saved call after the alert.",
      "All the lights went out."
    ],
    "mission": "Get the mirror plan to Gran despite the radio outage.",
    "talk": "How could Gran hear you even while the call to Earth was broken?"
  },
  {
    "title": "The Other Me",
    "topic": "Testing a plan",
    "place": "Crew door",
    "toy": "Crew badge",
    "intro": "The kid on the screen was me, months ago and missing a front tooth. BOLT had filmed me opening our practice door. Earth said the real crew door worked the same way. Gran was waiting behind the real one.",
    "joke": "I watch them when I get stuck. Especially the one where you spend nine minutes looking for the switch you’re sitting on.",
    "signal": "Try it on the model first. Close the loop to light the lamp. Aim the beam at the upper sensor. Then tap the rail three times to tell us it’s safe to come through.",
    "listen": [
      "What comes right after lighting the lamp?",
      "Aim the beam.",
      "Send the taps.",
      "Open the loop."
    ],
    "log": "Test a plan one step at a time. Check what changed before you move on. If a lamp stays dark, check its circuit. If the light misses its target, try turning the mirror. Once the sensor turns green, use the metal rail to send three knocks. To test a guess, change just one thing and try again.",
    "goal": "Where would you start if there is no beam at all?",
    "spots": [
      "Lamp circuit",
      "Mirror stand",
      "Tapping rail"
    ],
    "hint": "You need light before you can aim it.",
    "find": "The model had three controls and a dark lamp. The mirror was in place. No beam. BOLT turned the mirror back and forth twice. Still no beam.",
    "claim": "Wait. I’m wearing the lucky sock from the day we found Pickle. What if the door only opens when I wear it?",
    "evidence": [
      "How could we test BOLT’s sock theory?",
      "Repeat the same steps without the sock.",
      "Change the mirror, lamp and sock together.",
      "Ask Gran if the sock looks lucky."
    ],
    "finish": "At his birthday table, BOLT picked the first bean. Then he knocked three times. Gran and I knocked back. Pickle added a fourth with his nose.",
    "recap": [
      "A training film explained the door.",
      "BOLT powered the lamp and aimed its beam.",
      "Three taps brought the crew home.",
      "BOLT’s sock powered the gate."
    ],
    "mission": "Use the training film to open the crew door and bring Gran home.",
    "talk": "Why did the cadet sit on his hands? How did that help BOLT bring Gran home?"
  }
];

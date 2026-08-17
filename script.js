const REGULAR_XP = [75, 150, 300, 750, 1500, 3000, 4500, 6000, 7500, 9000];
const PASSIVE_XP = [1500, 3000, 6000, 9000, 18000, 30000, 60000, 90000, 120000, 150000];
const BOOK_VOLUMES = ["I", "II", "III", "IV", "V"];
const BOOK_MULTIPLIERS = {
  full: [3, 5, 8, 12, 16],
  reduced: [1.5, 2.5, 4, 6, 8]
};
const STAGE_LABELS = ["Foundation", "Routine", "Efficiency", "Production", "Mastery"];

// These sentences deliberately describe only the action that awards XP. Loadout,
// safety, and material advice stays secondary so the grind itself is never vague.
const EXACT_ACTIONS = {
  "Fitness": "Open the Exercise menu and complete fitness exercises, or jog while you still have endurance. Rest until exercise fatigue clears, then repeat.",
  "Strength": "Open the Exercise menu and complete strength exercises. You can add XP by hauling above half carry capacity and fighting with melee weapons.",
  "Running": "Jog or sprint along a cleared road while you have usable endurance. Walk until your endurance recovers, then run the route again.",
  "Lightfooted": "Crouch and move near zombies that have not detected you. Stay at the edge of their awareness and keep moving to generate XP checks.",
  "Nimble": "Hold combat stance and walk so your character changes tiles. Standing still in combat stance gives no Nimble XP.",
  "Sneaking": "Crouch-walk near zombies that have not detected you. Break contact if they spot you, reset, and make another undetected pass.",
  "Axe": "Equip an Axe-category weapon and hit zombies with it. Lure a small group into open ground, kill them using only the axe, then repeat.",
  "Long Blunt": "Equip a crowbar, baseball bat, or other Long Blunt weapon. Lure 1–3 zombies into open ground, hit them until dead, and repeat without switching weapon categories.",
  "Short Blunt": "Equip a baton, pipe, hammer, or other Short Blunt weapon. Hit and kill small groups with that weapon category, then repeat.",
  "Long Blade": "Read the matching Long Blade book, equip a machete or other Long Blade, and kill zombies with it. Stop when its condition or sharpness becomes poor.",
  "Short Blade": "Equip a hunting knife or other Short Blade and hit isolated zombies with it. Keep one target in reach at a time and repeat.",
  "Spear": "Equip a spear and hit zombies with it until the spear is close to breaking. Swap to another spear and continue the same small-group loop.",
  "Maintenance": "Read the matching Maintenance book, then fight repeatedly with a durable melee weapon. Normal weapon-condition checks during melee use award the XP.",
  "Aiming": "Read the matching Aiming book, then shoot zombies. At low levels, use a shotgun and line up several zombies so one shell hits multiple targets.",
  "Reloading": "Read the matching Reloading book, then repeatedly load and unload loose rounds or magazines while standing somewhere safe.",
  "Carpentry": "Read the matching Carpentry book, then build wooden structures. Cheap wooden floor tiles are the repeatable material-efficient grind after useful barricades and storage are finished.",
  "Cooking": "Read the matching Cooking book, prepare several valid dishes, and cook them to completion. Split ingredients across multiple pots or pans and repeat.",
  "First Aid": "Read the matching First Aid book and perform treatment actions on real injuries: disinfect, bandage, stitch, splint, or remove lodged debris.",
  "Electrical": "Read the matching Electrical book, then dismantle digital watches, radios, televisions, earbuds, remotes, and other electronics with a screwdriver.",
  "Welding": "Read the matching Welding book, wear a welding mask, and use a propane torch to dismantle metal objects or build metal structures repeatedly.",
  "Blacksmithing": "Read the matching Blacksmithing book, heat metal at a forge, then repeatedly complete the cheapest available blacksmith recipes for your level.",
  "Mechanics": "Read the matching Mechanics book, then remove and reinstall eligible parts on practice vehicles. Rotate through many parts and vehicles before repeating them on a later day.",
  "Tailoring": "Read the matching Tailoring book, rip spare clothes for thread and strips, then repeatedly add and remove patches on a garment with many body slots.",
  "Carving": "Read the matching Carving book, stand at a work surface, and repeatedly craft the cheapest carving recipe using wood or bone you can replace easily.",
  "Knapping": "Read the matching Knapping book, collect a large stone or flint stockpile, then repeatedly craft the cheapest available knapped components.",
  "Glassmaking": "Read the matching Glassmaking book, prepare a full furnace batch, and repeatedly shape molten glass into the lowest-cost valid items for your level.",
  "Masonry": "Read the matching Masonry book, gather stone, bricks, and mortar, then repeatedly build low-cost masonry surfaces or structures.",
  "Pottery": "Read the matching Pottery book, shape a full batch of low-cost clay items at a bench or wheel, then fire a full kiln and repeat.",
  "Agriculture": "Read the matching Agriculture book, plant several fast-growing crop rows yourself, and personally harvest every mature plant. Replant immediately.",
  "Animal Care": "Read the matching Animal Care book, then personally complete every available care action each day: feed, water, collect eggs, milk, and shear.",
  "Butchering": "Read the matching Butchering book, hang a carcass, and complete every available processing step: skin, remove parts, and break down the meat.",
  "Fishing": "Read the matching Fishing book, then fish continuously at dawn or dusk. Take each catch, rebait the line, cast again, and check nearby nets.",
  "Trapping": "Read the matching Trapping book, bait several traps far from your active base, leave the area, then return on a daily route and collect successful catches.",
  "Foraging": "Read the matching Foraging book, enable Search Mode, walk slowly through a suitable biome, and pick up every discovered item.",
  "Tracking": "Read the matching Tracking book, enable Search Mode in rural terrain, inspect every animal track or wildlife clue, and follow the trail to its next clue."
};

const RECOMMENDED_ITEMS = {
  "Fitness": ["Exercise menu: Squats; add short, unloaded jogs", "Squats + Sit-ups; jog a cleared block", "Burpees for combined Fitness/Strength work", "Daily Burpees with full recovery days", "Daily Burpees; ordinary running between sessions"],
  "Strength": ["Exercise menu: Push-ups; a half-full backpack", "Push-ups + useful loaded supply runs", "Burpees or Push-ups; heavy base hauling", "Daily Push-ups with full recovery days", "Daily Push-ups; carry supplies above 50% capacity"],
  "Running": ["Empty backpack, light clothes, one cleared road", "A longer cleared road loop; water in the car", "Safe interval route with no planned combat", "Normal loot routes after the roads are cleared", "Every safe journey; never run while exhausted"],
  "Lightfooted": ["One isolated zombie in an open field", "Two zombies beside a long fence or open road", "Quiet approaches to already-scouted buildings", "A long, open perimeter around a small group", "The same safe perimeter; more time, not more risk"],
  "Nimble": ["Any light weapon; combat-stance walk in a locked room", "Any light weapon; a longer secured hallway", "Your normal melee weapon during small real fights", "A straight aim-walking lane inside your base", "Combat stance during every safe building sweep"],
  "Sneaking": ["One isolated zombie and an open escape lane", "Two or three unaware zombies in open terrain", "Scouted loot approaches with no blind corners", "Rural fence lines around small groups", "A long safe route beside unaware zombies"],
  "Axe": ["Hand Axe for low fatigue; Fire Axe if plentiful", "Hand Axe + spare; Fire Axe for tougher pulls", "Fire Axe or crafted Axe; keep a Hand Axe backup", "Two repaired Fire Axes for a planned street clear", "Your most replaceable high-condition Axe"],
  "Long Blunt": ["Crowbar—the durable, common training choice", "Crowbar or Baseball Bat; bring one spare", "Crowbar, Spiked Baseball Bat, or reinforced bat", "Two Crowbars/Bats for a controlled street clear", "Crowbar or renewable crafted bat as your daily weapon"],
  "Short Blunt": ["Nightstick, Metal Bar, or Pipe", "Nightstick/Metal Bar plus a belt-slot spare", "Nightstick, reinforced Short Bat, or Metal Bar", "Two high-condition Short Blunt weapons", "Your most renewable Short Blunt weapon"],
  "Long Blade": ["Machete. Craftable fallback: Scrap Metal Chopper or Simple Shortsword", "Machete or Scrap Metal Chopper; sharpen it between fights", "Machete, Shortsword, or Sword from Blacksmithing", "Crafted Sword/Machete; keep two sharpened weapons ready", "Crafted Sword or Machete. Katana is fast but rare and non-renewable"],
  "Short Blade": ["Hunting Knife; keep a second knife on your belt", "Two Hunting Knives or crafted Stone Knives", "Hunting Knife or renewable forged knife", "Two sharpened forged/hunting knives", "Your most renewable high-condition Short Blade"],
  "Spear": ["Several basic Crafted Spears", "Crafted Spears with replaceable stone/metal heads", "A vehicle trunk filled with prepared spears", "High-condition forged-head spears plus spares", "Renewable forged-head spears; carry a full bundle"],
  "Maintenance": ["Crowbar for many condition checks; Volume I", "Crowbar or durable bat; matching book active", "Durable melee weapon; repair/sharpen valid weapons too", "A full set of repairable everyday weapons", "Your normal melee weapon plus every valid repair action"],
  "Aiming": ["JS-2000/shotgun + shells; line up multiple targets", "Shotgun until level 5; hit several zombies per shell", "Shotgun for crowds, rifle/pistol for calm single shots", "Accurate rifle or pistol while rested and unpanicked", "Your most accurate firearm with plentiful ammunition"],
  "Reloading": ["Revolver or tube-fed shotgun + loose rounds", "Several magazines and matching loose ammunition", "Tube-fed shotgun/revolver for repeated individual rounds", "A box of magazines at a safe loading table", "Every magazine and tube-fed gun in your stockpile"],
  "Carpentry": ["Saw logs and barricade windows to reach 1; then Wood Floors", "Wood Floor: 1 Plank + 1 Nail per tile", "Wood Floors; add useful Crates, Walls, and Collectors", "One large floor, fence, or wall project", "Wood Floors for the cheapest repeatable material cost"],
  "Cooking": ["Several pots of Soup/Stew using looted perishables", "Bulk Soup, Stew, Roasts, and evolved dishes", "Whole crop/fish harvest split across many containers", "A full kitchen batch with every pot and pan", "Bulk recipes only; never cook one item at a time"],
  "First Aid": ["Bandages + disinfectant; treat real scratches/lacerations", "Suture Needle, Splint, Tweezers, and clean bandages", "A stocked multiplayer clinic; solo treatment as needed", "Treat every group injury after clearing trips", "All real wounds with Volume V active—never self-harm for XP"],
  "Electrical": ["Digital Watches, Earbuds, Remotes, Walkie-talkies", "Radios, TVs, Speakers, Lamps, and office devices", "Vehicle loads of electronics plus valid electrical crafts", "Hotels/offices/electronics stores worth of devices", "Every dismantlable electronic you can transport"],
  "Welding": ["Mask + Propane Torch; metal lockers, sinks, tubs, fencing", "Car wrecks and dense metal fixtures; simple barricades", "Junkyard car wrecks with spare propane tanks", "A planned metal fence/floor/container project", "Cheapest repeatable metal build with Volume V active"],
  "Blacksmithing": ["Basic forged fittings, nails, and simple tool parts", "Tongs, punches, chisels, and other reusable shop tools", "Knife, axe, spear, and tool heads you will use", "Machete and Shortsword blades in full forge batches", "Sword/Machete blades or the highest repeatable stocked recipe"],
  "Mechanics": ["Radios, Batteries, Headlights, and Seats", "Tires, Brakes, Mufflers, and Suspension", "Every removable part on several donor cars", "Repairs plus full donor-car strip/install cycles", "A large practice fleet rotated once per in-game day"],
  "Tailoring": ["Needle + Thread; cotton patches on Long Johns", "Denim patches on Long Johns or Coveralls", "Leather patches on Long Johns/Coveralls", "Add/remove Leather patches across every body slot", "One full-coverage garment and a large Thread/Leather stock"],
  "Carving": ["Carving Knife + cheap Wooden Handles/utensils", "Wooden Handles and tool components you can consume", "Bone tools plus higher-value wooden components", "A container of identical wood/bone inputs", "Cheapest high-XP carving recipe with renewable wood"],
  "Knapping": ["Hammerstone + Stone Flakes/basic Stone Knives", "Stone Knife, Axe Head, and Spear Head batches", "Flint blades and tool heads you will consume", "A full foraged stockpile of stone/flint", "Highest-XP repeatable head/blade with available stone"],
  "Glassmaking": ["Furnace, Crucible, Pipe; cheapest small glassware", "Drinking glasses and simple vessels in full furnace batches", "Jars and vessels needed by other crafts", "Full furnace loads of identical glass items", "Champagne Glass or highest-XP repeatable glass recipe"],
  "Masonry": ["Break Large Stones and crush Limestone to reach level 1", "Stone Blocks/paths; Stone Wall once available", "Stone Walls and useful workshop foundations", "One large stone/brick wall or floor project", "Cheapest stocked masonry section with Volume V active"],
  "Pottery": ["Clay Bowls, Mugs, or Plates on a Pottery Wheel", "Small/Large Crucibles and Glass Blowing Pipes", "Jars, Crucibles, molds, and other consumed workshop items", "Full kiln loads of identical items", "Highest-XP repeatable pottery item with available clay"],
  "Agriculture": ["Several rows of your fastest available seed", "Staggered fast crops beside a water source", "Fast crops plus staple crops; harvest them yourself", "A large staggered field with compost and water ready", "Mature rows held until Volume V is active"],
  "Animal Care": ["Chickens: feed, water, pet/check, collect every egg", "More chickens plus cows/sheep for milk and wool actions", "A healthy mixed pen with every daily product action", "Several secure pens on one daily care route", "Large healthy herd; personally perform every daily action"],
  "Butchering": ["Rabbits, birds, or chickens; complete every carcass step", "Several small carcasses processed at one clean station", "Larger animals with hooks, knives, and cold storage ready", "A planned slaughter/hunting day with many carcasses", "Full breakdown of every large carcass with Volume V active"],
  "Fishing": ["Fishing Rod + Worms at dawn/dusk; check Fishing Nets", "Rod, spare line/hooks, and plentiful live bait", "Best bait and safe water during peak hours", "Two peak-hour sessions per day with several rods", "Large catches only with Volume V active"],
  "Trapping": ["Stick Traps + Worms for birds, placed far from base", "Several Stick/Box Traps on one dawn check route", "Cage/Box Traps + correct rabbit/squirrel bait", "A large mixed trap line in the correct habitat", "Many high-success traps checked once daily"],
  "Foraging": ["Search Mode along roads/forest edges; collect every find", "Search Mode in the biome matching the materials you need", "A long forest/field loop with an empty bag", "A broad route combined with trap checks", "Search Mode during every safe outdoor journey"],
  "Tracking": ["Search Mode around farms/forest edges; inspect every track", "One rural loop with frequent animal signs", "High-wildlife fields and woods; follow complete clue chains", "A broad route combined with Foraging", "Every clue on the route; do not skip small tracks"]
};

function makeLadder(steps) {
  return Array.from({ length: 10 }, (_, index) => {
    const targetLevel = index + 1;
    return [...steps].reverse().find(step => targetLevel >= step.from);
  });
}

const LEVEL_METHODS = {
  "Maintenance": makeLadder([
    { from: 1, use: "Damaged Hunting Knives/Machetes + Whetstone; Crowbar for combat", action: "Sharpen every blade that offers a Maintenance XP recipe, then fight with a Crowbar. Each successful hit that does not lower weapon condition can award Maintenance XP; read the matching book first." }
  ]),
  "Long Blade": makeLadder([
    { from: 1, use: "Machete; craftable fallback: Scrap Metal Chopper or Simple Shortsword", action: "Use a Machete for every hit. If none has spawned, raise Welding/Blacksmithing and make a Scrap Metal Chopper or Simple Shortsword. Sharpen between fights; do not waste a rare Katana as the default trainer." },
    { from: 5, use: "Machete, Scrap Metal Sword, Shortsword, or forged Sword", action: "Use a repairable Machete or forged Sword on small zombie pulls, sharpen it between fights, and keep the matching reduced-rate Long Blade book active." }
  ]),
  "Blacksmithing": makeLadder([
    { from: 1, use: "Smelt metal items; Forge/Extract Iron Blooms", action: "Smelt scrap into Iron Chunks and run the Forge Iron Bloom/Extract Iron loop until Blacksmithing reaches level 2." },
    { from: 3, use: "Cut Iron Bars; forge Small Knives from quarter-bars", action: "Cut Iron Bars into smaller stock, forge Small Knives, then smelt the products back down so the same iron can be reused." },
    { from: 5, use: "Hand Scythe Blades; smelt each batch back into stock", action: "Forge Hand Scythe Blades in batches, smelt them back down, and repeat. This is the high-output loop once the recipe is available." },
    { from: 10, use: "Hand Scythe Blade loop; or Swords/Machetes you actually need", action: "Keep recycling Hand Scythe Blade batches for raw speed, or spend the final stock on renewable Swords and Machetes after reading Volume V." }
  ]),
  "Carpentry": makeLadder([
    { from: 1, use: "Saw Logs; build Log Walls/Gates and barricade windows", action: "Saw every Log into Planks and build level-0 Log structures or window barricades. Furniture dismantling gives no Carpentry XP on default 42.20 settings." },
    { from: 2, use: "Wood Floor — 1 Plank + 1 Nail", action: "Build Wood Floor tiles repeatedly. Each costs only one Plank and one Nail; dismantle only to recover materials, not for XP." },
    { from: 3, use: "Wooden Pole — 1 Plank + 1 Nail, about 20 base XP", action: "Build Wooden Poles repeatedly for better XP per Plank/Nail than floors. Keep using floors if the pole recipe is not learned." },
    { from: 6, use: "Large Table; dismantle only to reclaim materials", action: "Build Large Tables in batches for high Carpentry XP, dismantle them to salvage some materials, then rebuild. The dismantling step itself awards no XP." }
  ]),
  "Carving": makeLadder([
    { from: 1, use: "Saplings or Tree Branches + a sharp knife", action: "Carve Saplings/Tree Branches into Long Sticks, Stakes, or Wooden Spears until Carving reaches level 1." },
    { from: 2, use: "Tree Branch/Plank → Small Handles → Wooden Spoons", action: "Carve each Branch or Plank into Small Handles, then turn every Handle into a Wooden Spoon until level 2." },
    { from: 3, use: "Fastest: Small Handle → Wooden Dice; wood-efficient: Spoon → Fork", action: "For best XP per minute, turn Small Handles into Wooden Dice. For best XP per piece of wood, run Small Handle → Wooden Spoon → Wooden Fork instead." }
  ]),
  "Cooking": makeLadder([
    { from: 1, use: "Bacon → Bacon Strips → Bacon Bits; then cook every bit", action: "Cut whole Bacon into Strips, cut the Strips into Bits, and cook every Bit separately. If no bacon is available, cook meat separately, then add it to a Stir-fry/Roast and cook the final dish for a second XP payout." },
    { from: 8, use: "Bacon Bits loop; add otherwise unusable rotten food to recipes", action: "Keep using the Bacon Bits loop for speed. From Cooking 7 onward, bulk-process rotten ingredients in Soups, Stews, and Stir-fries instead of discarding them." }
  ]),
  "Electrical": makeLadder([
    { from: 1, use: "Digital Watches from zombies; motel Lamps; TVs and Radios", action: "Dismantle every Digital Watch with a Screwdriver, then clear motels of Lamps and buildings of TVs/Radios. Larger appliances give more XP per action, but watches are the easiest renewable supply." },
    { from: 4, use: "Large appliances, world electronics, and Generator repairs", action: "Dismantle Washing Machines, Ovens, Payphones, and Security Terminals; use Electronics Scrap to repair Generators whenever they need condition." }
  ]),
  "Glassmaking": makeLadder([
    { from: 1, use: "Glass Panes in a full Small Ceramic Crucible batch", action: "Melt a full crucible and make Glass Panes until Glassmaking reaches level 2." },
    { from: 3, use: "Drinking Glass — requires the Carlow Crystal Guide", action: "Use each full crucible to make four Drinking Glasses and repeat." },
    { from: 4, use: "Glass Bottle — requires Bottle Making at Home", action: "Blow Glass Bottles in full furnace batches until level 5." },
    { from: 6, use: "Glass Jar", action: "Make Glass Jars in full crucible batches; keep the jars for food preservation." },
    { from: 8, use: "Wine Glass or Lantern Glass — Murano Glass Manual", action: "Batch Wine Glasses or Lantern Glass with Volume IV active." },
    { from: 10, use: "Champagne Glass", action: "Read Volume V and repeat Champagne Glass batches for the final level." }
  ]),
  "Knapping": makeLadder([
    { from: 1, use: "Flint Nodule → Sharp Flint Flakes", action: "Collect 30–40 Flint Nodules, then knap each into Sharp Flint Flakes until level 1." },
    { from: 2, use: "Sharp Flint Flakes → Stone Blades/Awls", action: "Turn the flakes from level 1 into Stone Blades and Stone Awls until level 2." },
    { from: 3, use: "Stone Scythes + Tree Branches/Medium Handles", action: "Craft Stone Scythes repeatedly until level 3." },
    { from: 4, use: "Flint Saws", action: "Craft Flint Saws from the saved flint stock until level 4." },
    { from: 5, use: "Large Smooth Flat Stones → Large Stone Axe Heads", action: "Knap Large Stone Axe Heads; Large Smooth Flat Stones are easier to sustain than a large flint supply." },
    { from: 6, use: "Large Smooth Flat Stones → Stone Maul Heads", action: "Knap Stone Maul Heads and Large Stone Axe Heads in batches; continue this large-stone loop through level 10." }
  ]),
  "Masonry": makeLadder([
    { from: 1, use: "Large Stone + Club Hammer/Sledge/Pickaxe", action: "Break Large Stones into Stones and crush Limestone until Masonry reaches level 1." },
    { from: 2, use: "Stone → Stone Block + Mason's Chisel/Hammer", action: "Turn individual Stones into Stone Blocks for about 20 base XP each." },
    { from: 3, use: "Stone Wheel or Stone Wall/Doorframe", action: "Craft Stone Wheels when Large Stones are plentiful; otherwise build Stone Walls/Doorframes from the Blocks made at level 1." },
    { from: 6, use: "Stone/Brick Walls in one large project", action: "Stage Blocks, Cement, and a Trowel, then build one continuous wall or floor project through the remaining levels." }
  ]),
  "Mechanics": [
    { use: "Radio, Battery, Headlights, and Taillights", action: "On several vehicles, uninstall and reinstall the Radio, Battery, Headlights, and Taillights. Each install and uninstall on the same part/car only pays once every 24 in-game hours." },
    { use: "Tires + all level-0 parts", action: "Use a Jack and Lug Wrench to remove and reinstall all four Tires on several cars, then also cycle each Radio, Battery, and Light." },
    { use: "Seats + Tires + all level-0 parts", action: "Remove and reinstall every Seat, then every Tire, Light, Radio, and Battery across several cars." },
    { use: "Brakes, Suspension, Hood, Trunk Lid, and Door Windows", action: "On standard cars, remove and reinstall all Brakes, Suspension, Hood, Trunk Lid, and side Windows. These higher-value parts replace the early light/radio grind." },
    { use: "Doors + standard-car Engine work; repeat level-3 parts", action: "Remove and reinstall all Doors, then cycle Brakes, Suspension, Hood, Trunk Lid, and Windows. Salvage/repair a standard engine only when you can spare it." },
    { use: "Muffler, Gas Tank, Front/Rear Windshield; heavy-car Engine work", action: "Remove and reinstall Mufflers, Gas Tanks, and both Windshields across many cars; add engine work on heavy-duty vehicles when available." },
    { use: "Heavy-duty Brakes/Suspension; sport-car Engine work", action: "Cycle Brakes and Suspension on heavy-duty vehicles and perform eligible Engine work on sport cars, then repeat the level-5 body parts." },
    { use: "Sport Brakes/Suspension plus every high-value part", action: "Cycle Sport Brakes and Suspension, then work downward through Windshields, Gas Tanks, Mufflers, Doors, Hoods, and Windows on the whole practice fleet." },
    { use: "Every high-value part on a large mixed-class fleet", action: "Run one complete uninstall/reinstall pass on every eligible part, move to the next vehicle, and return only after the 24-hour XP cooldown." },
    { use: "Every high-value part + Engine repair/salvage", action: "Read Mechanics V, rotate a large fleet once per day, and include every valid Engine repair or salvage action until level 10." }
  ],
  "Pottery": makeLadder([
    { from: 1, use: "Clay Bowls, Mugs, or Plates on a Pottery Wheel", action: "Sculpt low-cost Bowls, Mugs, or Plates, then fire full kiln loads until level 1." },
    { from: 2, use: "Small/Large Ceramic Crucibles", action: "Sculpt Ceramic Crucibles repeatedly; they give strong XP and are consumed by Blacksmithing and Glassmaking." },
    { from: 3, use: "Glass Blowing Pipes", action: "Sculpt Glass Blowing Pipes for about 35 base XP each, fire a full kiln, and repeat." },
    { from: 6, use: "Glass Blowing Pipes; make Ceramic Jars only when needed", action: "Continue Glass Blowing Pipes for speed. At level 5, add Ceramic Jars when you need preservation storage." },
    { from: 8, use: "Glass Blowing Pipes or Ceramic Blacksmith Anvil Molds", action: "Keep the Pipe loop for raw speed; make Anvil Molds when feeding a real forge project." }
  ]),
  "Tailoring": makeLadder([
    { from: 1, use: "Rag Briefs or Rag Bandeau using Twine", action: "Craft Rag Briefs/Bandeaus with Twine until level 1. Shortening ordinary clothes gives no Tailoring XP in 42.20." },
    { from: 2, use: "Beanie/Scarf/Doily with Yarn; fallback: Rag Neck Guards", action: "Knit Beanies, Scarves, or Doilies for about 9 base XP; if Yarn is scarce, mass-craft Rag Neck Guards." },
    { from: 3, use: "Wool Hats, Legwarmers, or Socks", action: "Knit Wool Hats, Legwarmers, or Socks in batches until level 3." },
    { from: 4, use: "Open-Face Balaclava or Sweater Vest", action: "Craft Open-Face Balaclavas or Sweater Vests for about 20 base XP each." },
    { from: 5, use: "Full Balaclava", action: "Craft Full Balaclavas for about 30 base XP each." },
    { from: 6, use: "Simple Framepack/Tarp Framepack", action: "Craft Simple Framepacks for about 55 base XP each; use patch add/remove loops only when materials run short." },
    { from: 7, use: "Framepack", action: "Craft Framepacks for about 75 base XP each." },
    { from: 8, use: "Large Framepack", action: "Craft Large Framepacks for about 90 base XP each; continue this recipe through level 10 while materials last." }
  ]),
  "Welding": makeLadder([
    { from: 1, use: "Car Wrecks + Welding Mask + Propane Torch", action: "Dismantle Car Wrecks until level 2. In default 42.20, ordinary metal-object dismantling does not award Welding XP." },
    { from: 3, use: "Cut Bar (Small)", action: "Use one torch unit to cut Bars into Small Bars, then reforge/reuse the metal. This is the best early fuel-efficient loop." },
    { from: 4, use: "Cut Bar loop; Scrap Metal Knife if bars are unavailable", action: "Keep cutting Bars for fuel efficiency; make Scrap Metal Knives only when that is the material chain you have." },
    { from: 6, use: "Make Metal Sheet → Cut into 4 Small Metal Sheets", action: "Make a Metal Sheet, cut it into four Small Metal Sheets, and repeat. This paired conversion is the level 5–10 power-level loop." }
  ]),
  "Agriculture": makeLadder([
    { from: 1, use: "Radishes — about 30 days, the fastest common crop", action: "Plant spaced Radish rows yourself, keep every tile healthy, harvest each tile yourself, and replant immediately. Only harvesting your own crop awards Agriculture XP." }
  ]),
  "Animal Care": makeLadder([
    { from: 1, use: "The largest Chicken flock you can keep healthy", action: "Once per day per animal, Pet every chicken; directly Feed/Give Water and collect every Egg. More animals create more daily XP actions." },
    { from: 4, use: "Large Chicken flock + milkable Cows + shearable Sheep", action: "Keep the daily pet/feed/water/egg route, then milk every Cow and shear every Sheep whenever available." }
  ]),
  "Butchering": makeLadder([
    { from: 1, use: "Fish fillets and Rabbits/Birds + Sharp Knife", action: "Slice every Fish Fillet, fully butcher every small carcass, and always collect the Bones—the bone step gives a large XP payout." },
    { from: 4, use: "Large carcasses on a Butcher Hook", action: "Build a Butcher Hook at Butchering 3/Carpentry 3, then perform every sub-action separately: drain blood, remove head, skin, collect bones, harvest meat, and process the head." }
  ]),
  "First Aid": makeLadder([
    { from: 1, use: "Fast but dangerous: Broken Glass + Tweezers; safe co-op: treat another player", action: "Fastest game grind: step barefoot on Broken Glass, use Tweezers to remove embedded shards, and treat the wounds repeatedly. This can kill the character if mismanaged. Treating another player is safer and awards double XP." }
  ]),
  "Fishing": makeLadder([
    { from: 1, use: "Fishing Rod + live bait on visible ripples at dawn/dusk", action: "Cast a Rod with Worms, Cockroaches, or small bait fish onto water ripples during dawn/dusk, land the fish, rebait, and cast again. Spear fishing is disabled in Build 42; nets add only small passive XP." }
  ]),
  "Foraging": makeLadder([
    { from: 1, use: "Search Mode in a high-density Deep Forest", action: "Walk slowly in Search Mode, then pick up or deliberately discard every revealed item—both actions give the interaction XP. Move to a fresh zone when finds become sparse." }
  ]),
  "Tracking": makeLadder([
    { from: 1, use: "Search Mode set to Tracking in Grassland/Farmland", action: "At Tracking 0, walk close to yellow animal tracks; you usually cannot inspect them yet, but proximity awards the XP needed for level 1." },
    { from: 2, use: "Yellow Footprints, Droppings, and Broken Sticks", action: "In Search Mode, right-click and inspect every yellow track, dropping, or broken-stick clue, then follow its direction to the next clue." }
  ]),
  "Trapping": makeLadder([
    { from: 1, use: "Stick Traps + Worms for Birds", action: "Place many Stick Traps at least 75 tiles from your active base, bait each with a Worm, leave the area, then return and collect every Bird." },
    { from: 2, use: "Snare Traps for Rabbits/Squirrels", action: "Add Snare Traps with correct bait to the remote line; continue Stick Traps when Worms are abundant." },
    { from: 3, use: "Box Traps — requires Carpentry 1", action: "Replace part of the line with Box Traps and use Cabbage/Carrots for Rabbits or Peanuts/Cereal for Squirrels." },
    { from: 4, use: "Cage Traps + Cabbage/Carrots for Rabbits", action: "Use Cage Traps for larger Rabbit catches, checking the line after the 6 PM–6 AM active window." },
    { from: 5, use: "Trap Crates/Cage Traps for Rabbits", action: "Run a large remote Rabbit line with Trap Crates or Cage Traps; collect once daily and rebait immediately through level 10." }
  ])
};

const categoryMeta = {
  Passive: { color: "#657050", order: 1 },
  Agility: { color: "#647d71", order: 2 },
  Combat: { color: "#a14f34", order: 3 },
  Firearm: { color: "#8f5d45", order: 4 },
  Crafting: { color: "#786747", order: 5 },
  Farming: { color: "#698044", order: 6 },
  Survival: { color: "#536f6c", order: 7 }
};

const skills = [
  {
    name: "Fitness", category: "Passive", glyph: "FT", book: "none", pace: "Very slow",
    description: "More endurance, faster recovery, and less fatigue under pressure.",
    xpPath: "Exercise, sustained running, and successful melee while you still have endurance.",
    kit: "Food, water, safe room, rest days",
    loops: [
      ["Build regularity", "Use short fitness exercises, then keep moving normally while the soreness clears."],
      ["Add safe intervals", "Alternate road jogging with recovery walks; stop with endurance still in reserve."],
      ["Train on schedule", "Use one focused exercise block per day and let ordinary looting add passive rolls."],
      ["Protect consistency", "Keep the routine through winter and downtime; missed weeks cost more than short sessions."],
      ["Commit for months", "The final passive bands are enormous—daily exercise plus active field time is the route."]
    ]
  },
  {
    name: "Strength", category: "Passive", glyph: "ST", book: "none", pace: "Very slow",
    description: "Higher carry weight, stronger shoves, and harder melee hits.",
    xpPath: "Strength exercise, useful hauling above half capacity, and successful melee actions.",
    kit: "Loaded bag, food, water, safe room",
    loops: [
      ["Start with push-ups", "Use short strength sessions and haul supplies around your secured base."],
      ["Make hauling train", "Carry meaningful loads on safe supply runs instead of pacing with junk."],
      ["Pair work and combat", "Lift on quiet days; let controlled melee and base logistics fill the gaps."],
      ["Run a daily block", "Keep a repeatable exercise slot and recover fully before dangerous trips."],
      ["Play the long game", "Use every base move and loot haul as training; the last levels take months."]
    ]
  },
  {
    name: "Running", category: "Agility", glyph: "RN", book: "none", pace: "Slow",
    description: "Faster, more efficient running when getting out is the only plan left.",
    xpPath: "Jogging and sprinting while you have enough usable endurance.",
    kit: "Light load, clear road, water",
    loops: [
      ["Jog a safe block", "Clear a short road and run it lightly; walk back to recover."],
      ["Extend the circuit", "Use longer out-and-back routes with no heavy load or combat planned."],
      ["Add clean intervals", "Alternate sprint bursts and recovery jogs only inside secured ground."],
      ["Fold it into travel", "Run low-risk legs of routine journeys instead of scheduling a separate grind."],
      ["Keep endurance green", "Long controlled mileage beats exhausted sprinting that stops XP and invites disaster."]
    ]
  },
  {
    name: "Lightfooted", category: "Agility", glyph: "LF", book: "none", pace: "Slow",
    description: "Quieter movement and fewer bad surprises while threading past the dead.",
    xpPath: "Moving stealthily near zombies while footstep and detection checks are active.",
    kit: "Quiet shoes, escape lane, small group",
    loops: [
      ["Circle one roamer", "Crouch-walk at the edge of awareness with a fence or open escape behind you."],
      ["Work small groups", "Make quiet parallel passes near two or three zombies without pulling them."],
      ["Train on loot approaches", "Use every safe building approach as deliberate stealth movement."],
      ["Lengthen the exposure", "Follow quiet perimeter routes around groups; never enter a blind pocket."],
      ["Stay unseen, stay moving", "High levels need sustained proximity—use open terrain and reset at first aggro."]
    ]
  },
  {
    name: "Nimble", category: "Agility", glyph: "NM", book: "none", pace: "Very slow",
    description: "Faster movement in combat stance—the skill that keeps spacing alive.",
    xpPath: "Changing tiles while aiming or holding combat stance; standing still earns nothing.",
    kit: "Secured yard, light weapon",
    loops: [
      ["Aim-walk at home", "Hold combat stance and trace a short route inside a fully secured area."],
      ["Use every cleared room", "Sweep cleared buildings in stance and keep your tile position changing."],
      ["Backpedal real fights", "Train naturally on tiny groups, turning away before fatigue or panic stacks."],
      ["Build a long lane", "Aim-walk a safe straight corridor while reading or chores are on cooldown."],
      ["Never stand still", "The last bands are repetition: move in stance during all safe travel and combat setup."]
    ]
  },
  {
    name: "Sneaking", category: "Agility", glyph: "SN", book: "none", pace: "Slow",
    description: "Lower detection chance while crouched and moving through dangerous ground.",
    xpPath: "Crouch-moving near zombies that have not already detected you.",
    kit: "Open sightlines, escape lane",
    loops: [
      ["Shadow a lone zombie", "Crouch-move across its outer detection range and break away cleanly."],
      ["Parallel a small group", "Use a long open edge where you can retreat without vaulting or turning."],
      ["Sneak every approach", "Train during real scouting; stop the loop once any zombie commits."],
      ["Work longer perimeters", "Use rural fences and field edges for sustained undetected movement."],
      ["Stack safe exposure", "High-level progress comes from time near unaware zombies, not riskier distance."]
    ]
  },
  {
    name: "Axe", category: "Combat", glyph: "AX", book: "none", pace: "Combat grind",
    description: "More damage, speed, and control with axes and hand axes.",
    xpPath: "Successful hits with axe-category weapons; weapon XP is capped per hit.",
    kit: "Axe, hand axe, backup, vitamins",
    loops: [
      ["Fight singles", "Use hand axes on one or two zombies; end the trip when muscle strain rises."],
      ["Build a weapon pool", "Rotate repaired axes and keep a light backup for tired exits."],
      ["Clear controlled packs", "Use fences only for spacing, not blind pile-ups that waste swings."],
      ["Prioritize clean hits", "Fight fresh and unpanicked; damage quality and survival beat crowd size."],
      ["Take it on every run", "Weapon mastery is kill volume—make the axe your default and stay consistent."]
    ]
  },
  {
    name: "Long Blunt", category: "Combat", glyph: "LB", book: "none", pace: "Combat grind",
    description: "Improves bats, crowbars, and other durable two-handed blunt weapons.",
    xpPath: "Successful hits with long-blunt weapons.",
    kit: "Crowbar or bat, backup, vitamins",
    loops: [
      ["Use a crowbar on single zombies", "Lure one zombie into open ground, kill it only with the crowbar, then lure the next one."],
      ["Kill groups of two or three with Long Blunt only", "Use a crowbar or bat for every hit and stop before muscle strain slows your swings."],
      ["Clear one street using only Long Blunt weapons", "Bring two crowbars or bats, pull small groups, and swap weapons only when one is nearly broken."],
      ["Repeat controlled neighborhood clears", "Fight while rested, keep every pull small, and return home when fatigue or muscle strain appears."],
      ["Keep Long Blunt as your only everyday weapon", "Every successful hit is the grind; repeat safe street clears until the final bar is full."]
    ]
  },
  {
    name: "Short Blunt", category: "Combat", glyph: "SB", book: "none", pace: "Combat grind",
    description: "Faster, harder hits with hammers, batons, pipes, and compact clubs.",
    xpPath: "Successful hits with short-blunt weapons.",
    kit: "Batons, pipes, hammers, belt slots",
    loops: [
      ["Use common tools", "Train on isolated zombies with pipes and batons; save your working hammer."],
      ["Exploit easy supply", "Keep several short-blunt weapons in the car and swap before one breaks."],
      ["Own tight interiors", "Use the shorter reach in cleared doorways, never inside an uncleared room."],
      ["Chain short fights", "One-handed handling lets you carry a bag, but drop it before larger pulls."],
      ["Standardize the loadout", "Make short blunt your everyday weapon and let routine clearing finish the grind."]
    ]
  },
  {
    name: "Long Blade", category: "Combat", glyph: "LD", book: "reduced", pace: "Rare weapon grind",
    description: "Master machetes and long blades with a reduced-rate book line in Build 42.",
    xpPath: "Successful long-blade hits; matching books use the reduced multiplier track.",
    kit: "Long blade, backups, whetstone",
    loops: [
      ["Read before first blood", "Do not spend rare durability without Volume I active; fight tiny groups."],
      ["Maintain sharpness", "Keep the blade sharp and use a common backup instead of wasting damaged swings."],
      ["Reserve a training day", "Read Volume III, bring multiple blades, and clear an already-scouted lane."],
      ["Stretch every weapon", "Repair when worthwhile and avoid utility work with your combat stock."],
      ["Spend the collection", "The final bands need a hoard of blades and deliberate combat sessions."]
    ]
  },
  {
    name: "Short Blade", category: "Combat", glyph: "SD", book: "none", pace: "Combat grind",
    description: "Quicker attacks and better damage with knives and other compact blades.",
    xpPath: "Successful hits with short-blade weapons.",
    kit: "Hunting knives, spares, bandages",
    loops: [
      ["Practice on singles", "Use hunting knives only when spacing is clean; short reach punishes mistakes."],
      ["Carry many spares", "Belt a backup and keep a stock in the vehicle for long clearing days."],
      ["Use low-strain fights", "Fast attacks suit repeated small pulls; disengage before the pack compresses."],
      ["Sharpen and rotate", "Keep condition and sharpness high so each risky close-range hit is valuable."],
      ["Make it your default", "The safe max route is ordinary kill volume with disciplined one-target spacing."]
    ]
  },
  {
    name: "Spear", category: "Combat", glyph: "SP", book: "none", pace: "Combat grind",
    description: "Better handling and damage with crafted and manufactured spears.",
    xpPath: "Successful hits with spear-category weapons.",
    kit: "Bundle of spears, knife, vehicle storage",
    loops: [
      ["Craft a bundle", "Bring several basic spears and fight on open ground where reach stays useful."],
      ["Improve the heads", "Upgrade materials as recipes allow; never leave with a single fragile spear."],
      ["Use long spacing", "Pull a thin line and step back between thrusts; avoid forced kill animations."],
      ["Run a spear rack", "Store prepared weapons by the exit and replace damaged shafts after every run."],
      ["Feed the breakage", "Mastery takes a supply chain: wood, blades, repair parts, and constant safe kills."]
    ]
  },
  {
    name: "Maintenance", category: "Combat", glyph: "MT", book: "full", pace: "Slow passive grind",
    description: "Keeps melee weapons in fighting condition for longer.",
    xpPath: "Regular melee use and weapon-condition checks during successful combat.",
    kit: "Durable melee weapon, matching books",
    loops: [
      ["Read, then fight durable", "Use a crowbar or other long-lived weapon so one trip produces many checks."],
      ["Stay with one main", "Avoid wrong-tool chores and let normal combat generate the volume of rolls."],
      ["Run longer clearings", "With Volume III active, use durable weapons through controlled neighborhood sweeps."],
      ["Protect the multiplier", "Pause the grind at each book boundary until the next volume is finished."],
      ["Win through repetition", "Maintenance rises alongside melee mastery; keep the book active and keep fighting."]
    ]
  },
  {
    name: "Aiming", category: "Firearm", glyph: "AM", book: "reduced", pace: "Ammo heavy",
    description: "Improves firearm accuracy, handling, and called-shot reliability.",
    xpPath: "Targets hit per shot; early levels receive a strong under-level-five boost.",
    kit: "Shotgun, shells, ear protection, escape car",
    loops: [
      ["Open with a shotgun", "Read Volume I, gather a crowd in open ground, and line up multi-target shots."],
      ["Keep shots efficient", "Use shotguns through level four; every projectile hit matters more than raw damage."],
      ["Cross the level-five wall", "Read Volume III before firing; swap toward accurate rifles or pistols as aim improves."],
      ["Train calm and rested", "Panic, fatigue, range, and movement ruin ammo efficiency—control all four."],
      ["Spend premium ammo well", "Use full book boosts and deliberate high-hit sessions; never grind from a bad moodle stack."]
    ]
  },
  {
    name: "Reloading", category: "Firearm", glyph: "RL", book: "reduced", pace: "Repetitive",
    description: "Faster, safer reload actions and better firearm uptime.",
    xpPath: "Loading rounds, inserting magazines, and other valid reload steps.",
    kit: "Spare magazines, loose ammo, quiet room",
    loops: [
      ["Drill loose rounds", "Read Volume I and repeatedly load and unload a tube-fed or revolver platform."],
      ["Cycle spare magazines", "Load several mags at a safe table, empty them, and repeat away from combat."],
      ["Respect the level-five wall", "Finish Volume III first; combine drills with every real shooting session."],
      ["Batch at the ammo bench", "Use a labeled ammo box and cycle compatible magazines without risking live streets."],
      ["Fold drills into prep", "The last bands are repetition—reload every firearm before and after controlled range days."]
    ]
  },
  {
    name: "Carpentry", category: "Crafting", glyph: "CP", book: "full", pace: "Material heavy",
    description: "Builds defenses, storage, stairs, water systems, and a real home.",
    xpPath: "Wooden construction and some barricade steps; default dismantling cutoff is level zero.",
    kit: "Hammer, saw, nails, planks, books",
    loops: [
      ["Barricade with purpose", "Read Volume I, saw logs, and build useful window barricades and starter storage."],
      ["Lay cheap floors", "Use one-plank floor tiles and needed crates; do not rely on furniture dismantling XP."],
      ["Build the safehouse", "Walls, stairs, rain collection, and organized storage turn the grind into infrastructure."],
      ["Expand in batches", "Stage planks and nails beside a planned fence or floor project before you start."],
      ["Use material-efficient tiles", "Volume V plus repeated floors is the clean max route once useful projects run out."]
    ]
  },
  {
    name: "Cooking", category: "Crafting", glyph: "CK", book: "full", pace: "Easy daily",
    description: "Gets more nutrition from food and turns scraps into safer, better meals.",
    xpPath: "Finishing cooked food and valid food-crafting recipes.",
    kit: "Heat source, pots, bowls, ingredients",
    loops: [
      ["Cook every perishible", "Read Volume I and process the fresh food in your first neighborhood before it rots."],
      ["Batch soups and stews", "Split ingredients across several containers and finish multiple dishes per heat cycle."],
      ["Process the harvest", "Cook large farming, fishing, and trapping hauls instead of storing raw ingredients."],
      ["Run a full kitchen", "Stage water, cookware, spices, and fuel; queue many valid recipes at once."],
      ["Scale every harvest", "Volume V and bulk food days are enough—never burn rare ingredients on tiny one-offs."]
    ]
  },
  {
    name: "First Aid", category: "Crafting", glyph: "FA", book: "full", pace: "Opportunity based",
    description: "Faster treatment and better healing when a run goes wrong.",
    xpPath: "Real treatment actions: bandaging, cleaning, stitching, splinting, and removing debris.",
    kit: "Bandages, disinfectant, suture, splint",
    loops: [
      ["Become the medic", "Read Volume I and handle every legitimate wound; multiplayer treatment is the safest volume."],
      ["Stock a field clinic", "Clean, stitch, splint, and re-bandage real injuries with supplies in one place."],
      ["Treat complex wounds", "Burns and deep wounds create more care actions, but never injure yourself for XP."],
      ["Serve a busy group", "In multiplayer, centralize care after clearing days; solo survivors should train naturally."],
      ["Accept the slow finish", "Volume V helps, but safety beats a max bar—use every authentic treatment opportunity."]
    ]
  },
  {
    name: "Electrical", category: "Crafting", glyph: "EL", book: "full", pace: "Loot heavy",
    description: "Powers electronics work, repairs, and advanced generator handling.",
    xpPath: "Dismantling electronics and completing valid electrical recipes or repairs.",
    kit: "Screwdriver, electronics piles, books",
    loops: [
      ["Strip small electronics", "Read Volume I and dismantle digital watches, earbuds, remotes, and walkie-talkies."],
      ["Clear device-rich rooms", "Batch televisions, radios, speakers, and office equipment at a safe base."],
      ["Craft useful systems", "Pair dismantled parts with electrical recipes instead of hoarding components forever."],
      ["Sweep commercial loot", "Hotels, offices, and electronics stores supply dense dismantling batches."],
      ["Use every device", "Read Volume V and process whole vehicle loads; the late grind is a component logistics job."]
    ]
  },
  {
    name: "Welding", category: "Crafting", glyph: "WL", book: "full", pace: "Fuel heavy",
    description: "Torch work, metal construction, and dismantling—separate from Blacksmithing.",
    xpPath: "Valid welding recipes and torch dismantling actions.",
    kit: "Welding mask, torch, propane, metal",
    loops: [
      ["Salvage with the book", "Read Volume I, wear the mask, and dismantle low-risk metal fixtures for stock."],
      ["Build simple metalwork", "Turn salvaged sheets and bars into useful barricades and containers."],
      ["Work a junkyard batch", "Bring spare propane and process wrecks or dense metal objects in one trip."],
      ["Construct in bulk", "Stage material beside a planned fence, gate, or floor project before lighting the torch."],
      ["Convert propane to XP", "Volume V, full tanks, and repeated efficient structures finish the final production run."]
    ]
  },
  {
    name: "Blacksmithing", category: "Crafting", glyph: "BS", book: "full", pace: "Workshop heavy",
    description: "Forges tools, weapons, fittings, and durable metal parts from heated stock.",
    xpPath: "Forge and blacksmith recipes completed at the correct workstations.",
    kit: "Forge, anvil, fuel, hammer, metal stock",
    loops: [
      ["Establish the forge", "Read Volume I, secure an anvil and fuel, then batch the simplest valid pieces."],
      ["Standardize small parts", "Repeat low-cost fittings and tool components; reheat several pieces per fuel cycle."],
      ["Move into real tools", "Craft useful blades, heads, and hardware with Volume III active."],
      ["Run full smelts", "Queue inputs, molds, and fuel before ignition so the workshop never sits hot and idle."],
      ["Forge high-yield batches", "Use Volume V and turn accumulated metal into advanced items until the bar closes."]
    ]
  },
  {
    name: "Mechanics", category: "Crafting", glyph: "ME", book: "full", pace: "Daily rotation",
    description: "Removes, installs, repairs, and protects the parts keeping vehicles alive.",
    xpPath: "Successful vehicle part removal, installation, and repair actions.",
    kit: "Wrench, jack, lug wrench, screwdriver",
    loops: [
      ["Practice easy parts", "Read Volume I; rotate radios, batteries, lights, and seats across several vehicles."],
      ["Add wheels and brakes", "Use a jack and lug wrench on a practice fleet; revisit after the action cooldown."],
      ["Strip whole donor cars", "Move through suspension, brakes, mufflers, and windows in planned batches."],
      ["Repair valuable parts", "Use Volume IV while maintaining your fleet and processing junkyard donors."],
      ["Rotate a large fleet", "The max route is daily breadth: every eligible part on many vehicles, then reset."]
    ]
  },
  {
    name: "Tailoring", category: "Crafting", glyph: "TL", book: "full", pace: "Repetitive",
    description: "Repairs and reinforces clothing against scratches, bites, and bad luck.",
    xpPath: "Adding and removing valid clothing patches; ripping clothes supplies materials.",
    kit: "Needle, thread, scissors, long johns",
    loops: [
      ["Build the material pile", "Read Volume I, rip spare clothes, then patch garments with many body slots."],
      ["Patch and remove", "Use one multi-slot garment and repeat valid cotton or denim reinforcement."],
      ["Upgrade the fabric", "Move to denim and leather as skill permits; keep thread and strips sorted nearby."],
      ["Run a repair bench", "Process all survivor clothing and reinforce the gear you actually wear."],
      ["Repeat on full coverage", "Volume V plus add/remove cycles on long johns or coveralls is the direct finish."]
    ]
  },
  {
    name: "Carving", category: "Crafting", glyph: "CV", book: "full", pace: "Fast workshop",
    description: "Shapes wood and bone into tools, handles, utensils, and detailed components.",
    xpPath: "Completing carving recipes with appropriate tools and material.",
    kit: "Carving knife, wood, bone, work surface",
    loops: [
      ["Carve the cheapest blanks", "Read Volume I and batch low-cost wooden items near your lumber stock."],
      ["Repeat useful handles", "Choose recipes with abundant wood and outputs your tool chain consumes."],
      ["Add bone and detail work", "Use Volume III to unlock better returns while processing butchering by-products."],
      ["Queue a production run", "Stage tools and identical materials, then craft a full container in one session."],
      ["Use the highest repeatable", "Volume V and a sustainable wood input are enough for a fast final push."]
    ]
  },
  {
    name: "Knapping", category: "Crafting", glyph: "KN", book: "full", pace: "Material heavy",
    description: "Turns stone and flint into blades, heads, tools, and primitive components.",
    xpPath: "Completing knapping recipes with stone and a valid knapping tool.",
    kit: "Flint, stones, hammerstone, surface",
    loops: [
      ["Stock stone first", "Read Volume I, forage a large reserve, then batch the simplest flakes and heads."],
      ["Craft repeatable tools", "Use common stone recipes and save high-grade flint for recipes that need it."],
      ["Feed the weapon chain", "Make spear heads, blades, and components your group will actually consume."],
      ["Harvest dedicated inputs", "Run a foraging day, then a separate Volume IV workshop day for clean throughput."],
      ["Batch advanced pieces", "Volume V plus a deep material stock prevents the final grind stalling mid-session."]
    ]
  },
  {
    name: "Glassmaking", category: "Crafting", glyph: "GL", book: "full", pace: "Late workshop",
    description: "Produces glass stock, containers, lenses, and finished blown objects.",
    xpPath: "Glassmaking recipes using molten glass and the required furnace tools.",
    kit: "Furnace, crucibles, pipe, glass inputs",
    loops: [
      ["Build the hot-work chain", "Read Volume I and secure furnace, crucibles, fuel, and simple repeatable recipes."],
      ["Batch basic glass", "Melt several inputs per firing and shape low-cost objects without cooling the workflow."],
      ["Produce useful vessels", "Use Volume III for jars and workshop pieces that support preservation and chemistry."],
      ["Run full furnace days", "Prepare all molds, tools, and raw glass before spending fuel on a session."],
      ["Blow advanced batches", "Volume V and the best sustainable recipe turn furnace time into final-level progress."]
    ]
  },
  {
    name: "Masonry", category: "Crafting", glyph: "MS", book: "full", pace: "Material heavy",
    description: "Builds with stone, brick, mortar, and other permanent materials.",
    xpPath: "Masonry construction and valid stone or ground-cover harvesting actions.",
    kit: "Trowel, pickaxe, mortar, stone, bricks",
    loops: [
      ["Gather while you learn", "Read Volume I and use valid harvesting plus basic stone or brick recipes."],
      ["Lay practical surfaces", "Build paths, repairs, or low-cost sections that improve your base layout."],
      ["Raise real defenses", "Use Volume III for planned walls and structures with all mortar staged nearby."],
      ["Build one large project", "A perimeter or workshop gives the repetition needed without disposable spam."],
      ["Finish in efficient sections", "Volume V, a deep stone pile, and uninterrupted building close the final levels."]
    ]
  },
  {
    name: "Pottery", category: "Crafting", glyph: "PT", book: "full", pace: "Clay limited",
    description: "Shapes and fires clay into containers, molds, tiles, and workshop essentials.",
    xpPath: "Sculpting, glazing, and firing valid pottery recipes.",
    kit: "Clay, water, pottery bench or wheel, kiln",
    loops: [
      ["Secure clay before grinding", "Read Volume I, find a deposit or forage reserve, then batch simple forms."],
      ["Use molds and vessels", "Repeat low-cost unfired items and fire a full kiln instead of single pieces."],
      ["Work the wheel", "Volume III unlocks better production; shape jars and pieces that feed other crafts."],
      ["Run full kiln loads", "Glaze and fire dense batches so fuel and clay both produce maximum action count."],
      ["Turn deposits into levels", "Volume V and continuous clay access are the entire final-game pottery plan."]
    ]
  },
  {
    name: "Agriculture", category: "Farming", glyph: "AG", book: "full", pace: "Seasonal",
    description: "Improves crop knowledge, health, yields, and the reliability of your food supply.",
    xpPath: "Harvesting crops you planted yourself; maintenance alone is not the main XP payout.",
    kit: "Seeds, trowel, water, compost, books",
    loops: [
      ["Plant a staggered patch", "Read Volume I and sow several quick crops on different days for repeated harvests."],
      ["Expand near water", "Keep plots compact, diagnose problems early, and personally harvest every mature crop."],
      ["Cycle fast and staple crops", "Use Volume III and stagger rows so no giant harvest lands without its multiplier."],
      ["Run a production field", "Compost, seed stock, and irrigation keep a large rotation moving without gaps."],
      ["Harvest only with Volume V", "The late bar is crop volume—save mature rows until the correct book is finished."]
    ]
  },
  {
    name: "Animal Care", category: "Farming", glyph: "AC", book: "full", pace: "Daily routine",
    description: "Keeps livestock calmer, healthier, and more productive over the long term.",
    xpPath: "Valid care and product actions such as feeding, watering, milking, shearing, and egg collection.",
    kit: "Secure pen, feed, water, animals, books",
    loops: [
      ["Start a small healthy pen", "Read Volume I and perform every legitimate daily care action yourself."],
      ["Add product animals", "Collect eggs, milk, and wool on schedule while keeping food and water topped up."],
      ["Grow the herd safely", "Volume III plus more healthy animals creates more daily actions without neglect."],
      ["Use a fixed care route", "Move pen to pen in the same order so no animal or XP action is missed."],
      ["Sustain a large operation", "Volume V and consistent daily husbandry finish the skill naturally over time."]
    ]
  },
  {
    name: "Butchering", category: "Farming", glyph: "BT", book: "full", pace: "Carcass limited",
    description: "Gets more usable meat, hide, bone, and parts from animal carcasses.",
    xpPath: "Carcass processing steps: hanging, skinning, removing parts, and breaking down meat.",
    kit: "Hooks, sharp knives, clean table, carcasses",
    loops: [
      ["Process every valid step", "Read Volume I and complete the full pipeline on trapped or hunted small game."],
      ["Standardize the station", "Keep hooks, knives, containers, and cold storage together to prevent waste."],
      ["Move to larger carcasses", "Volume III pays off on high-action animals; preserve every product immediately."],
      ["Batch harvest days", "Coordinate hunting, slaughter, and refrigeration before starting a large processing run."],
      ["Use the whole animal", "Volume V plus full carcass breakdown is the fastest honest route to mastery."]
    ]
  },
  {
    name: "Fishing", category: "Survival", glyph: "FS", book: "full", pace: "Steady",
    description: "Catches more fish, wastes less tackle, and keeps calories coming year-round.",
    xpPath: "Catching and picking up fish; larger catches pay more, nets add small gains.",
    kit: "Rod, line, hooks, bait, spare tackle",
    loops: [
      ["Fish peak hours", "Read Volume I and work safe water at dawn and dusk with abundant bait."],
      ["Protect the tackle", "Bring spare line and hooks; check nets on the same route for extra valid actions."],
      ["Target bigger catches", "Use Volume III, good bait, and favorable season and weather windows."],
      ["Run two daily sessions", "Fish peak windows, then cook or freeze the catch before returning."],
      ["Never fish without the book", "Volume V, reliable water, and long peak-time sessions turn big fish into mastery."]
    ]
  },
  {
    name: "Trapping", category: "Survival", glyph: "TR", book: "full", pace: "Daily route",
    description: "Improves trap options and the reliability of a remote food line.",
    xpPath: "Collecting successful catches; merely placing or crafting traps is not the main gain.",
    kit: "Several traps, correct bait, remote route",
    loops: [
      ["Set a remote line", "Read Volume I and place several baited traps well away from your active base."],
      ["Match bait to habitat", "Use forest and field routes correctly, checking on a consistent dawn schedule."],
      ["Upgrade the trap mix", "Volume III plus better traps raises catch size and reduces empty travel."],
      ["Scale the route", "Maintain enough traps that every check produces several successful harvest actions."],
      ["Run a professional line", "Volume V, correct bait, remote placement, and daily checks close the last bands."]
    ]
  },
  {
    name: "Foraging", category: "Survival", glyph: "FG", book: "full", pace: "Fast exploration",
    description: "Finds food, medicine, materials, and rare resources hidden in the world.",
    xpPath: "Finding and collecting items while Search Mode is active.",
    kit: "Light bag, outdoors gear, books",
    loops: [
      ["Search the trip home", "Read Volume I and enable Search Mode along safe road edges and open lots."],
      ["Use the right biome", "Work forest for natural materials and urban edges for useful salvage."],
      ["Collect every find", "Volume III turns long rural circuits into fast progress and useful stock."],
      ["Build dedicated loops", "Walk a broad route that resets naturally while combining Tracking or trap checks."],
      ["Search everywhere you travel", "Volume V and constant Search Mode make the final levels part of normal life."]
    ]
  },
  {
    name: "Tracking", category: "Survival", glyph: "TK", book: "full", pace: "Exploration grind",
    description: "Reads animal signs and reveals better detail about nearby wildlife.",
    xpPath: "Inspecting wildlife tracks and valid animal clues, often through Search Mode.",
    kit: "Outdoor clothes, light bag, books",
    loops: [
      ["Follow fresh clues", "Read Volume I and inspect every track found around fields, woods, and animal routes."],
      ["Pair with Foraging", "Keep Search Mode active on rural loops and stop for every wildlife sign."],
      ["Work high-activity ground", "Volume III makes long passes near farms and wild edges more productive."],
      ["Repeat a known circuit", "Use one broad route where tracks refresh and escape lines stay obvious."],
      ["Inspect, do not rush", "Volume V and complete clue chains beat sprinting past small signs in search of rare ones."]
    ]
  }
];

const state = {
  category: "All",
  query: "",
  expanded: false,
  completed: loadProgress()
};

const elements = {
  skillList: document.querySelector("#skill-list"),
  skillIndex: document.querySelector("#skill-index"),
  filters: document.querySelector("#category-filters"),
  search: document.querySelector("#skill-search"),
  count: document.querySelector("#guide-count"),
  empty: document.querySelector("#empty-state"),
  completedCount: document.querySelector("#completed-count"),
  progressFill: document.querySelector("#progress-fill"),
  progressTrack: document.querySelector(".progress-track"),
  toggleAll: document.querySelector("#toggle-all")
};

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

function cumulativeAt(level, passive = false) {
  const curve = passive ? PASSIVE_XP : REGULAR_XP;
  return curve.slice(0, level).reduce((sum, value) => sum + value, 0);
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem("zomboid-42-20-ledger") || "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

function saveProgress() {
  localStorage.setItem("zomboid-42-20-ledger", JSON.stringify([...state.completed]));
}

function renderBookBands() {
  const holder = document.querySelector("#book-band-grid");
  holder.innerHTML = BOOK_VOLUMES.map((volume, index) => `
    <article class="band-card">
      <span class="band-levels">Target levels ${index * 2 + 1}–${index * 2 + 2}</span>
      <h3>Volume ${volume}</h3>
      <div class="band-rates"><strong>×${BOOK_MULTIPLIERS.full[index]}</strong><span>full rate</span></div>
      <p class="band-reduced">Reduced track: ×${BOOK_MULTIPLIERS.reduced[index]}</p>
    </article>
  `).join("");
}

function renderFilters() {
  const categories = ["All", ...Object.keys(categoryMeta)];
  elements.filters.innerHTML = categories.map(category => `
    <button class="filter-button${state.category === category ? " active" : ""}" type="button" data-category="${category}">${category}</button>
  `).join("");
}

function getFilteredSkills() {
  const query = state.query.trim().toLowerCase();
  return skills.filter(skill => {
    const inCategory = state.category === "All" || skill.category === state.category;
    const levelMethods = (LEVEL_METHODS[skill.name] || []).flatMap(method => [method.use, method.action]);
    const searchable = [skill.name, skill.category, skill.description, skill.xpPath, skill.kit, EXACT_ACTIONS[skill.name], ...RECOMMENDED_ITEMS[skill.name], ...levelMethods].join(" ").toLowerCase();
    return inCategory && (!query || searchable.includes(query));
  });
}

function bookCell(skill, level) {
  if (skill.book === "none") {
    return `<strong class="no-book">No book</strong><small>Train naturally</small>`;
  }

  const band = Math.floor((level - 1) / 2);
  const multiplier = BOOK_MULTIPLIERS[skill.book][band];
  return `<strong>Volume ${BOOK_VOLUMES[band]}</strong><small>Finish for ×${multiplier}</small>`;
}

function skillCard(skill, forceOpen) {
  const id = slugify(skill.name);
  const isPassive = skill.category === "Passive";
  const curve = isPassive ? PASSIVE_XP : REGULAR_XP;
  const total = cumulativeAt(10, isPassive);
  const categoryColor = categoryMeta[skill.category].color;

  const rows = curve.map((xp, index) => {
    const level = index + 1;
    const band = Math.floor(index / 2);
    const key = `${id}-${level}`;
    const isDone = state.completed.has(key);
    const levelMethod = LEVEL_METHODS[skill.name]?.[index];
    const recommendedItem = levelMethod?.use || RECOMMENDED_ITEMS[skill.name][band];
    const exactAction = levelMethod?.action || EXACT_ACTIONS[skill.name];
    return `
      <tr class="${isDone ? "done" : ""}" data-progress-row="${key}">
        <td>
          <label class="level-check">
            <input type="checkbox" data-progress="${key}" ${isDone ? "checked" : ""} aria-label="Mark ${skill.name} level ${level} complete">
            <span class="custom-check" aria-hidden="true"></span>
            <span>${level}</span>
          </label>
        </td>
        <td class="xp-cell"><strong>${formatNumber(xp)} XP</strong><small>${formatNumber(cumulativeAt(level, isPassive))} total</small></td>
        <td class="book-cell">${bookCell(skill, level)}</td>
        <td class="use-cell"><span class="instruction-label">Use / make</span><strong>${recommendedItem}</strong></td>
        <td class="level-action">
          <span class="instruction-label">Repeat this for XP</span>
          <p class="exact-action">${exactAction}</p>
        </td>
      </tr>
    `;
  }).join("");

  return `
    <details class="skill-card" id="skill-${id}" style="--category:${categoryColor}" ${forceOpen ? "open" : ""}>
      <summary class="skill-summary">
        <span class="skill-glyph" aria-hidden="true">${skill.glyph}</span>
        <span class="skill-title"><small>${skill.category}</small><strong>${skill.name}</strong></span>
        <p class="skill-description">${skill.description}</p>
        <span class="skill-kit"><span>Training kit</span><strong>${skill.kit}</strong></span>
        <span class="summary-arrow" aria-hidden="true"></span>
      </summary>
      <div class="skill-content">
        <div class="skill-meta">
          <div class="meta-item"><span>XP source</span>${skill.xpPath}</div>
          <div class="meta-item"><span>Book track</span>${skill.book === "none" ? "None" : skill.book === "reduced" ? "Reduced · ×1.5 to ×8" : "Full · ×3 to ×16"}</div>
          <div class="meta-item"><span>Curve</span>${skill.pace} · ${formatNumber(total)} XP from 0–10</div>
          <div class="meta-item"><span>Route</span>${LEVEL_METHODS[skill.name] ? "Level-specific unlock ladder shown below" : "The XP action stays the same; equipment scales up"}</div>
        </div>
        <div class="table-wrap">
          <table class="level-table">
            <thead><tr><th>Level</th><th>XP needed</th><th>Read first</th><th>Use or make this</th><th>Exactly what to repeat</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        <div class="table-footnote"><span><strong>Best kit:</strong> ${skill.kit}</span><span>If consecutive levels repeat a method, no faster core action unlocks there. XP boosts change the number of repetitions.</span></div>
      </div>
    </details>
  `;
}

function renderGuide() {
  const filtered = getFilteredSkills();
  const shouldOpen = state.expanded || Boolean(state.query);

  elements.skillList.innerHTML = filtered.map(skill => skillCard(skill, shouldOpen)).join("");
  elements.skillIndex.innerHTML = filtered.map(skill => `
    <a class="index-link" style="--category:${categoryMeta[skill.category].color}" href="#skill-${slugify(skill.name)}">${skill.name}</a>
  `).join("");

  elements.count.textContent = filtered.length === skills.length
    ? `Showing all ${skills.length} skills`
    : `Showing ${filtered.length} of ${skills.length} skills`;
  elements.empty.hidden = filtered.length !== 0;
  elements.skillList.hidden = filtered.length === 0;
  elements.skillIndex.closest("aside").hidden = filtered.length === 0;
  elements.toggleAll.textContent = state.expanded ? "Collapse all" : "Expand all";
  updateProgress();
}

function updateProgress() {
  const completed = state.completed.size;
  const total = skills.length * 10;
  const percent = Math.min(100, (completed / total) * 100);
  elements.completedCount.textContent = completed;
  elements.progressFill.style.width = `${percent}%`;
  elements.progressTrack.setAttribute("aria-valuenow", String(completed));
}

elements.filters.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  renderFilters();
  renderGuide();
});

elements.search.addEventListener("input", event => {
  state.query = event.target.value;
  renderGuide();
});

elements.toggleAll.addEventListener("click", () => {
  state.expanded = !state.expanded;
  document.querySelectorAll(".skill-card").forEach(card => { card.open = state.expanded; });
  elements.toggleAll.textContent = state.expanded ? "Collapse all" : "Expand all";
});

elements.skillList.addEventListener("change", event => {
  const checkbox = event.target.closest("[data-progress]");
  if (!checkbox) return;
  const key = checkbox.dataset.progress;
  if (checkbox.checked) state.completed.add(key);
  else state.completed.delete(key);
  checkbox.closest("tr").classList.toggle("done", checkbox.checked);
  saveProgress();
  updateProgress();
});

document.querySelector("#reset-progress").addEventListener("click", () => {
  if (state.completed.size === 0 || window.confirm("Clear every checked level from this browser?")) {
    state.completed.clear();
    saveProgress();
    renderGuide();
  }
});

document.querySelector("#clear-search").addEventListener("click", () => {
  state.query = "";
  state.category = "All";
  elements.search.value = "";
  renderFilters();
  renderGuide();
});

document.addEventListener("keydown", event => {
  const tag = document.activeElement?.tagName;
  if (event.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
    event.preventDefault();
    elements.search.focus();
  }

  if (event.key === "Escape" && document.activeElement === elements.search) {
    elements.search.value = "";
    state.query = "";
    elements.search.blur();
    renderGuide();
  }
});

renderBookBands();
renderFilters();
renderGuide();

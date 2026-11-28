"use strict";

/* ------------------------------------------------------------------ */
/* Config                                                             */
/* ------------------------------------------------------------------ */

const MAX_GUESSES = 5;
const DEFAULT_ACCENT = "#f5c542";
const STORAGE_KEY = "mission-file-stats-v2";

const MODES = {
  mission: {
    source: "ROCKSTAR ARCHIVE",
    title: 'One title.<br><em>Eight games.</em><br>Five shots.',
    lede: "A real mission title has been pulled from the archive. Name the game it belongs to before your five guesses run out.",
    cardKind: "MISSION TITLE",
    cardStatus: "CLASSIFIED",
    inputLabel: "NAME THE GAME",
    placeholder: "e.g. GTA 5",
    quickLabel: "OR TAP A GAME",
    skipText: "Skip this mission",
    nextText: "Next mission",
    unknown: "That title isn't in the lineup. Pick one of the eight games.",
    wrong: label => `Not ${label}.`,
    answerWas: label => `The answer was ${label}.`
  },
  radio: {
    source: "LOS SANTOS RADIO",
    title: 'One track.<br><em>Fifteen stations.</em><br>Five shots.',
    lede: "A song has been pulled off the GTA V airwaves. Find the station that plays it before your five guesses run out.",
    cardKind: "NOW PLAYING",
    cardStatus: "ON AIR",
    inputLabel: "NAME THE STATION",
    placeholder: "e.g. Non Stop Pop",
    quickLabel: "OR TAP A STATION",
    skipText: "Skip this track",
    nextText: "Next track",
    unknown: "That station isn't on the dial. Pick one of the fifteen stations.",
    wrong: label => `Not ${label}.`,
    answerWas: label => `The answer was ${label}.`
  },
  mix: {
    source: "ROCKSTAR ARCHIVE",
    title: 'Missions.<br><em>Radio. Fakes. Maps.</em><br>Five shots.',
    lede: "Rounds from all four modes, drawn at random. Name the game, station, fake or mission route before your five guesses run out.",
    cardKind: "CASE FILE",
    cardStatus: "CLASSIFIED",
    inputLabel: "NAME YOUR ANSWER",
    placeholder: "e.g. GTA 5, Non Stop Pop or Pack Man",
    quickLabel: "OR TAP AN OPTION",
    skipText: "Skip this round",
    nextText: "Next round",
    unknown: "That answer isn't in the lineup. Try one of the tiles.",
    wrong: label => `Not ${label}.`,
    answerWas: label => `The answer was ${label}.`
  },
  map: {
    source: "GTA V · MAP ROOM",
    title: 'One route.<br><em>Nine missions.</em><br>Five shots.',
    lede: "A red line has been drawn across Los Santos and Blaine County. Name the GTA V mission that follows it before your five guesses run out.",
    cardKind: "ROUTE TRACE",
    cardStatus: "MAP MARKED",
    inputLabel: "NAME THE MISSION",
    placeholder: "e.g. Pack Man",
    quickLabel: "OR TAP A MISSION",
    skipText: "Skip this route",
    nextText: "Next route",
    unknown: "That mission isn't in the route file. Pick one of the nine titles.",
    wrong: label => `Not ${label}.`,
    answerWas: label => `The route belonged to ${label}.`
  },
  fake: {
    source: "FORGERY DESK",
    title: 'Five real.<br><em>One fake.</em><br>One pick.',
    lede: "Six mission titles are on the board. Five are real Rockstar missions — one was invented. Click the imposter.",
    cardKind: "FAKE FILE",
    cardStatus: "ONE IS A LIE",
    inputLabel: "SPOT THE FAKE",
    placeholder: "",
    quickLabel: "",
    skipText: "Reveal the fake",
    nextText: "Next board",
    unknown: "Pick one of the six titles on the board.",
    wrong: label => `Not ${label}.`,
    answerWas: label => `The fake was ${label}.`
  }
};

/* ------------------------------------------------------------------ */
/* Mission data                                                       */
/* ------------------------------------------------------------------ */

const GAMES = [
  {
    id: "gta3", label: "GTA III", full: "Grand Theft Auto III", year: 2001,
    franchise: "Grand Theft Auto", era: "Early 2000s — the 3D era",
    setting: "Liberty City", protagonist: "Claude", color: "#8fd37a",
    logo: "assets/games/gta3.svg",
    note: "The game that brought the series into three dimensions and made Liberty City famous.",
    aliases: ["gta 3", "gta iii", "gta3", "grand theft auto 3", "grand theft auto iii", "gta three"]
  },
  {
    id: "vc", label: "GTA Vice City", full: "Grand Theft Auto: Vice City", year: 2002,
    franchise: "Grand Theft Auto", era: "Early 2000s — neon 1980s Florida",
    setting: "Vice City", protagonist: "Tommy Vercetti", color: "#ff7ac6",
    logo: "assets/games/vice-city.svg",
    note: "Tommy Vercetti's neon-soaked comeback story, packed with 80s radio and Miami-style chaos.",
    aliases: ["gta vice city", "vice city", "gtavc", "gta vc", "grand theft auto vice city", "gta: vice city"]
  },
  {
    id: "sa", label: "GTA San Andreas", full: "Grand Theft Auto: San Andreas", year: 2004,
    franchise: "Grand Theft Auto", era: "Early 2000s — the 3D era",
    setting: "San Andreas", protagonist: "Carl 'CJ' Johnson", color: "#ffa747",
    logo: "assets/games/san-andreas.svg",
    note: "Three cities, one state, and CJ's journey back to Grove Street.",
    aliases: ["gta san andreas", "san andreas", "gtasa", "gta sa", "grand theft auto san andreas", "gta: san andreas"]
  },
  {
    id: "gta4", label: "GTA IV", full: "Grand Theft Auto IV", year: 2008,
    franchise: "Grand Theft Auto", era: "Late 2000s — the HD era",
    setting: "Liberty City", protagonist: "Niko Bellic", color: "#79b8e8",
    logo: "assets/games/gta4.svg",
    note: "Niko Bellic chases the American dream through a grittier, more grounded Liberty City.",
    aliases: ["gta 4", "gta iv", "gta4", "grand theft auto 4", "grand theft auto iv", "gta four"]
  },
  {
    id: "gta5", label: "GTA V", full: "Grand Theft Auto V", year: 2013,
    franchise: "Grand Theft Auto", era: "2010s — the HD era",
    setting: "Los Santos & Blaine County", protagonist: "Michael, Franklin & Trevor", color: "#f5c542",
    logo: "assets/games/gta5-wiki.png",
    note: "Three criminals, one sprawling Los Santos, and the biggest heist in the series.",
    aliases: ["gta 5", "gta v", "gta5", "gtav", "grand theft auto 5", "grand theft auto v", "gta five", "grand theft auto five"]
  },
  {
    id: "rdr1", label: "Red Dead Redemption", full: "Red Dead Redemption", year: 2010,
    franchise: "Red Dead", era: "Early 2010s — the original Marston saga",
    setting: "New Austin, Nuevo Paraíso & West Elizabeth", protagonist: "John Marston", color: "#d08b5c",
    logo: "assets/games/rdr1.svg",
    note: "John Marston rides across the fading frontier in the game that defined the modern western.",
    aliases: ["rdr", "rdr 1", "rdr1", "red dead redemption", "red dead redemption 1", "redemption"]
  },
  {
    id: "rdr2", label: "Red Dead Redemption 2", full: "Red Dead Redemption 2", year: 2018,
    franchise: "Red Dead", era: "Late 2010s — the prequel era",
    setting: "The American West, 1899", protagonist: "Arthur Morgan", color: "#e6c17a",
    logo: "assets/games/rdr2.png",
    note: "Arthur Morgan's story with the Van der Linde gang, set before the events of the first game.",
    aliases: ["rdr 2", "rdr2", "red dead redemption 2", "red dead redemption ii", "red dead 2", "rdr two"]
  },
  {
    id: "bully", label: "Bully", full: "Bully", year: 2006,
    franchise: "Bully", era: "Mid 2000s — the Bullworth years",
    setting: "Bullworth Academy & town", protagonist: "Jimmy Hopkins", color: "#a9cb6b",
    logo: "assets/games/bully.svg",
    note: "Jimmy Hopkins takes on the social hierarchy of Bullworth Academy. Also released as Canis Canem Edit in Europe.",
    aliases: ["bully", "bully scholarship edition", "bully se", "canis canem edit", "bully anniversary edition"]
  }
];

/* Real mission titles, grouped by game. Overlapping titles were left out
   so every title has one unambiguous answer. */
const MISSIONS_BY_GAME = {
  gta3: [
    "Give Me Liberty", "Luigi's Girls", "Pump-Action Pimp", "The Fuzz Ball",
    "Mike Lips Last Lunch", "Farewell 'Chunky' Lee Chong", "Van Heist",
    "Dead Skunk in the Trunk", "The Getaway", "Triads and Tribulations",
    "Blow Fish", "Bomb Da Base: Act I", "Bomb Da Base: Act II", "Last Requests",
    "Sayonara Salvatore", "Paparazzi Purge", "Payday For Ray", "Two-Faced Tanner",
    "Grand Theft Auto", "Shima", "Smack Down", "Silence the Sneak", "Evidence Dash",
    "Gone Fishing", "Plaster Blaster", "Liberator", "Waka-Gashira Wipeout!",
    "A Drop in the Ocean", "Grand Theft Aero", "Escort Service", "Decoy",
    "Marked Man", "Espresso-2-Go!", "S.A.M.", "The Exchange"
  ],
  vc: [
    "In the Beginning...", "The Party", "Back Alley Brawl", "Jury Fury",
    "Four Iron", "Demolition Man", "Two Bit Hit", "Treacherous Swine",
    "Mall Shootout", "Sir, Yes Sir!", "All Hands on Deck!", "The Chase",
    "Phnom Penh '86", "The Fastest Boat", "Supply & Demand", "Rub Out",
    "Death Row", "Shakedown", "Bar Brawl", "Cop Land", "Cap the Collector",
    "Keep Your Friends Close..."
  ],
  sa: [
    "Big Smoke", "Sweet & Kendl", "Ryder", "Home Invasion", "Catalyst",
    "Robbing Uncle Sam", "Tagging Up Turf", "Cleaning the Hood", "Drive-Thru",
    "Nines and AKs", "Sweet's Girl", "Cesar Vialpando", "Los Sepulcros",
    "Reuniting the Families", "The Green Sabre", "Grove 4 Life", "Los Desperados",
    "End of the Line", "OG Loc", "Running Dog", "Wrong Side of the Tracks",
    "Just Business", "High Stakes, Low Rider", "Wu Zi Mu", "Pier 69",
    "Life's a Beach", "Madd Dogg's Rhymes", "House Party", "Burning Desire",
    "Badlands", "555 We Tip", "Local Liquor Store", "Body Harvest", "Black Project",
    "Green Goo", "Ice Cold Killa", "Outrider", "Yay Ka-Boom-Boom", "Vertical Bird",
    "Home Coming", "A Home in the Hills", "Breaking the Bank at Caligula's",
    "Saint Mark's Bistro", "Freefall", "Cut Throat Business"
  ],
  gta4: [
    "The Cousins Bellic", "It's Your Call", "Three's a Crowd", "Bleed Out",
    "Jamaican Heat", "Bull in a China Shop", "Hung Out to Dry", "Clean Getaway",
    "Concrete Jungle", "Uncle Vlad", "Do You Have Protection?", "Final Destination",
    "No Love Lost", "Rigged to Blow", "The Master and the Molotov",
    "Russian Revolution", "Roman's Sorrow", "Escuela of the Streets",
    "The Puerto Rican Connection", "The Snow Storm", "Have a Heart",
    "Harboring a Grudge", "Waste Not Want Knots", "Three Leaf Clover",
    "Final Interview", "Holland Nights", "Deconstruction for Beginners",
    "Wrong is Right", "Portrait of a Killer", "Hostile Negotiation",
    "The Holland Play", "I Need Your Clothes, Your Boots, and Your Motorcycle",
    "A Long Way to Fall", "Museum Piece", "No Way on the Subway",
    "Weekend at Florian's", "To Live and Die in Alderney",
    "Diamonds Are a Girl's Best Friend", "That Special Someone"
  ],
  gta5: [
    "Three's Company", "Franklin and Lamar", "Marriage Counseling",
    "Daddy's Little Girl", "The Long Stretch", "Casing the Jewel Store",
    "The Jewel Store Job", "Mr. Philips", "Trevor Philips Industries", "Nervous Ron",
    "Crystal Maze", "Friends Reunited", "Fame or Shame", "By the Book",
    "Hood Safari", "Did Somebody Say Yoga?", "Scouting the Port",
    "The Merryweather Heist", "Blitz Play", "I Fought the Law...", "The Wrap Up",
    "Mr. Richards", "The Ballad of Rocco", "Caida Libre", "Fresh Meat",
    "Architect's Plans", "Lamar Down", "The Paleto Score", "The Bureau Raid",
    "The Big Score", "The Civil Border Patrol", "Something Sensible", "The Third Way"
  ],
  rdr1: [
    "Exodus in America", "New Friends, Old Problems", "Obstacles in Our Path",
    "This Is Armadillo, USA", "Political Realities in Armadillo", "Women and Cattle",
    "Wild Horses, Tamed Passions", "A Tempest Looms", "Old Swindler Blues",
    "Spare the Rod, Spoil the Bandit", "The Burning", "Hanging Bonnie MacFarlane",
    "The Assault on Fort Mercer", "Exhuming and Other Fine Hobbies",
    "Let the Dead Bury Their Dead", "A Frenchman, a Welshman and an Irishman",
    "Man Is Born Unto Trouble", "The Gunslinger's Tragedy",
    "Landon Ricketts Rides Again", "My Sister's Keeper", "The Great Mexican Train Robbery",
    "The Gates of El Presidio", "An Appointed Time", "And You Will Know the Truth",
    "The Last Enemy That Shall Be Destroyed", "Remember My Family"
  ],
  rdr2: [
    "Outlaws from the West", "Enter, Pursued by a Memory", "The Aftermath of Genesis",
    "Who the Hell Is Leviticus Cornwall?", "Eastward Bound", "Polite Society, Valentine Style",
    "Americans at Rest", "Exit Pursued by a Bruised Ego", "Paying a Social Call",
    "The Spines of America", "The Sheep and the Goats", "An American Pastoral Scene",
    "A Strange Kindness", "The New South", "American Distillation", "An Honest Mistake",
    "Advertising, the New American Art", "Magicians for Sport", "Horse Flesh for Dinner",
    "The Fine Joys of Tobacco", "Blessed are the Peacemakers", "Sodom? Back to Gomorrah",
    "Friends in Very Low Places", "A Short Walk in a Pretty Town",
    "Blood Feuds, Ancient and Modern", "The Battle of Shady Belle",
    "The Joys of Civilization", "Angelo Bronte, A Man of Honor", "No, No and Thrice, No",
    "The Gilded Cage", "A Fine Night of Debauchery", "Horsemen, Apocalypses",
    "Urban Pleasures", "Banking, The Old American Art", "Revenge is a Dish Best Eaten",
    "A Kind and Benevolent Despot", "Savagery Unleashed", "Hell Hath No Fury",
    "That's Murfree Country", "A Fork in the Road", "Visiting Hours", "Just a Social Call",
    "The Bridge to Nowhere", "My Last Boy", "Our Best Selves", "Goodbye, Dear Friend",
    "American Venom"
  ],
  bully: [
    "Welcome to Bullworth", "This Is Your School", "The Setup", "Slingshot", "Save Algie",
    "A Little Help", "Defend Bucky", "That Bitch", "The Candidate", "Halloween",
    "The Big Prank", "Help Gary", "Russell in the Hole", "Last Minute Shopping",
    "Hattrick vs. Galloway", "Movie Tickets", "Carnival Date", "Prep Challenge", "The Eggs",
    "Race the Vale", "Beach Rumble", "Tad's House", "Boxing Challenge", "Dishonorable Fight",
    "Christmas Is Here", "Jealous Johnny", "Bait", "Tagging", "Wrong Part of Town",
    "Lola's Race", "The Tenements", "The Rumble", "Fighting Johnny Vincent",
    "Stronghold Assault", "Nerd Boss Fight", "Funhouse Fun", "Paparazzi",
    "Defender of the Castle", "Discretion Assured", "Nice Outfit", "The Big Game",
    "Jock Boss Fight", "Making a Mark", "Rats in the Library", "The Gym is Burning",
    "Finding Johnny Vincent", "Revenge on Mr. Burton", "Preppies Vandalized",
    "Go See The Principal", "Busting In, Part I", "Busting In, Part II",
    "Showdown at the Plant", "Complete Mayhem", "Final Showdown",
    "The Diary", "Panty Raid", "Weed Killer", "Glass House", "Cook's Crush",
    "Cook's Date", "Galloway Away", "Here's to you Ms. Philips", "Jocks Challenge",
    "Cheating Time", "Smash It Up", "Townie Challenge", "Mailbox Armageddon", "The Collector"
  ]
};

/* Invented mission titles for "Spot the fake". They follow the same terse,
   cinematic naming style as real GTA / Red Dead / Bully missions so the fake
   blends in. None appear in the real mission pool. */
const FAKE_MISSIONS = [
  "Cold Hard Cash", "Late Fees", "Crossed Wires", "Rough Diamond", "A Quiet Exit",
  "Split Second", "Short Change", "Off the Record", "Silver Lining", "Bad Debt",
  "Second Opinion", "Static Noise", "Wire Transfer", "Cold Front", "Glass Jaw",
  "Trade Secrets", "Damage Control", "Fair Warning", "Blind Spot", "Bad Timing",
  "No Strings Attached", "Pocket Change", "Hostile Ground", "Running Scared",
  "The Last Word", "Cold Reception", "Fool's Gold", "Broken Record", "Hard Bargain",
  "Dead Air", "Grass Roots", "The Long Road Home", "A Borrowed Horse",
  "Where the Road Ends", "Dust and Ashes", "Beneath the Pines", "The Broken Trail",
  "River's Edge", "After School", "The Final Bell", "Pop Quiz", "Study Hall", "One Last Score"
];

/* ------------------------------------------------------------------ */
/* Map routes — hand-plotted traces of real GTA V story missions       */
/* Coordinates map to the local 1920x1920 roadmap in assets/maps/.     */
/* ------------------------------------------------------------------ */

const ROUTES = [
  {
    id: "pack-man", label: "Pack Man", full: "Pack Man", number: "01",
    region: "Strawberry → Procopio, near Paleto Bay",
    protagonist: "Franklin, Trevor & Lamar",
    vehicle: "Packer car carrier + JB 700",
    note: "Devin Weston's last car is collected in Strawberry, loaded onto the Packer, then escorted north while Franklin uses the JB 700's spikes against the cops.",
    hints: ["Starts in Los Santos and ends up in Blaine County.", "A heavy vehicle makes the long drive.", "Franklin and Trevor share the driving.", "The drop-off is near Paleto Bay."],
    path: [[853, 1554], [851, 1547], [928, 1392], [1019, 1069], [977, 640], [949, 355], [954, 282]],
    aliases: ["pack man", "packman", "pack-man"]
  },
  {
    id: "chop", label: "Chop", full: "Chop", number: "02",
    region: "Strawberry → Vinewood → rail yard → rec center",
    protagonist: "Franklin & Chop",
    vehicle: "Lamar's Speedo van",
    note: "Franklin and Lamar take a van into Vinewood, chase a biker to the rail yard, let Chop sniff him out, then drive back across Los Santos.",
    hints: ["This route never leaves Los Santos.", "A dog plays a big part in it.", "Franklin drives Lamar's van.", "The chase ends around the rail yard."],
    path: [[837, 1548], [892, 1457], [941, 1264], [983, 1342], [1002, 1437], [932, 1487], [887, 1505]],
    aliases: ["chop", "chop mission"]
  },
  {
    id: "bury-the-hatchet", label: "Bury the Hatchet", full: "Bury the Hatchet", number: "03",
    region: "Rockford Hills → Sandy Shores Airfield → North Yankton",
    protagonist: "Michael & Trevor",
    vehicle: "Cuban 800",
    note: "Trevor steals Michael's car, races to Sandy Shores Airfield and flies north to dig up a grave. Michael takes the commercial flight route.",
    hints: ["The route leaves the map entirely.", "It splits into two protagonists' journeys.", "An old promise in North Yankton matters.", "A small plane returns to Sandy Shores."],
    path: [[745, 1295], [937, 1025], [1172, 776], [1225, 471], [1217, 20], [1210, 810]],
    aliases: ["bury the hatchet", "bury-the-hatchet", "bury the hatchet mission"]
  },
  {
    id: "caida-libre", label: "Caida Libre", full: "Caida Libre", number: "04",
    region: "Galileo Observatory → Great Chaparral → Senora Way",
    protagonist: "Michael & Trevor",
    vehicle: "Sanchez chasing a damaged Shamal",
    note: "Michael shoots a plane from the hills with a mounted rifle; Trevor chases the crippled aircraft across the county on a dirt bike.",
    hints: ["The route starts high above the city.", "A plane is brought down from the ground.", "The chase crosses Great Chaparral and Harmony.", "Trevor rides a Sanchez."],
    path: [[1004, 1213], [1052, 1164], [1130, 1112], [1175, 951], [1153, 888], [1214, 854]],
    aliases: ["caida libre", "caída libre", "caida libre mission"]
  },
  {
    id: "nervous-ron", label: "Nervous Ron", full: "Nervous Ron", number: "05",
    region: "Sandy Shores → offshore drop → McKenzie Field",
    protagonist: "Trevor & Ron",
    vehicle: "Cuban 800 planes",
    note: "Trevor and Ron clear out the Lost MC at the airfield, fly weapons out to boats at sea, then race back to McKenzie Field.",
    hints: ["Most of this route is flown.", "It begins at an airstrip in Blaine County.", "The cargo is destined for boats.", "Ron is Trevor's co-pilot."],
    path: [[1172, 776], [1203, 751], [1295, 627], [1234, 662], [1185, 820]],
    aliases: ["nervous ron", "nervous-ron", "nervous ron mission"]
  },
  {
    id: "derailed", label: "Derailed", full: "Derailed", number: "06",
    region: "Sandy Shores → Paleto Bay → Raton Canyon",
    protagonist: "Trevor & Michael",
    vehicle: "Sanchez, freight train & dinghy",
    note: "Trevor jumps a moving train east of Sandy Shores and drives it past Paleto Bay toward Raton Canyon, where Michael waits under the bridge.",
    hints: ["The route follows fixed tracks for part of the way.", "It starts near Trevor's trailer.", "A bridge and a river matter.", "The loot leaves by boat."],
    path: [[1191, 727], [1247, 677], [1077, 509], [963, 354], [738, 443], [773, 521]],
    aliases: ["derailed", "derailed mission"]
  },
  {
    id: "paleto-score-setup", label: "Paleto Score Setup", full: "Paleto Score Setup", number: "07",
    region: "Sandy Shores → Paleto Bay → back to the lab",
    protagonist: "Michael, Trevor & Lester",
    vehicle: "Car, then a Sovereign bike race",
    note: "The crew scopes out a bank in Paleto Bay, times the police response from a gas station, then Trevor races Michael back to the meth lab.",
    hints: ["A bank heist is being planned.", "The route goes north and comes straight back.", "Lester joins the reconnaissance.", "Trevor challenges Michael to a race home."],
    path: [[1191, 727], [1083, 588], [954, 282], [949, 355], [1210, 750]],
    aliases: ["paleto score setup", "paleto setup", "paleto-score-setup"]
  },
  {
    id: "architects-plans", label: "Architect's Plans", full: "Architect's Plans", number: "08",
    region: "Downtown construction site → Lester's garment factory",
    protagonist: "Franklin",
    vehicle: "On foot, then a fast getaway",
    note: "Franklin goes undercover at a construction site, steals the architect's briefcase and runs it back to Lester's garment factory.",
    hints: ["The whole trace stays inside the city.", "It begins at a work site.", "A briefcase is stolen.", "Franklin brings the plans back to Lester."],
    path: [[924, 1424], [929, 1448], [949, 1463]],
    aliases: ["architect's plans", "architects plans", "architect s plans", "architect's plan"]
  },
  {
    id: "repossession", label: "Repossession", full: "Repossession", number: "09",
    region: "Vespucci Beach → Strawberry car wash",
    protagonist: "Franklin & Lamar",
    vehicle: "Bagger bike / getaway car",
    note: "Franklin and Lamar hunt down a bike in Vespucci Beach, fight through the Vagos, and meet up again at a car wash in Strawberry.",
    hints: ["This is an early Franklin mission.", "It starts at the beach.", "Simeon wants a vehicle recovered.", "The pair regroup at a car wash."],
    path: [[665, 1562], [709, 1552], [783, 1541], [869, 1538]],
    aliases: ["repossession", "reposession", "the repossession"]
  }
];

/* ------------------------------------------------------------------ */
/* Radio data — GTA V stations and real tracks from their playlists   */
/* ------------------------------------------------------------------ */

const STATIONS = [
  {
    id: "nsp", label: "Non Stop Pop FM", full: "Non Stop Pop FM",
    logo: "assets/radio/non-stop-pop.png", color: "#ff69a9",
    genre: "Pop & dance", host: "Cara Delevingne",
    era: "80s, 90s and 2000s chart hits", home: "the Los Santos pop dial",
    note: "The big pop station in GTA V — chart hits, pop anthems and plenty of ads.",
    aliases: ["non stop pop", "non-stop-pop", "non stop pop fm", "nonstoppop", "nonstop pop fm", "nsp", "pop fm"]
  },
  {
    id: "rls", label: "Radio Los Santos", full: "Radio Los Santos",
    logo: "assets/radio/radio-los-santos.png", color: "#ff9155",
    genre: "Modern hip-hop", host: "Big Boy",
    era: "90s and 2000s West Coast rap", home: "the streets of Los Santos",
    note: "The home of modern rap in Los Santos, hosted by Big Boy.",
    aliases: ["radio los santos", "rls", "radio los santos fm", "radio ls"]
  },
  {
    id: "wcc", label: "West Coast Classics", full: "West Coast Classics",
    logo: "assets/radio/west-coast-classics.png", color: "#f0a63c",
    genre: "Classic West Coast hip-hop", host: "DJ Pooh",
    era: "early 90s G-funk", home: "the Los Santos old school",
    note: "DJ Pooh spins the classic West Coast hip-hop that built the genre.",
    aliases: ["west coast classics", "wcc", "westcoast classics", "west coast classic"]
  },
  {
    id: "chx", label: "Channel X", full: "Channel X",
    logo: "assets/radio/channel-x.png", color: "#ff5c5c",
    genre: "Punk rock", host: "Keith Morris", format: "hardcore and underground punk",
    era: "late 70s and early 80s punk", home: "the Los Santos underground",
    note: "Loud, fast and snarling — GTA V's dedicated punk rock station.",
    aliases: ["channel x", "channelx", "channel x punk", "chx"]
  },
  {
    id: "rebel", label: "Rebel Radio", full: "Rebel Radio",
    logo: "assets/radio/rebel-radio.png", color: "#d99b56",
    genre: "Country", host: "Jesco White",
    era: "country and Southern rock", home: "the Blaine County backroads",
    note: "Marshall Nash broadcasts country music from the hills of Blaine County.",
    aliases: ["rebel radio", "rebelradio", "rebel", "country radio"]
  },
  {
    id: "lsrr", label: "Los Santos Rock Radio", full: "Los Santos Rock Radio",
    logo: "assets/radio/los-santos-rock-radio.png", color: "#e0804f",
    genre: "Classic rock", host: "Kenny Loggins", format: "arena rock and power ballads",
    era: "70s and 80s rock", home: "the Los Santos classic rock dial",
    note: "Big riffs, big choruses and the classic rock hits of the 70s and 80s.",
    aliases: ["los santos rock radio", "ls rock radio", "lsrr", "rock radio", "los santos rock"]
  },
  {
    id: "vbr", label: "Vinewood Boulevard Radio", full: "Vinewood Boulevard Radio",
    logo: "assets/radio/vinewood-blvd-radio.png", color: "#ad8cf0",
    genre: "Indie & garage rock", host: "Nate Williams & Stephen Pope", format: "raw garage and indie rock",
    era: "2010s underground rock", home: "Vinewood Boulevard",
    note: "Guitar-driven indie and garage rock, straight out of Vinewood.",
    aliases: ["vinewood boulevard radio", "vinewood boulevard", "vbr", "vinewood radio", "boulevard radio"]
  },
  {
    id: "soulwax", label: "Soulwax FM", full: "Soulwax FM",
    logo: "assets/radio/soulwax-fm.png", color: "#6be0d0",
    genre: "Electronic remixes", host: "Soulwax (2manydjs)",
    era: "2000s and 2010s dance", home: "the Los Santos club scene",
    note: "The Belgian duo Soulwax remix their way through GTA V's dancefloor.",
    aliases: ["soulwax fm", "soulwax", "soulwaxfm", "2manydjs"]
  },
  {
    id: "blue", label: "The Blue Ark", full: "The Blue Ark",
    logo: "assets/radio/the-blue-ark.png", color: "#6fcf72",
    genre: "Reggae & dancehall", host: 'Lee "Scratch" Perry', format: "roots reggae and dancehall",
    era: "70s roots to 2010s dancehall", home: "Grapeseed and the county",
    note: "Reggae, dub and dancehall — the laid-back station of the Los Santos county side.",
    aliases: ["the blue ark", "blue ark", "blueark", "blue ark fm"]
  },
  {
    id: "worldwide", label: "Worldwide FM", full: "Worldwide FM",
    logo: "assets/radio/worldwide-fm.png", color: "#7fc4e8",
    genre: "World music", host: "Gilles Peterson", format: "global beats and eclectic imports",
    era: "2010s global sounds", home: "the Los Santos world beat",
    note: "An eclectic mix of music from around the world, hosted in-game by Gilles Peterson.",
    aliases: ["worldwide fm", "worldwidefm", "worldwide", "world wide fm"]
  },
  {
    id: "rmp", label: "Radio Mirror Park", full: "Radio Mirror Park",
    logo: "assets/radio/radio-mirror-park.png", color: "#a0a8ff",
    genre: "Indie & synth-pop", host: "Twin Shadow",
    era: "2010s chillwave and indie", home: "Mirror Park",
    note: "Dreamy synth-pop and indie, hosted by Twin Shadow out of Mirror Park.",
    aliases: ["radio mirror park", "mirror park", "rmp", "mirror park radio"]
  },
  {
    id: "space", label: "Space 103.2", full: "Space 103.2",
    logo: "assets/radio/space-103.png", color: "#f6c85f",
    genre: "Funk & soul", host: "Bootsy Collins", format: "70s funk and soul grooves",
    era: "70s and 80s funk", home: "the Los Santos funk dial",
    note: "A deep cut of funk, soul and boogie at 103.2 on the FM dial.",
    aliases: ["space 103.2", "space 103", "space103", "space fm", "space"]
  },
  {
    id: "lowdown", label: "The Lowdown 91.1", full: "The Lowdown 91.1",
    logo: "assets/radio/the-lowdown.png", color: "#e2a15c",
    genre: "Classic soul & funk", host: "Mama G (Pam Grier)",
    era: "60s and 70s soul", home: "Grapeseed",
    note: "Mama G serves up classic soul, funk and R&B: “The groove, the soul, the R&B. You dig?”",
    aliases: ["the lowdown", "lowdown", "lowdown 91.1", "the lowdown 91.1", "low down"]
  },
  {
    id: "eastlos", label: "East Los FM", full: "East Los FM",
    logo: "assets/radio/east-los-fm.png", color: "#e96b6b",
    genre: "Regional Mexican", host: "Don Cheto & Camilo Lara", format: "banda, norteño and ranchera",
    era: "2000s and 2010s regional Mexican", home: "East Los Santos",
    note: "The soundtrack of East Los Santos: banda, corridos and norteño.",
    aliases: ["east los fm", "east los", "eastlos fm", "east los angeles fm"]
  },
  {
    id: "flylo", label: "FlyLo FM", full: "FlyLo FM",
    logo: "assets/radio/flylo-fm.png", color: "#b18aff",
    genre: "Experimental hip-hop", host: "Flying Lotus",
    era: "2010s underground electronic", home: "the Los Santos after hours",
    note: "Flying Lotus curates the strangest, most experimental corner of the dial.",
    aliases: ["flylo fm", "flylo", "fly lo fm", "flying lotus fm"]
  }
];

const SONGS = [
  { title: "Alright", artist: "Jamiroquai", year: 1996, station: "nsp" },
  { title: "Gimme More", artist: "Britney Spears", year: 2007, station: "nsp" },
  { title: "Lady (Hear Me Tonight)", artist: "Modjo", year: 2000, station: "nsp" },
  { title: "West End Girls", artist: "Pet Shop Boys", year: 1985, station: "nsp" },
  { title: "Everything She Wants", artist: "Wham!", year: 1984, station: "nsp" },
  { title: "Hood Took Me Under", artist: "Compton's Most Wanted", year: 1990, station: "rls" },
  { title: "How I Could Just Kill a Man", artist: "Cypress Hill", year: 1991, station: "rls" },
  { title: "La Raza", artist: "Kid Frost", year: 1990, station: "rls" },
  { title: "The Ghetto", artist: "Too Short", year: 1990, station: "rls" },
  { title: "Gin and Juice", artist: "Snoop Dogg", year: 1993, station: "wcc" },
  { title: "Ambitionz Az a Ridah", artist: "2Pac", year: 1996, station: "wcc" },
  { title: "Gangsta Gangsta", artist: "N.W.A", year: 1988, station: "wcc" },
  { title: "C Walk", artist: "Kurupt", year: 1994, station: "wcc" },
  { title: "Lexicon Devil", artist: "The Germs", year: 1978, station: "chx" },
  { title: "Life of Crime", artist: "The Weirdos", year: 1977, station: "chx" },
  { title: "My War", artist: "Black Flag", year: 1984, station: "chx" },
  { title: "Blown Away", artist: "Youth Brigade", year: 1983, station: "chx" },
  { title: "Bulamatari", artist: "Taxi Drivers", year: 1979, station: "rebel" },
  { title: "Standing on My Own", artist: "Stikki Fingerz", year: 1977, station: "rebel" },
  { title: "Baker Street", artist: "Gerry Rafferty", year: 1978, station: "lsrr" },
  { title: "Higher Love", artist: "Steve Winwood", year: 1986, station: "lsrr" },
  { title: "Hollywood Nights", artist: "Bob Seger", year: 1978, station: "lsrr" },
  { title: "If You Leave Me Now", artist: "Chicago", year: 1976, station: "lsrr" },
  { title: "Black Grease", artist: "The Black Angels", year: 2006, station: "vbr" },
  { title: "Cocaine", artist: "FIDLAR", year: 2012, station: "vbr" },
  { title: "California Grrls", artist: "Shark?", year: 2012, station: "vbr" },
  { title: "Sleepwalker", artist: "Moon Duo", year: 2011, station: "vbr" },
  { title: "Gabriel (Soulwax Remix)", artist: "Joe Goddard feat. Valentina", year: 2012, station: "soulwax" },
  { title: "Tryouts", artist: "Zombie Nation", year: 2011, station: "soulwax" },
  { title: "Shockwave (Gesaffelstein Remix)", artist: "The Hacker", year: 2012, station: "soulwax" },
  { title: "Mingi", artist: "Mim Suleiman", year: 2011, station: "soulwax" },
  { title: "Money in My Pocket", artist: "Dennis Brown", year: 1972, station: "blue" },
  { title: "Night Nurse", artist: "Gregory Isaacs", year: 1982, station: "blue" },
  { title: "Kingston Be Wise", artist: "Protoje", year: 2011, station: "blue" },
  { title: "Nobody Move, Nobody Get Hurt", artist: "Yellowman", year: 1984, station: "blue" },
  { title: "Shark Week", artist: "Sinkane feat. Salvatore Principato", year: 2012, station: "worldwide" },
  { title: "Kool FM", artist: "Four Tet", year: 2012, station: "worldwide" },
  { title: "Street Life", artist: "Randy Crawford", year: 1979, station: "worldwide" },
  { title: "Numb", artist: "Portishead", year: 1994, station: "worldwide" },
  { title: "Boogie in Zero Gravity", artist: "Black Strobe", year: 2012, station: "rmp" },
  { title: "Psychic City", artist: "YACHT", year: 2009, station: "rmp" },
  { title: "Jasmine (Demo)", artist: "Jai Paul", year: 2011, station: "rmp" },
  { title: "So Many Details", artist: "Toro y Moi", year: 2012, station: "rmp" },
  { title: "Give It to Me Baby", artist: "Rick James", year: 1981, station: "space" },
  { title: "Heartbreaker", artist: "Zapp", year: 1980, station: "space" },
  { title: "Party All the Time", artist: "Eddie Murphy", year: 1985, station: "space" },
  { title: "Cutie Pie", artist: "One Way", year: 1979, station: "space" },
  { title: "Hercules", artist: "Aaron Neville", year: 1973, station: "lowdown" },
  { title: "California Soul", artist: "Marlena Shaw", year: 1969, station: "lowdown" },
  { title: "Cruisin'", artist: "Smokey Robinson", year: 1979, station: "lowdown" },
  { title: "O-o-h Child", artist: "The Five Stairsteps", year: 1970, station: "lowdown" },
  { title: "El Sonidito", artist: "Hechizeros Band", year: 2010, station: "eastlos" },
  { title: "Fresco", artist: "Milkman", year: 2012, station: "eastlos" },
  { title: "Pachuco", artist: "Maldita Vecindad", year: 1988, station: "eastlos" },
  { title: "Getting There", artist: "Flying Lotus feat. Niki Randa", year: 2010, station: "flylo" },
  { title: "Crystals", artist: "Clams Casino", year: 2011, station: "flylo" },
  { title: "100hm", artist: "Hudson Mohawke", year: 2011, station: "flylo" }
];

/* ------------------------------------------------------------------ */
/* Setup                                                              */
/* ------------------------------------------------------------------ */

/* Neutral one-line briefings for the mission files rounds. They describe the
   job without naming the game, protagonist, city, or mission title. */
const MISSION_BRIEFS = {
  "Give Me Liberty": "Drive a companion to a safehouse, change clothes, then reach a contact's club.",
  "Luigi's Girls": "Pick up a woman from a hospital and deliver her to the club.",
  "Pump-Action Pimp": "Track down and kill two armed pimps after collecting a pistol.",
  "The Fuzz Ball": "Race across the city to collect several women for a party.",
  "Mike Lips Last Lunch": "Plant a bomb in a target's car, then detonate it remotely.",
  "Farewell 'Chunky' Lee Chong": "Chase a fleeing target through the streets and eliminate him before he escapes.",
  "Van Heist": "Ram an armored van, steal it, and deliver it to a garage.",
  "Dead Skunk in the Trunk": "Drive a car containing a body to the crusher.",
  "The Getaway": "Pick up three robbers after a heist and drive them home.",
  "Triads and Tribulations": "Track down and kill three leaders of a rival gang.",
  "Blow Fish": "Drive a truck into a waterfront factory, then detonate the charges.",
  "Bomb Da Base: Act I": "Drive to a bomb shop to collect explosives for a raid.",
  "Bomb Da Base: Act II": "Sneak onto a cargo ship, plant charges, and escape.",
  "Last Requests": "Meet two companions at the waterfront and flee the district.",
  "Sayonara Salvatore": "Enter a club and shoot the crime boss inside.",
  "Paparazzi Purge": "Commandeer a police boat and chase down a journalist on the water.",
  "Payday For Ray": "Answer four payphone calls within a time limit, then deliver the cash.",
  "Two-Faced Tanner": "Follow a marked driver, wreck his car, then kill him.",
  "Grand Theft Auto": "Steal three sports cars and deliver them to a garage.",
  "Shima": "Collect three briefcases of cash while eliminating a hostile crew.",
  "Smack Down": "Hunt down and kill as many street dealers as possible.",
  "Silence the Sneak": "Burn a corrupt official's house, then finish him off.",
  "Evidence Dash": "Ram a van, gather scattered photographs, then torch the vehicle.",
  "Gone Fishing": "Use a police boat to hunt down and kill a traitor.",
  "Plaster Blaster": "Ram an ambulance and kill the surviving target inside.",
  "Liberator": "Enter a compound, rescue a captive, and return him to the client.",
  "Waka-Gashira Wipeout!": "Kill a crime boss using a rival crew's car, then abandon it.",
  "A Drop in the Ocean": "Collect six floating packages by boat and bring them ashore.",
  "Grand Theft Aero": "Clear the airfield, then collect hidden packages and return them to the client.",
  "Escort Service": "Drive alongside and protect an armored cash van under attack.",
  "Decoy": "Drive an armored van around town to draw attackers away.",
  "Marked Man": "Drive a contact to the airfield, then reach a safe garage.",
  "Espresso-2-Go!": "Destroy nine coffee kiosks scattered around the crowded city streets.",
  "S.A.M.": "Shoot down a small plane, then collect the dropped packages.",
  "The Exchange": "Rescue a captive from a gang hideout and kill the kidnapper.",
  "In the Beginning...": "Escape a betrayed drug deal and drive to a hotel.",
  "The Party": "Attend a yacht party, then escort a guest to a nightclub.",
  "Back Alley Brawl": "Kill a troublesome dealer, then visit a gun shop for supplies.",
  "Jury Fury": "Intimidate two jurors so a fraud trial ends favorably.",
  "Four Iron": "Disguise as a golfer and eliminate a rival at the country club.",
  "Demolition Man": "Fly a remote helicopter into a building and detonate the charges.",
  "Two Bit Hit": "Disguise as a gang member and shoot up a rival funeral.",
  "Treacherous Swine": "Chase an informant from his apartment and kill him.",
  "Mall Shootout": "Escape enemy agents at a mall, then chase and kill a traitor.",
  "Sir, Yes Sir!": "Steal a military tank and deliver it to a lockup quickly.",
  "All Hands on Deck!": "Fend off commandos attacking a yacht, then pursue them by boat.",
  "The Chase": "Pursue a skimming dealer to his hideout and confront him.",
  "Phnom Penh '86": "Fly a helicopter and gun down a dealer's crew, then recover cash.",
  "The Fastest Boat": "Break into a boatyard and steal a high-speed boat.",
  "Supply & Demand": "Beat rival buyers to a deal, then eliminate gunmen in a boat chase.",
  "Rub Out": "Infiltrate a mansion with an ally and kill the drug lord inside.",
  "Death Row": "Rescue a beaten ally from a junkyard and rush him to a hospital.",
  "Shakedown": "Intimidate mall shopkeepers into handing over protection money.",
  "Bar Brawl": "Drive a rival security crew out of a beachfront bar district.",
  "Cop Land": "Pose as officers, bomb a mall coffee shop, then evade the manhunt.",
  "Cap the Collector": "Track down mob collectors taxing businesses and eliminate each one.",
  "Keep Your Friends Close...": "Defend the mansion from a betrayal and kill the traitors.",
  "Big Smoke": "Reconnect with an old friend and drive to a memorial service.",
  "Sweet & Kendl": "Escape a drive-by after a tense family reunion by bicycle.",
  "Ryder": "Visit a barber and a pizzeria, then settle a dispute with a clerk.",
  "Home Invasion": "Burglarize a veteran's home for weapons and haul the crates away.",
  "Catalyst": "Fight off rivals at a train, then toss weapons crates to an ally.",
  "Robbing Uncle Sam": "Raid a military depot, load crates with a forklift, and flee the guards.",
  "Tagging Up Turf": "Cover rival graffiti with fresh tags across hostile blocks.",
  "Cleaning the Hood": "Clear street dealers from the area, then raid a nearby drug den.",
  "Drive-Thru": "Rush back from a meal to stop rivals reaching the neighborhood.",
  "Nines and AKs": "Visit an acquaintance for target practice with pistols and submachine guns.",
  "Sweet's Girl": "Rescue a trapped companion and his partner, then drive home under fire.",
  "Cesar Vialpando": "Compete in a lowrider bouncing contest to impress a skeptical acquaintance.",
  "Los Sepulcros": "Ambush a rival leader at a funeral and escape the cemetery.",
  "Reuniting the Families": "Fight through a hotel under police siege and escort allies out.",
  "The Green Sabre": "Witness a betrayal, then race to save an ally from an ambush.",
  "Grove 4 Life": "Retake neighborhood blocks from rival crews with a small group.",
  "Los Desperados": "Sweep through rival blocks with allies, clearing out entrenched gang members.",
  "End of the Line": "Storm a guarded tower, rescue an ally, and eliminate the main target.",
  "OG Loc": "Collect a friend from custody, hunt down a thief, and drop him at work.",
  "Running Dog": "A meeting turns violent; chase a fleeing rival on foot.",
  "Wrong Side of the Tracks": "Ride alongside a moving train while an ally shoots riders above.",
  "Just Business": "Fend off armed attackers inside an atrium, then escape through drains.",
  "High Stakes, Low Rider": "Race customized cars through checkpoints against rivals for a cash prize.",
  "Wu Zi Mu": "Win a countryside street race to earn a new partner's trust.",
  "Pier 69": "Snipe rooftop guards, clear the pier, then chase a traitor by boat.",
  "Life's a Beach": "Steal a sound system van from a beach party.",
  "Madd Dogg's Rhymes": "Sneak into a mansion and steal a hidden rhyme book.",
  "House Party": "Defend the neighborhood from a gang assault during a party.",
  "Burning Desire": "Torch a rival's house and carry a trapped woman to safety.",
  "Badlands": "Track down a protected witness in the hills and photograph the proof.",
  "555 We Tip": "Plant drugs in an official's car while posing as a valet.",
  "Local Liquor Store": "After a store robbery, chase fleeing thieves to recover the cash.",
  "Body Harvest": "Take a combine harvester from a guarded farm and deliver it.",
  "Black Project": "Infiltrate a restricted base and steal an experimental jetpack underground.",
  "Green Goo": "Use a jetpack to snatch a sealed vial from a military train.",
  "Ice Cold Killa": "Sneak into a nightclub, eliminate the owner, and seize his phone.",
  "Outrider": "Clear roadblocks so a loaded van reaches the processing site.",
  "Yay Ka-Boom-Boom": "Drive a bomb-laden car into a drug factory and flee before detonation.",
  "Vertical Bird": "Steal a vertical-takeoff jet from a carrier and destroy enemy vessels.",
  "Home Coming": "Collect an ally from custody and reclaim the home street from rivals.",
  "A Home in the Hills": "Parachute onto a mansion, clear its occupants, and eliminate their leader.",
  "Breaking the Bank at Caligula's": "Disguise as staff, crack a casino vault, and escape over rooftops.",
  "Saint Mark's Bistro": "Fly to a distant city and kill a rival boss in a restaurant.",
  "Freefall": "Catch a plane in midair, clear its cabin, and land safely.",
  "Cut Throat Business": "Crash a rival's video shoot and chase him across water and streets.",
  "The Cousins Bellic": "After arriving, a newcomer meets relatives and begins taking small jobs.",
  "It's Your Call": "A quick favor becomes a risky errand for a shady acquaintance.",
  "Three's a Crowd": "A driver collects two passengers and navigates a busy city route.",
  "Bleed Out": "A rescue mission frees a debtor from brutal collectors.",
  "Jamaican Heat": "An operative guards a clandestine meeting between two armed associates.",
  "Bull in a China Shop": "An enforcer collects protection money from a reluctant shopkeeper.",
  "Hung Out to Dry": "A second collection goes violently wrong for a loan shark.",
  "Clean Getaway": "A debtor's car is seized and delivered to a creditor.",
  "Concrete Jungle": "An acquaintance asks for backup against rival street dealers.",
  "Uncle Vlad": "A betrayal surfaces, leading to a violent confrontation with a creditor.",
  "Do You Have Protection?": "Two enforcers collect overdue payments from an unwilling producer.",
  "Final Destination": "A targeted pursuit ends with a crime boss's son eliminated.",
  "No Love Lost": "A hired killer eliminates a biker tied to a boss's wife.",
  "Rigged to Blow": "A bomb-laden truck is delivered to destroy a rival's garage.",
  "The Master and the Molotov": "A hitman eliminates an erratic boss and disposes of the body.",
  "Russian Revolution": "An ally shadows a tense exchange that erupts into a shootout.",
  "Roman's Sorrow": "A fire destroys the business, forcing a hurried relocation across town.",
  "Escuela of the Streets": "A self-styled reformer enlists help confronting troublesome locals on the streets.",
  "The Puerto Rican Connection": "A reformer targets former friends who mocked his public campaign.",
  "The Snow Storm": "A dealer's stolen shipment is tracked down and seized from a courier.",
  "Have a Heart": "A paranoid client's fears send an enforcer after an imagined pursuer.",
  "Harboring a Grudge": "A crew hijacks a shipment of contraband from a smuggling network.",
  "Waste Not Want Knots": "Gunmen raid a rival warehouse and eliminate the workers inside.",
  "Three Leaf Clover": "A crew executes a brazen bank robbery and fights through a police siege.",
  "Final Interview": "A contact arranges a meeting that becomes another discreet favor.",
  "Holland Nights": "A reluctant favor sends an operative trailing a target through the night.",
  "Deconstruction for Beginners": "A crew storms a construction site to reclaim disputed property.",
  "Wrong is Right": "A shadowy agency offers protection in return for discreet fieldwork.",
  "Portrait of a Killer": "An operative eliminates a financier linked to extremist activity.",
  "Hostile Negotiation": "A rescue mission tracks a kidnapped relative to a guarded warehouse.",
  "The Holland Play": "A loyalty test forces a choice between two rival associates.",
  "I Need Your Clothes, Your Boots, and Your Motorcycle": "A thief lifts a bike and provokes a clash between two crews.",
  "A Long Way to Fall": "A pursuit across rooftops ends with a target's fatal fall.",
  "Museum Piece": "A diamond sale at a museum erupts into a shootout.",
  "No Way on the Subway": "An operative chases bikers holding a stolen shipment through the transit system.",
  "Weekend at Florian's": "A clue leads to a wartime acquaintance living under a new identity.",
  "To Live and Die in Alderney": "A crew attempts to unload a hijacked shipment at a remote house.",
  "Diamonds Are a Girl's Best Friend": "A seller delivers stolen gems to a buyer, but the exchange turns deadly.",
  "That Special Someone": "A long hunt ends with a confrontation and a final act of vengeance.",
  "Three's Company": "Two allies are pressed into a covert operation for federal agents.",
  "Franklin and Lamar": "Two friends repossess a pair of cars for a shady dealer.",
  "Marriage Counseling": "A strained household prompts an operative to confront a family problem.",
  "Daddy's Little Girl": "A father and son outing spirals into a messy, ill-advised adventure.",
  "The Long Stretch": "A welcome-back ride turns into a violent neighborhood drive-by.",
  "Casing the Jewel Store": "A pair scouts a jewelry shop before planning a major theft.",
  "The Jewel Store Job": "A crew executes a store heist and escapes through city streets.",
  "Mr. Philips": "A territorial dispute leads to a showdown with a biker gang.",
  "Trevor Philips Industries": "An improvised lab is defended against a rival gang's attack.",
  "Nervous Ron": "Two operatives hijack a weapons shipment from an unsuspecting courier.",
  "Crystal Maze": "A rival operation is dismantled through sabotage and forced elimination.",
  "Friends Reunited": "An old associate journeys to the city to reconnect with a former partner.",
  "Fame or Shame": "A staged talent show becomes an awkward family rescue mission.",
  "By the Book": "Two operatives stalk a target for a federal investigation.",
  "Hood Safari": "A neighborhood tour turns tense when an outsider visits a rough district.",
  "Did Somebody Say Yoga?": "A stressed-out man tries yoga to calm his chaotic household.",
  "Scouting the Port": "An operative visits the docks seeking a new source of work.",
  "The Merryweather Heist": "A crew steals a prototype from a heavily guarded offshore vessel.",
  "Blitz Play": "A crew ambushes an armored car and escapes with the cash.",
  "I Fought the Law...": "Two high-end cars are stolen from a wealthy client's collection.",
  "The Wrap Up": "A tense meeting settles scores between an operative and his handlers.",
  "Mr. Richards": "An operative takes a chaotic first job in film production.",
  "The Ballad of Rocco": "A film producer's missing animal is tracked down and recovered.",
  "Caida Libre": "Two operatives fly into hostile territory to repay a crime boss.",
  "Fresh Meat": "A family crisis erupts, leaving an operative alone in a wrecked home.",
  "Architect's Plans": "A plan is stolen from an architect to prepare an infiltration.",
  "Lamar Down": "A rescue mission extracts a friend from a hostile gang's block.",
  "The Paleto Score": "A heavily armed crew robs a small-town bank and fights a siege.",
  "The Bureau Raid": "An operative infiltrates a federal office to steal sensitive files.",
  "The Big Score": "A crew executes a massive gold heist and escapes with the haul.",
  "The Civil Border Patrol": "Two vigilantes detain suspects, drawing an operative into their crusade.",
  "Something Sensible": "A final choice leads to the elimination of one accomplice.",
  "The Third Way": "A final stand unites former allies against their powerful enemies.",
  "Exodus in America": "Arrive by train and begin the search for an old ally.",
  "New Friends, Old Problems": "Help a rancher clear hostile pests from the surrounding property.",
  "Obstacles in Our Path": "Race horses across the ranch to prove riding skill.",
  "This Is Armadillo, USA": "Escort a wagon into town to buy needed medical supplies.",
  "Political Realities in Armadillo": "Help the local lawman rescue a kidnapped town resident.",
  "Women and Cattle": "Herd cattle from the pens out to open pasture.",
  "Wild Horses, Tamed Passions": "Track, lasso, and break wild horses for the ranch.",
  "A Tempest Looms": "Round up stray cattle and drive them home before the storm.",
  "Old Swindler Blues": "Escort a wounded salesman to town while fighting off ambushers.",
  "Spare the Rod, Spoil the Bandit": "Raid a farmhouse to eliminate bandits and rescue hostages.",
  "The Burning": "Rush into a burning barn to save trapped horses.",
  "Hanging Bonnie MacFarlane": "Storm a ghost town to save a rancher from execution.",
  "The Assault on Fort Mercer": "Use a hidden machine gun to attack a fortified gang hideout.",
  "Exhuming and Other Fine Hobbies": "Help a grave robber recover a stolen treasure map.",
  "Let the Dead Bury Their Dead": "Fight treasure hunters to claim a buried stash in an abandoned mansion.",
  "A Frenchman, a Welshman and an Irishman": "Rescue a drunken contact and interrogate him about a weapon.",
  "Man Is Born Unto Trouble": "Fight through a mine to recover a powerful mounted gun.",
  "The Gunslinger's Tragedy": "Train with a legendary marksman and stop a bank wagon robbery.",
  "Landon Ricketts Rides Again": "Help an aging gunslinger rescue prisoners from a military wagon.",
  "My Sister's Keeper": "Escort a young woman safely past soldiers to a waiting coach.",
  "The Great Mexican Train Robbery": "Hijack a military train to steal supplies for the rebels.",
  "The Gates of El Presidio": "Storm a fortified prison to capture a former gang member.",
  "An Appointed Time": "Lead a rebel assault to overthrow a corrupt military commander.",
  "And You Will Know the Truth": "Ride with agents on an armored assault against a gang hideout.",
  "The Last Enemy That Shall Be Destroyed": "Defend the family ranch against a final government attack.",
  "Remember My Family": "Track down the official responsible for the attack on the family.",
  "Outlaws from the West": "Raid a homestead during a blizzard to find supplies and shelter.",
  "Enter, Pursued by a Memory": "Track a missing companion through the snow and rescue him from wolves.",
  "The Aftermath of Genesis": "Hunt deer in the mountains to feed the starving camp.",
  "Who the Hell Is Leviticus Cornwall?": "Rob a private train to seize valuables from a wealthy magnate.",
  "Eastward Bound": "Leave the mountains and travel to a new camp location.",
  "Polite Society, Valentine Style": "Escort companions into town and deal with trouble at the saloon.",
  "Americans at Rest": "Intervene in a chaotic bar brawl and fight off local aggressors.",
  "Exit Pursued by a Bruised Ego": "Track and hunt a massive bear in the wilderness.",
  "Paying a Social Call": "Interrogate a captive and raid a rival gang's cabin hideout.",
  "The Spines of America": "Steal a stagecoach from a farmhouse to prove value to a fence.",
  "The Sheep and the Goats": "Rustle sheep and drive the herd to auction in town.",
  "An American Pastoral Scene": "Rob a bank stagecoach after ambushing it on the road.",
  "A Strange Kindness": "Move the camp to a safer location after rising local pressure.",
  "The New South": "Go fishing with gang leaders and scout opportunities in a new region.",
  "American Distillation": "Raid a moonshine operation with local deputies and steal the product.",
  "An Honest Mistake": "Rob a payroll wagon, then fight through pursuing lawmen.",
  "Advertising, the New American Art": "Distribute stolen moonshine in a saloon to sabotage rival producers.",
  "Magicians for Sport": "Track down a missing associate and investigate a suspicious bounty operation.",
  "Horse Flesh for Dinner": "Sneak into a rival estate and steal prized horses.",
  "The Fine Joys of Tobacco": "Sell moonshine to guards, then burn valuable tobacco fields.",
  "Blessed are the Peacemakers": "Escape captivity and fight through hostile territory to survive.",
  "Sodom? Back to Gomorrah": "Rob a town bank while accomplices create a diversion.",
  "Friends in Very Low Places": "Help rob a stagecoach by manipulating a reluctant postal worker.",
  "A Short Walk in a Pretty Town": "Walk into an ambush during a supposed meeting and fight free.",
  "Blood Feuds, Ancient and Modern": "Assault a rival family's manor to rescue a kidnapped child.",
  "The Battle of Shady Belle": "Clear hostile occupiers from a mansion to secure a new hideout.",
  "The Joys of Civilization": "Explore a bustling city while searching for information on a crime boss.",
  "Angelo Bronte, A Man of Honor": "Clear a graveyard of enemies to secure a child's return.",
  "No, No and Thrice, No": "Storm a gang hideout to rescue a kidnapped camp member.",
  "The Gilded Cage": "Attend a mayor's party to gather information and steal important documents.",
  "A Fine Night of Debauchery": "Infiltrate a riverboat card game and rob the high-stakes winnings.",
  "Horsemen, Apocalypses": "Defend the camp from a sudden and brutal enemy attack.",
  "Urban Pleasures": "Rob a trolley station and escape through the city streets.",
  "Banking, The Old American Art": "Rob a major city bank during a daring daylight heist.",
  "Revenge is a Dish Best Eaten": "Assault a crime boss's mansion and exact violent revenge.",
  "A Kind and Benevolent Despot": "Infiltrate a guarded compound to rescue an imprisoned gang member.",
  "Savagery Unleashed": "Fight through enemy guards to rescue captive workers on a remote island.",
  "Hell Hath No Fury": "Defend a fortress and sabotage enemy artillery to secure escape.",
  "That's Murfree Country": "Scout a cave hideout and clear out dangerous local outlaws.",
  "A Fork in the Road": "Visit a doctor and receive a devastating medical diagnosis.",
  "Visiting Hours": "Infiltrate a prison island to break a captured ally free.",
  "Just a Social Call": "Confront a powerful industrialist and provoke a deadly shootout.",
  "The Bridge to Nowhere": "Plant dynamite on a bridge to disrupt military transportation.",
  "My Last Boy": "Join an ally's assault on a military operation for revenge.",
  "Our Best Selves": "Rob an army payroll train as the gang's final big job.",
  "Goodbye, Dear Friend": "Attend a public execution and help a friend settle old scores.",
  "American Venom": "Track down a traitorous former ally and bring him to justice.",
  "Welcome to Bullworth": "Report to the principal, face a school thug, change clothes, and drink from a machine.",
  "This Is Your School": "Tour the campus, open a locker, retrieve sweets, and attend class.",
  "The Setup": "Chase the prankster who attacked the student, defeat him, and seize the slingshot.",
  "Slingshot": "Practice breaking windows, then ambush athletes from a tree with careful shots.",
  "Save Algie": "Escort a nervous classmate between campus buildings while fending off bullies.",
  "A Little Help": "Retrieve a homeless man's radio near an abandoned bus outside town.",
  "Defend Bucky": "Protect a bespectacled classmate from attackers near the workshop and earn a skateboard.",
  "That Bitch": "Break into a locker, plant a stink bomb, and recover lab notes.",
  "The Candidate": "Guard a student's speech by shooting troublemakers with a slingshot from nearby.",
  "Halloween": "Complete five costume pranks around the campus for a mischievous classmate.",
  "The Big Prank": "Bait a dog, protect a friend, leave a burning bag, and trigger alarms.",
  "Help Gary": "Follow a classmate, fight attackers, then navigate a basement using switches.",
  "Russell in the Hole": "Defeat an enormous gang leader inside a pit while classmates watch.",
  "Last Minute Shopping": "Collect meat, a razor, and clothes around town, then return to the cook.",
  "Hattrick vs. Galloway": "Find three hidden bottles around the school and deliver them to a teacher.",
  "Movie Tickets": "Clear a theater line peacefully so a pampered classmate gets front-row seats.",
  "Carnival Date": "Bring flowers, meet a classmate at the carnival, win tickets, and claim a prize.",
  "Prep Challenge": "Defeat three wealthy students in an organized boxing tournament at the club.",
  "The Eggs": "Buy eggs, enter a rival's yard, retrieve a key, and flee attackers.",
  "Race the Vale": "Win a bicycle race through nearby streets against local riders.",
  "Beach Rumble": "Recover a stolen trophy from wealthy students on the beach by fighting them.",
  "Tad's House": "Throw eggs through open windows, evade residents, and escape the yard.",
  "Boxing Challenge": "Defeat a boxer in the club ring and improve fighting ability.",
  "Dishonorable Fight": "Fight through attendants and defeat an arrogant boxing champion in the club.",
  "Christmas Is Here": "Visit the principal's office and collect a holiday sweater sent from home.",
  "Jealous Johnny": "Photograph a classmate's romantic outings and return the evidence to a jealous peer.",
  "Bait": "Provoke a cyclist, lure him to a bike park, and join the ambush.",
  "Tagging": "Spray graffiti markings across neighborhood rooftops and walls without getting caught.",
  "Wrong Part of Town": "Rescue a timid classmate, then flee pursuers while riding bicycles back to school.",
  "Lola's Race": "Race a classmate on bicycles through the neighborhood and finish first.",
  "The Tenements": "Enter a rundown building, recover scattered belongings, defeat a guard, and leave.",
  "The Rumble": "Follow a cyclist into an alley, defeat attackers, and confront the gang leader.",
  "Fighting Johnny Vincent": "Clear attackers, disable the leader's bike with a magnet, then defeat him.",
  "Stronghold Assault": "Find the bookish leader, disable a transformer, and blast open the observatory.",
  "Nerd Boss Fight": "Destroy power generators while evading cannon fire, then bring down the leader.",
  "Funhouse Fun": "Navigate a funhouse, rescue trapped classmates, and guide them safely outside.",
  "Paparazzi": "Take three embarrassing photos of a cheerleader and return them discreetly.",
  "Defender of the Castle": "Repel attackers at barricades, then man a cannon to guard the observatory.",
  "Discretion Assured": "Cover posters around campus and town to protect a cheerleader's reputation.",
  "Nice Outfit": "Provoke and defeat a mascot, then take its costume for yourself.",
  "The Big Game": "Sabotage the opposing team's equipment and scoreboard before the crucial match.",
  "Jock Boss Fight": "Dodge explosive balls, throw them back, and knock out the defending athletes.",
  "Making a Mark": "Climb the municipal building, spray a large tag, and photograph it from street level.",
  "Rats in the Library": "Clear twenty rats from the library before the timer expires.",
  "The Gym is Burning": "Extinguish gym fires, free trapped students, and chase the culprit.",
  "Finding Johnny Vincent": "Sneak into an asylum, free a captive, and escape through a hidden exit.",
  "Revenge on Mr. Burton": "Gather tools, wreck outdoor toilets, and ram one downhill with a mower.",
  "Preppies Vandalized": "Sneak into warehouses, photograph suspicious crates and trophies, then avoid detection.",
  "Go See The Principal": "Report to the principal's office and face expulsion from the school.",
  "Busting In, Part I": "Visit a large ally, mount a scooter, and follow him through traffic.",
  "Busting In, Part II": "Restore power, navigate industrial buildings, and reach the chemical plant entrance.",
  "Showdown at the Plant": "Navigate pipes inside a chemical plant and defeat its leader in combat.",
  "Complete Mayhem": "Rescue an ally and defeat four gang leaders during a school-wide riot.",
  "Final Showdown": "Chase a rival up scaffolding, dodge hazards, and confront him above the school.",
  "The Diary": "Sneak into the school at night and retrieve a diary from the staff room.",
  "Panty Raid": "Enter the girls' dorm at night, collect laundry, and escape the supervisor.",
  "Weed Killer": "Disguise yourself, enter a mansion garden, and destroy a rare plant.",
  "Glass House": "Follow a teacher home, sneak onto his property, and vandalize the house.",
  "Cook's Crush": "Gather perfume, sweets, and pills so a cafeteria worker can prepare.",
  "Cook's Date": "Guard a dinner date from hecklers using slingshot shots from a tree.",
  "Galloway Away": "Sneak through an asylum and disable a statue's power before rescuing a teacher.",
  "Here's to you Ms. Philips": "Bring requested items to a teacher and witness an unexpected romantic meeting.",
  "Jocks Challenge": "Win a dodgeball match against athletes to unlock their clubhouse.",
  "Cheating Time": "Photograph test-selling deals around campus and give the evidence to a teacher.",
  "Smash It Up": "Compete to destroy more warehouse inventory than a companion before time runs out.",
  "Townie Challenge": "Clear a hideout of six locals to claim it as a safehouse.",
  "Mailbox Armageddon": "Smash twenty mailboxes along residential streets before the deadline expires.",
  "The Collector": "Steal three bicycles for a companion, then retrieve each after they are taken."
};
const FALLBACK_BRIEF = "A routine job turns into a scramble to escape the consequences.";

const MISSIONS = Object.entries(MISSIONS_BY_GAME).flatMap(([id, titles]) =>
  titles.map(title => ({ title, id, brief: MISSION_BRIEFS[title] || FALLBACK_BRIEF }))
);

const gameById = new Map(GAMES.map(game => [game.id, game]));
const stationById = new Map(STATIONS.map(station => [station.id, station]));
const routeById = new Map(ROUTES.map(route => [route.id, route]));

function normalize(value) {
  return String(value).toLowerCase().trim().replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}

function buildAliasMap(items) {
  const map = new Map();
  items.forEach(item => {
    [item.id, item.label, item.full, ...(item.aliases || [])].forEach(alias => {
      map.set(normalize(alias), item.id);
    });
  });
  return map;
}

const gameAliases = buildAliasMap(GAMES);
const stationAliases = buildAliasMap(STATIONS);
const routeAliases = buildAliasMap(ROUTES);

const defaultStats = () => ({
  played: 0,
  solved: 0,
  streak: 0,
  best: 0,
  points: 0,
  history: [],
  lastMode: "mission",
  caseNo: 0
});

function loadStats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultStats();
    const parsed = JSON.parse(raw);
    return {
      ...defaultStats(),
      ...parsed,
      history: Array.isArray(parsed.history) ? parsed.history : []
    };
  } catch (error) {
    return defaultStats();
  }
}

function saveStats() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch (error) {
    /* Storage can be blocked (private mode, file:// restrictions). Play on. */
  }
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

let stats = loadStats();
let activeMode = MODES[stats.lastMode] ? stats.lastMode : "mission";
let queue = { mission: [], radio: [], map: [] };
let lastTitle = { mission: null, radio: null, fake: null, map: null };
let lastMixMode = null;
let round = null;
let lastPoints = 0;

const MAP_SIZE = 1920;
const MAP_MIN_ZOOM = 1;
const MAP_MAX_ZOOM = 4;
const mapView = { scale: 1, x: 0, y: 0, pointers: new Map(), pinchDistance: 0 };

const el = {
  caseNumber: document.getElementById("caseNumber"),
  caseSource: document.getElementById("caseSource"),
  heroTitle: document.getElementById("heroTitle"),
  heroLede: document.getElementById("heroLede"),
  missionCard: document.getElementById("missionCard"),
  cardKind: document.getElementById("cardKind"),
  cardStatus: document.getElementById("cardStatus"),
  wave: document.getElementById("wave"),
  missionTitle: document.getElementById("missionTitle"),
  artistLine: document.getElementById("artistLine"),
  missionBrief: document.getElementById("missionBrief"),
  fakeBoard: document.getElementById("fakeBoard"),
  fakeOptions: document.getElementById("fakeOptions"),
  fakeNote: document.getElementById("fakeNote"),
  mapBoard: document.getElementById("mapBoard"),
  mapViewport: document.getElementById("mapViewport"),
  mapSvg: document.getElementById("mapSvg"),
  mapZoomLayer: document.getElementById("mapZoomLayer"),
  mapZoomIn: document.getElementById("mapZoomIn"),
  mapZoomOut: document.getElementById("mapZoomOut"),
  mapZoomReset: document.getElementById("mapZoomReset"),
  mapZoomLevel: document.getElementById("mapZoomLevel"),
  mapRouteLayer: document.getElementById("mapRouteLayer"),
  livesRow: document.getElementById("livesRow"),
  lives: document.getElementById("lives"),
  hintBox: document.getElementById("hintBox"),
  hintList: document.getElementById("hintList"),
  result: document.getElementById("result"),
  resultLogo: document.getElementById("resultLogo"),
  resultKicker: document.getElementById("resultKicker"),
  resultGame: document.getElementById("resultGame"),
  resultMeta: document.getElementById("resultMeta"),
  resultNote: document.getElementById("resultNote"),
  nextBtn: document.getElementById("nextBtn"),
  nextText: document.getElementById("nextText"),
  controlsCard: document.getElementById("controlsCard"),
  guessForm: document.getElementById("guessForm"),
  guessInput: document.getElementById("guessInput"),
  guessBtn: document.getElementById("guessBtn"),
  inputLabel: document.getElementById("inputLabel"),
  guessList: document.getElementById("gameList"),
  quickLabel: document.getElementById("quickLabel"),
  quickHead: document.getElementById("quickHead"),
  feedback: document.getElementById("feedback"),
  quickGrid: document.getElementById("quickGrid"),
  guessLog: document.getElementById("guessLog"),
  logCount: document.getElementById("logCount"),
  logStatus: document.getElementById("logStatus"),
  skipBtn: document.getElementById("skipBtn"),
  skipText: document.getElementById("skipText"),
  resetBtn: document.getElementById("resetBtn"),
  historySection: document.getElementById("historySection"),
  historyList: document.getElementById("historyList"),
  howBtn: document.getElementById("howBtn"),
  closeDialog: document.getElementById("closeDialog"),
  howDialog: document.getElementById("howDialog")
};

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

function config() {
  return MODES[round ? round.mode : activeMode];
}

function options() {
  if (round.mode === "radio") return STATIONS;
  if (round.mode === "map") return ROUTES;
  return GAMES;
}

function entityById(id) {
  if (round.mode === "radio") return stationById.get(id);
  if (round.mode === "map") return routeById.get(id);
  return gameById.get(id);
}

function answer() {
  return entityById(round.answerId);
}

function answerLabel() {
  return answer().label;
}

function hintsFor(entity) {
  if (round.mode === "map") {
    return entity.hints || [
      `Region: ${entity.region}.`,
      `Playable: ${entity.protagonist}.`,
      `Transport: ${entity.vehicle}.`
    ];
  }
  if (round.mode === "radio") {
    return [
      `Genre: ${entity.genre}.`,
      entity.host ? `Host: ${entity.host}.` : `Format: ${entity.format}.`,
      `Era: ${entity.era}.`,
      `Home: ${entity.home}.`
    ];
  }
  return [
    `Franchise: ${entity.franchise}.`,
    `Era: ${entity.era}.`,
    `Setting: ${entity.setting}.`,
    `Protagonist: ${entity.protagonist}.`
  ];
}

function logoImage(src, className, altText = "") {
  const img = document.createElement("img");
  img.className = className;
  img.src = src;
  img.alt = altText;
  img.loading = "lazy";
  img.addEventListener("error", () => img.remove());
  return img;
}

function svgNode(tag, attributes = {}, text = "") {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
  if (text) node.textContent = text;
  return node;
}

function routeMarker(x, y, kind, text) {
  const group = svgNode("g", { class: `map-marker ${kind}` });
  group.appendChild(svgNode("circle", { cx: x, cy: y, r: 22.5 }));
  group.appendChild(svgNode("circle", { cx: x, cy: y, r: 7.5 }));
  const leftSide = x > 1480;
  group.appendChild(svgNode("text", {
    x: leftSide ? x - 36 : x + 36,
    y: y + 10.5,
    "text-anchor": leftSide ? "end" : "start"
  }, text));
  return group;
}

function renderRoute(route) {
  const layer = el.mapRouteLayer;
  layer.replaceChildren();

  const points = route.path.map(([x, y]) => `${x},${y}`).join(" ");
  layer.appendChild(svgNode("polyline", { points, class: "map-route-glow" }));
  layer.appendChild(svgNode("polyline", { points, class: "map-route-line" }));

  const [startX, startY] = route.path[0];
  const endPoint = route.path[route.path.length - 1];
  layer.appendChild(routeMarker(startX, startY, "start", "START"));
  layer.appendChild(routeMarker(endPoint[0], endPoint[1], "end", "END"));
}

function viewBoxPoint(clientX, clientY) {
  const matrix = el.mapSvg.getScreenCTM();
  if (!matrix) return { x: MAP_SIZE / 2, y: MAP_SIZE / 2 };
  const point = el.mapSvg.createSVGPoint();
  point.x = clientX;
  point.y = clientY;
  return point.matrixTransform(matrix.inverse());
}

function clampMapPan(value, scale) {
  const min = MAP_SIZE * (1 - scale);
  return Math.max(min, Math.min(0, value));
}

function applyMapView() {
  el.mapZoomLayer.setAttribute("transform", `translate(${mapView.x} ${mapView.y}) scale(${mapView.scale})`);
  el.mapZoomLevel.textContent = `${Math.round(mapView.scale * 100)}%`;
  el.mapZoomIn.disabled = mapView.scale >= MAP_MAX_ZOOM - 0.001;
  el.mapZoomOut.disabled = mapView.scale <= MAP_MIN_ZOOM + 0.001;
  el.mapViewport.classList.toggle("zoomed", mapView.scale > MAP_MIN_ZOOM + 0.001);
}

function resetMapView() {
  mapView.scale = 1;
  mapView.x = 0;
  mapView.y = 0;
  mapView.pointers.clear();
  mapView.pinchDistance = 0;
  applyMapView();
}

function panMap(dx, dy) {
  if (!dx && !dy) return;
  mapView.x = clampMapPan(mapView.x + dx, mapView.scale);
  mapView.y = clampMapPan(mapView.y + dy, mapView.scale);
  applyMapView();
}

function zoomMap(factor, clientX, clientY) {
  const oldScale = mapView.scale;
  const nextScale = Math.max(MAP_MIN_ZOOM, Math.min(MAP_MAX_ZOOM, oldScale * factor));
  if (Math.abs(nextScale - oldScale) < 0.0001) return;

  const focus = viewBoxPoint(clientX, clientY);
  const contentX = (focus.x - mapView.x) / oldScale;
  const contentY = (focus.y - mapView.y) / oldScale;

  mapView.scale = nextScale;
  mapView.x = clampMapPan(focus.x - contentX * nextScale, nextScale);
  mapView.y = clampMapPan(focus.y - contentY * nextScale, nextScale);
  applyMapView();
}

function zoomMapFromCenter(factor) {
  const rect = el.mapSvg.getBoundingClientRect();
  zoomMap(factor, rect.left + rect.width / 2, rect.top + rect.height / 2);
}

function trackedPointers() {
  return [...mapView.pointers.values()].slice(0, 2);
}

function pointerDistance(a, b) {
  return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
}

function pointerMidpoint(a, b) {
  return {
    clientX: (a.clientX + b.clientX) / 2,
    clientY: (a.clientY + b.clientY) / 2
  };
}

function handleMapPointerDown(event) {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  try {
    el.mapSvg.setPointerCapture(event.pointerId);
  } catch (error) {
    /* Synthetic pointers may not support capture; panning still works. */
  }
  mapView.pointers.set(event.pointerId, { clientX: event.clientX, clientY: event.clientY });
  if (mapView.pointers.size === 2) {
    const [a, b] = trackedPointers();
    mapView.pinchDistance = pointerDistance(a, b);
  }
}

function handleMapPointerMove(event) {
  if (!mapView.pointers.has(event.pointerId)) return;
  const previous = mapView.pointers.get(event.pointerId);
  const current = { clientX: event.clientX, clientY: event.clientY };

  if (mapView.pointers.size < 2) {
    const before = viewBoxPoint(previous.clientX, previous.clientY);
    const after = viewBoxPoint(current.clientX, current.clientY);
    panMap(after.x - before.x, after.y - before.y);
    mapView.pointers.set(event.pointerId, current);
    return;
  }

  const [prevA, prevB] = trackedPointers();
  const startDistance = mapView.pinchDistance || pointerDistance(prevA, prevB);
  const startMidClient = pointerMidpoint(prevA, prevB);
  const startMid = viewBoxPoint(startMidClient.clientX, startMidClient.clientY);

  mapView.pointers.set(event.pointerId, current);
  const [nextA, nextB] = trackedPointers();
  const nextDistance = pointerDistance(nextA, nextB);
  const nextMidClient = pointerMidpoint(nextA, nextB);
  const nextMid = viewBoxPoint(nextMidClient.clientX, nextMidClient.clientY);

  panMap(nextMid.x - startMid.x, nextMid.y - startMid.y);
  if (startDistance > 0 && nextDistance > 0) {
    zoomMap(nextDistance / startDistance, nextMidClient.clientX, nextMidClient.clientY);
  }
  mapView.pinchDistance = nextDistance;
}

function handleMapPointerEnd(event) {
  if (!mapView.pointers.has(event.pointerId)) return;
  if (el.mapSvg.hasPointerCapture(event.pointerId)) el.mapSvg.releasePointerCapture(event.pointerId);
  mapView.pointers.delete(event.pointerId);
  const points = trackedPointers();
  mapView.pinchDistance = points.length === 2 ? pointerDistance(points[0], points[1]) : 0;
}

function handleMapWheel(event) {
  event.preventDefault();
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 400 : 1;
  const delta = event.deltaY * unit;
  zoomMap(Math.exp(-delta * 0.0015), event.clientX, event.clientY);
}

function handleMapKeyDown(event) {
  if (event.key === "+" || event.key === "=") {
    event.preventDefault();
    zoomMapFromCenter(1.25);
  } else if (event.key === "-" || event.key === "_") {
    event.preventDefault();
    zoomMapFromCenter(1 / 1.25);
  } else if (event.key === "0") {
    event.preventDefault();
    resetMapView();
  } else if (event.key.startsWith("Arrow")) {
    const step = 120;
    const offsets = {
      ArrowLeft: [step, 0],
      ArrowRight: [-step, 0],
      ArrowUp: [0, step],
      ArrowDown: [0, -step]
    };
    const offset = offsets[event.key];
    if (offset) {
      event.preventDefault();
      panMap(offset[0], offset[1]);
    }
  }
}

function setFeedback(message, kind = "") {
  el.feedback.textContent = message;
  el.feedback.className = "feedback" + (kind ? ` ${kind}` : "");
}

function shakeInput() {
  el.guessInput.classList.remove("shake");
  void el.guessInput.offsetWidth;
  el.guessInput.classList.add("shake");
  window.setTimeout(() => el.guessInput.classList.remove("shake"), 400);
}

/* ------------------------------------------------------------------ */
/* Rendering                                                          */
/* ------------------------------------------------------------------ */

function renderMode() {
  const mode = MODES[activeMode];
  el.heroTitle.innerHTML = mode.title;
  el.heroLede.textContent = mode.lede;
  document.querySelectorAll(".mode-btn").forEach(button => {
    const selected = button.dataset.mode === activeMode;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function renderStats() {
  document.getElementById("statSolved").textContent = stats.solved;
  document.getElementById("statStreak").textContent = stats.streak;
  document.getElementById("statBest").textContent = stats.best;
  document.getElementById("statPoints").textContent = stats.points.toLocaleString();
}

function renderLives() {
  const used = round ? round.guesses.length : 0;
  el.lives.innerHTML = "";
  for (let i = 0; i < MAX_GUESSES; i++) {
    const life = document.createElement("span");
    life.className = "life" + (i < used ? " used" : "");
    el.lives.appendChild(life);
  }
}

function renderLog() {
  const isFake = round.mode === "fake";
  el.guessLog.innerHTML = "";
  el.logCount.textContent = isFake
    ? `${round.guesses.length} / 1 PICK`
    : `${round.guesses.length} / ${MAX_GUESSES} USED`;
  el.logStatus.textContent = round.status === "playing" ? "OPEN" : "CLOSED";

  if (round.guesses.length === 0) {
    const empty = document.createElement("li");
    empty.className = "log-empty";
    empty.textContent = round.status === "skipped" ? "Round skipped without a guess." : "No guesses logged yet.";
    el.guessLog.appendChild(empty);
    return;
  }

  round.guesses.forEach(id => {
    const entity = isFake ? null : entityById(id);
    const correct = id === round.answerId;
    const item = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = entity ? entity.label : `“${id}”`;
    const mark = document.createElement("span");
    mark.className = "log-mark" + (correct ? " hit" : "");
    mark.textContent = correct ? "✓" : "✕";
    mark.setAttribute("aria-label", correct ? "Correct" : "Incorrect");
    item.append(name, mark);
    el.guessLog.appendChild(item);
  });
}

function renderQuick() {
  el.quickGrid.innerHTML = "";
  el.guessList.innerHTML = "";

  options().forEach(option => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "quick-btn";
    button.dataset.game = option.id;
    if (option.number) {
      const badge = document.createElement("span");
      badge.className = "quick-badge";
      badge.textContent = option.number;
      button.appendChild(badge);
    } else if (option.logo) {
      button.appendChild(logoImage(option.logo, "quick-logo"));
    }
    const text = document.createElement("span");
    text.textContent = option.label;
    button.appendChild(text);

    const guessed = round.guesses.includes(option.id);
    const correct = guessed && option.id === round.answerId;
    if (correct) button.classList.add("correct");
    else if (guessed) button.classList.add("eliminated");
    button.disabled = round.status !== "playing" || guessed;

    button.addEventListener("click", () => submitGuess(option.label));
    el.quickGrid.appendChild(button);

    for (const value of [option.label, option.full]) {
      const datum = document.createElement("option");
      datum.value = value;
      el.guessList.appendChild(datum);
    }
  });
}

function renderFakeOptions() {
  el.fakeOptions.innerHTML = "";

  round.options.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "fake-option";

    const number = document.createElement("span");
    number.className = "fake-num";
    number.textContent = String(index + 1).padStart(2, "0");
    const label = document.createElement("span");
    label.className = "fake-label";
    label.textContent = `“${item.title}”`;
    button.append(number, label);

    const picked = round.guesses.includes(item.title);
    if (picked) button.classList.add(item.fake ? "hit" : "miss");
    if (round.status !== "playing" && item.fake) button.classList.add("revealed");
    button.disabled = round.status !== "playing";
    button.addEventListener("click", () => submitFakePick(item.title));

    el.fakeOptions.appendChild(button);
  });
}

function renderHints() {
  const wrongCount = round.status === "skipped"
    ? MAX_GUESSES
    : round.guesses.filter(id => id !== round.answerId).length;
  const clues = hintsFor(answer()).slice(0, Math.min(4, wrongCount));

  el.hintList.innerHTML = "";
  if (clues.length === 0) {
    el.hintBox.hidden = true;
    return;
  }
  clues.forEach(clue => {
    const item = document.createElement("li");
    item.textContent = clue;
    el.hintList.appendChild(item);
  });
  el.hintBox.hidden = false;
}

function renderHistory() {
  el.historySection.hidden = stats.history.length === 0;
  el.historyList.innerHTML = "";
  stats.history.forEach(entry => {
    const isFake = entry.mode === "fake";
    const isMap = entry.mode === "map";
    const entity = isFake
      ? null
      : entry.mode === "radio" ? stationById.get(entry.id)
        : isMap ? routeById.get(entry.id)
          : gameById.get(entry.id);
    const icon = isFake ? "✕" : entry.mode === "radio" ? "♪" : isMap ? "⌖" : "◆";
    const item = document.createElement("div");
    item.className = "history-item" + (entry.status === "won" ? " win" : "");
    const title = document.createElement("span");
    title.className = "history-title";
    title.textContent = `${icon} “${entry.artist ? `${entry.title} — ${entry.artist}` : entry.title}”`;
    const answerLine = document.createElement("span");
    answerLine.className = "history-answer";
    answerLine.textContent = isFake
      ? `FAKE · ${entry.status === "won" ? "spotted" : entry.picked ? `picked “${entry.picked}”` : "revealed"}`
      : `${entry.mode === "radio" ? "RADIO" : isMap ? "GTA V MAP" : "MISSION"} · ${entity ? entity.label : "Unknown"} · ${entry.status === "won" ? `solved in ${entry.guesses}` : "not solved"}`;
    item.append(title, answerLine);
    el.historyList.appendChild(item);
  });
}

/* ------------------------------------------------------------------ */
/* Round flow                                                         */
/* ------------------------------------------------------------------ */

function drawMission() {
  if (queue.mission.length === 0) queue.mission = shuffle(MISSIONS);
  let mission = queue.mission.pop();

  if (mission.title === lastTitle.mission && queue.mission.length > 1) {
    const replacement = queue.mission.pop();
    queue.mission.push(mission);
    mission = replacement;
  }

  lastTitle.mission = mission.title;
  return mission;
}

function drawSong() {
  if (queue.radio.length === 0) queue.radio = shuffle(SONGS);
  let song = queue.radio.pop();

  if (song.title === lastTitle.radio && queue.radio.length > 1) {
    const replacement = queue.radio.pop();
    queue.radio.push(song);
    song = replacement;
  }

  lastTitle.radio = song.title;
  return song;
}

function drawFake() {
  let fake = FAKE_MISSIONS[Math.floor(Math.random() * FAKE_MISSIONS.length)];
  if (fake === lastTitle.fake && FAKE_MISSIONS.length > 1) {
    fake = FAKE_MISSIONS[(FAKE_MISSIONS.indexOf(fake) + 1) % FAKE_MISSIONS.length];
  }
  lastTitle.fake = fake;

  const real = shuffle(MISSIONS.filter(mission => normalize(mission.title) !== normalize(fake)))
    .slice(0, 5)
    .map(mission => ({ title: mission.title, id: mission.id, fake: false }));

  return {
    options: shuffle([...real, { title: fake, id: null, fake: true }]),
    answerId: fake
  };
}

function drawRoute() {
  if (queue.map.length === 0) queue.map = shuffle(ROUTES);
  let route = queue.map.pop();

  if (route.id === lastTitle.map && queue.map.length > 1) {
    const replacement = queue.map.pop();
    queue.map.push(route);
    route = replacement;
  }

  lastTitle.map = route.id;
  return route;
}

function resolveRoundMode() {
  if (activeMode !== "mix") return activeMode;

  const pool = ["mission", "radio", "fake", "map"];
  const candidates = pool.length > 1 ? pool.filter(mode => mode !== lastMixMode) : pool;
  lastMixMode = candidates[Math.floor(Math.random() * candidates.length)];
  return lastMixMode;
}

function startRound() {
  const mode = resolveRoundMode();
  const isFake = mode === "fake";
  const isMap = mode === "map";
  const fakeDraw = isFake ? drawFake() : null;
  const payload = isFake
    ? { title: "SPOT THE FAKE" }
    : mode === "radio" ? drawSong()
      : isMap ? drawRoute()
        : drawMission();

  round = {
    mode,
    payload,
    options: fakeDraw ? fakeDraw.options : null,
    answerId: isFake ? fakeDraw.answerId : mode === "radio" ? payload.station : payload.id,
    guesses: [],
    status: "playing"
  };
  lastPoints = 0;

  stats.caseNo += 1;
  stats.lastMode = activeMode;
  saveStats();

  const cfg = config();
  document.documentElement.style.setProperty("--accent", DEFAULT_ACCENT);
  el.caseNumber.textContent = `#${String(stats.caseNo).padStart(3, "0")}`;
  el.caseSource.textContent = cfg.source;
  el.cardKind.textContent = cfg.cardKind;
  el.cardStatus.textContent = cfg.cardStatus;
  el.inputLabel.textContent = cfg.inputLabel;
  el.guessInput.placeholder = cfg.placeholder;
  el.quickLabel.textContent = cfg.quickLabel;
  el.skipText.textContent = cfg.skipText;
  el.nextText.textContent = cfg.nextText;

  el.missionCard.classList.toggle("radio-mode", mode === "radio");
  el.missionCard.classList.toggle("fake-mode", isFake);
  el.missionCard.classList.toggle("map-mode", isMap);
  el.controlsCard.classList.toggle("radio-mode", mode === "radio");
  el.controlsCard.classList.toggle("fake-mode", isFake);
  el.controlsCard.classList.toggle("map-mode", isMap);
  el.missionTitle.textContent = isFake ? "SPOT THE FAKE" : `“${payload.title || payload.label}”`;
  el.artistLine.hidden = mode !== "radio";
  el.artistLine.textContent = mode === "radio"
    ? `${payload.artist}${payload.year ? ` · ${payload.year}` : ""}`
    : "";

  const showBrief = mode === "mission"
    || (mode === "mix" && Boolean(payload.id) && !payload.artist && !payload.path);
  el.missionBrief.hidden = !showBrief;
  el.missionBrief.textContent = showBrief
    ? (payload.brief || MISSION_BRIEFS[payload.title] || FALLBACK_BRIEF)
    : "";

  el.missionTitle.style.animation = "none";
  void el.missionTitle.offsetWidth;
  el.missionTitle.style.animation = "";

  el.result.hidden = true;
  el.result.classList.remove("fail");
  el.resultLogo.hidden = true;
  el.resultLogo.removeAttribute("src");
  el.hintBox.hidden = true;
  el.hintList.innerHTML = "";
  el.controlsCard.classList.remove("locked");
  el.guessInput.disabled = false;
  el.guessInput.value = "";
  el.guessBtn.disabled = false;
  setFeedback("");

  el.fakeBoard.hidden = !isFake;
  el.fakeNote.hidden = !isFake;
  el.mapBoard.hidden = !isMap;
  if (isMap) renderRoute(payload);
  resetMapView();
  el.inputLabel.hidden = isFake;
  el.guessForm.hidden = isFake;
  el.quickHead.hidden = isFake;
  el.quickGrid.hidden = isFake;
  el.livesRow.hidden = isFake;

  renderMode();
  renderStats();
  if (!isFake) renderLives();
  renderLog();
  if (isFake) renderFakeOptions(); else renderQuick();
  renderHistory();

  if (!isFake && window.matchMedia("(pointer: fine)").matches) {
    el.guessInput.focus({ preventScroll: true });
  }
}

function finishRound(status) {
  if (round.status !== "playing") return;

  const isFake = round.mode === "fake";
  const isMap = round.mode === "map";
  round.status = status;
  const entity = isFake ? null : answer();
  stats.played += 1;

  if (status === "won") {
    lastPoints = isFake ? 100 : Math.max(20, 100 - (round.guesses.length - 1) * 20);
    stats.points += lastPoints;
    stats.solved += 1;
    stats.streak += 1;
    stats.best = Math.max(stats.best, stats.streak);
  } else {
    stats.streak = 0;
  }

  const entry = isFake
    ? {
        mode: "fake",
        title: round.answerId,
        picked: round.guesses[0] || null,
        status,
        guesses: round.guesses.length
      }
    : {
        mode: round.mode,
        title: round.mode === "map" ? entity.label : round.payload.title,
        id: round.answerId,
        status,
        guesses: round.guesses.length
      };
  if (round.mode === "radio") {
    entry.artist = round.payload.artist;
  }
  stats.history.unshift(entry);
  stats.history = stats.history.slice(0, 12);
  saveStats();

  document.documentElement.style.setProperty("--accent", entity && entity.color ? entity.color : "#ff7474");
  el.controlsCard.classList.add("locked");
  el.guessInput.disabled = true;
  el.guessBtn.disabled = true;

  el.result.hidden = false;
  el.result.classList.toggle("fail", status !== "won");
  el.resultLogo.hidden = true;
  el.resultLogo.removeAttribute("src");

  if (isMap) {
    el.resultKicker.textContent = status === "won"
      ? `ROUTE ID'D · +${lastPoints} POINTS`
      : status === "skipped" ? "CASE SKIPPED" : "OUT OF SHOTS";
    el.resultGame.textContent = entity.label;
    el.resultMeta.textContent = entity.region;
    el.resultNote.textContent = entity.note;
    el.resultLogo.src = gameById.get("gta5").logo;
    el.resultLogo.alt = "GTA V logo";
    el.resultLogo.hidden = false;
    setFeedback(
      status === "won" ? `Nailed it — ${entity.label} it is.` : config().answerWas(entity.label),
      status === "won" ? "success" : "error"
    );
  } else if (isFake) {
    const picked = round.options.find(item => item.title === round.guesses[0]);
    el.resultKicker.textContent = status === "won"
      ? "FAKE SPOTTED · +100 POINTS"
      : status === "skipped" ? "CASE SKIPPED" : "FOOLED — THAT ONE WAS REAL";
    el.resultGame.textContent = round.answerId;
    el.resultMeta.textContent = status === "won"
      ? "Invented for this game — no such mission exists."
      : status === "skipped"
        ? "No pick made — the fake has been revealed."
        : `You picked “${round.guesses[0]}” — a real mission.`;
    el.resultNote.textContent = status === "won"
      ? "Five titles on that board came straight from the archive. You found the imposter."
      : picked && picked.id
        ? `“${picked.title}” is a real ${gameById.get(picked.id).label} mission. The fake was “${round.answerId}”.`
        : `The fake was “${round.answerId}”.`;
    setFeedback(
      status === "won" ? `Correct — “${round.answerId}” was never a mission.` : `The fake was “${round.answerId}”.`,
      status === "won" ? "success" : "error"
    );
  } else {
    el.resultKicker.textContent = status === "won"
      ? `CASE SOLVED · +${lastPoints} POINTS`
      : status === "skipped" ? "CASE SKIPPED" : "OUT OF SHOTS";
    el.resultGame.textContent = entity.full;
    el.resultMeta.textContent = round.mode === "radio"
      ? `${entity.genre} · ${round.payload.artist}${round.payload.year ? ` · ${round.payload.year}` : ""}`
      : `${entity.year} · ${entity.setting}`;
    el.resultNote.textContent = entity.note;
    el.resultLogo.src = entity.logo;
    el.resultLogo.alt = `${entity.label} logo`;
    el.resultLogo.hidden = false;
    setFeedback(
      status === "won" ? `Nailed it — ${entity.label} it is.` : config().answerWas(entity.label),
      status === "won" ? "success" : "error"
    );
  }

  renderStats();
  if (!isFake) renderLives();
  renderLog();
  if (isFake) renderFakeOptions(); else renderQuick();
  if (!isFake) renderHints();
  renderHistory();
}

function submitGuess(raw) {
  if (!round || round.status !== "playing" || round.mode === "fake") return;

  const aliases = round.mode === "radio" ? stationAliases : round.mode === "map" ? routeAliases : gameAliases;
  const id = aliases.get(normalize(raw));
  if (!id) {
    setFeedback(config().unknown, "error");
    shakeInput();
    return;
  }

  if (round.guesses.includes(id)) {
    setFeedback("Already ruled that one out. Try another.", "error");
    shakeInput();
    return;
  }

  round.guesses.push(id);
  el.guessInput.value = "";

  if (id === round.answerId) {
    finishRound("won");
    return;
  }

  const remaining = MAX_GUESSES - round.guesses.length;
  renderLives();
  renderLog();
  renderQuick();
  renderHints();

  if (remaining === 0) {
    finishRound("lost");
  } else {
    setFeedback(
      `${config().wrong(entityById(id).label)} ${remaining} shot${remaining === 1 ? "" : "s"} left — new intel unlocked.`,
      "error"
    );
  }
}

function submitFakePick(title) {
  if (!round || round.status !== "playing" || round.mode !== "fake") return;
  round.guesses.push(title);
  finishRound(title === round.answerId ? "won" : "lost");
}

function switchMode(mode) {
  if (!MODES[mode] || mode === activeMode) return;
  activeMode = mode;
  startRound();
}

/* ------------------------------------------------------------------ */
/* Wiring                                                             */
/* ------------------------------------------------------------------ */

document.querySelectorAll(".mode-btn").forEach(button => {
  button.addEventListener("click", () => switchMode(button.dataset.mode));
});

el.guessForm.addEventListener("submit", event => {
  event.preventDefault();
  submitGuess(el.guessInput.value);
});
el.nextBtn.addEventListener("click", startRound);
el.skipBtn.addEventListener("click", () => {
  if (round.status === "playing") finishRound("skipped");
});
el.resetBtn.addEventListener("click", () => {
  if (!window.confirm("Reset your score, streak and case history?")) return;
  stats = { ...defaultStats(), lastMode: activeMode };
  queue = { mission: [], radio: [], map: [] };
  lastTitle = { mission: null, radio: null, fake: null, map: null };
  lastMixMode = null;
  saveStats();
  startRound();
});
el.mapZoomIn.addEventListener("click", () => zoomMapFromCenter(1.25));
el.mapZoomOut.addEventListener("click", () => zoomMapFromCenter(1 / 1.25));
el.mapZoomReset.addEventListener("click", resetMapView);
el.mapSvg.addEventListener("wheel", handleMapWheel, { passive: false });
el.mapSvg.addEventListener("pointerdown", handleMapPointerDown);
el.mapSvg.addEventListener("pointermove", handleMapPointerMove);
el.mapSvg.addEventListener("pointerup", handleMapPointerEnd);
el.mapSvg.addEventListener("pointercancel", handleMapPointerEnd);
el.mapSvg.addEventListener("keydown", handleMapKeyDown);

el.howBtn.addEventListener("click", () => el.howDialog.showModal());
el.closeDialog.addEventListener("click", () => el.howDialog.close());
el.howDialog.addEventListener("click", event => {
  if (event.target === el.howDialog) el.howDialog.close();
});

startRound();

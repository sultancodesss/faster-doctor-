/* Fasal Doctor - offline disease & pest guide for common Bihar crops.
   Works with zero internet. Symptoms and treatments kept practical and
   specific to what is actually available in Bihar markets. */
const DISEASE_GUIDE = [
  {
    crop: "Rice (Paddy)",
    name: "Rice Blast",
    type: "disease",
    symptoms: [
      "Diamond or eye-shaped spots on leaves, grey center with brown edges",
      "Neck of the panicle turns brown and breaks (neck blast)",
      "Spots appear fast in cool, humid weather"
    ],
    organic: [
      "Spray Trichoderma viride solution (5 g per litre) on affected plants",
      "Avoid excess urea; split nitrogen into 3 smaller doses",
      "Keep field well drained; avoid standing water during cool nights"
    ],
    chemical: [
      "Spray Tricyclazole 75% WP at 0.6 g per litre of water",
      "Alternative: Carbendazim 50% WP at 1 g per litre",
      "Repeat after 15 days if spots keep spreading"
    ],
    prevention: [
      "Use resistant varieties (e.g. Swarna Shreya, Rajendra Mahsuri)",
      "Treat seeds with Trichoderma before sowing",
      "Do not plant too densely"
    ]
  },
  {
    crop: "Rice (Paddy)",
    name: "Bacterial Leaf Blight",
    type: "disease",
    symptoms: [
      "Yellow-white stripes starting from leaf tips, moving down the edges",
      "Leaves dry up and look burnt",
      "Milky bacterial ooze on cut leaf in morning"
    ],
    organic: [
      "Spray fresh cow dung extract (20 g in 1 litre, filtered) - traditional, mild effect",
      "Remove and burn badly infected plants",
      "Stop nitrogen top-dressing until spread stops"
    ],
    chemical: [
      "Spray Streptocycline (0.15 g) + Copper Oxychloride (3 g) per litre",
      "Repeat after 12 days if needed"
    ],
    prevention: [
      "Use certified disease-free seed",
      "Do not let irrigation water flow from infected to healthy fields",
      "Balanced fertiliser - avoid heavy urea"
    ]
  },
  {
    crop: "Rice (Paddy)",
    name: "Brown Spot",
    type: "disease",
    symptoms: [
      "Oval brown spots on leaves, like sesame seeds",
      "Grains get discoloured and light",
      "Common in fields with poor soil fertility"
    ],
    organic: [
      "Apply well-rotted farmyard manure to improve soil",
      "Spray neem seed kernel extract 5% to slow spread"
    ],
    chemical: [
      "Spray Mancozeb 75% WP at 2.5 g per litre",
      "Seed treatment with Carbendazim 2 g per kg seed for next season"
    ],
    prevention: [
      "Correct potassium and zinc deficiency in soil",
      "Use healthy, treated seed"
    ]
  },
  {
    crop: "Rice (Paddy)",
    name: "Stem Borer",
    type: "pest",
    symptoms: [
      "Dead hearts: central shoot dries and pulls out easily (young stage)",
      "White ears: empty white panicles (flowering stage)",
      "Small holes on stem, frass (insect waste) inside"
    ],
    organic: [
      "Release Trichogramma japonicum parasitoid cards (20,000 per acre, weekly)",
      "Install pheromone traps, 8 per acre",
      "Clip and destroy leaf tips carrying egg masses"
    ],
    chemical: [
      "Apply Cartap Hydrochloride 4G granules at 8 kg per acre in standing water",
      "Or spray Chlorantraniliprole 18.5% SC at 0.4 ml per litre"
    ],
    prevention: [
      "Destroy stubble after harvest - larvae hide there",
      "Plant all fields in an area within the same 2-3 week window"
    ]
  },
  {
    crop: "Wheat",
    name: "Yellow Rust",
    type: "disease",
    symptoms: [
      "Yellow-orange powdery stripes running along leaf veins",
      "Powder rubs off on fingers",
      "Spreads fast in cool (10-15°C), moist weather"
    ],
    organic: [
      "No strong organic cure - remove and destroy earliest infected patches",
      "Avoid late sowing which exposes crop to cool humid spells"
    ],
    chemical: [
      "Spray Propiconazole 25% EC at 1 ml per litre at first sign",
      "Repeat after 15 days if weather stays cool and moist"
    ],
    prevention: [
      "Grow resistant varieties (e.g. HD-2967, DBW-187)",
      "Sow on time (November), avoid late sowing"
    ]
  },
  {
    crop: "Wheat",
    name: "Aphids",
    type: "pest",
    symptoms: [
      "Clusters of small green/black insects on ear heads and leaf undersides",
      "Sticky honeydew on leaves, sooty mould",
      "Grains become shrivelled"
    ],
    organic: [
      "Spray neem oil 5 ml per litre with a drop of soap",
      "Encourage ladybird beetles - avoid broad insecticides"
    ],
    chemical: [
      "Spray Dimethoate 30% EC at 1 ml per litre if infestation is heavy",
      "Or Imidacloprid 17.8% SL at 0.3 ml per litre"
    ],
    prevention: [
      "Early sowing reduces aphid pressure",
      "Balanced nitrogen - over-fertilised soft growth attracts aphids"
    ]
  },
  {
    crop: "Maize (Corn)",
    name: "Fall Armyworm",
    type: "pest",
    symptoms: [
      "Ragged holes in leaves, sawdust-like frass in the whorl",
      "Young plants cut at the base",
      "Caterpillars visible inside the central whorl"
    ],
    organic: [
      "Apply sand + neem seed powder (2:1) into the whorl",
      "Spray neem oil 5 ml per litre directly into whorls",
      "Hand-pick caterpillars early morning"
    ],
    chemical: [
      "Spray Emamectin Benzoate 5% SG at 0.4 g per litre into the whorl",
      "Or Spinosad 45% SC at 0.3 ml per litre"
    ],
    prevention: [
      "Scout fields twice a week - act when 10% plants show damage",
      "Intercrop with pulses; avoid late planting"
    ]
  },
  {
    crop: "Potato",
    name: "Late Blight",
    type: "disease",
    symptoms: [
      "Water-soaked green-black patches on leaf edges and tips",
      "White fungal growth under leaves in humid mornings",
      "Tubers get firm brown rot; spreads very fast in cool wet weather"
    ],
    organic: [
      "Remove and bury/burn infected plants immediately - do not compost",
      "Spray Bordeaux mixture (copper sulphate + lime) as protectant"
    ],
    chemical: [
      "Spray Mancozeb 75% WP at 2.5 g per litre before disease appears (protective)",
      "On infection: Cymoxanil + Mancozeb at 2 g per litre, repeat every 7 days"
    ],
    prevention: [
      "Use certified seed tubers (late blight rides on tubers)",
      "Earthing up well protects tubers",
      "Harvest in dry weather; destroy all crop residue"
    ]
  },
  {
    crop: "Tomato",
    name: "Early Blight",
    type: "disease",
    symptoms: [
      "Brown spots with concentric rings (target-board pattern) on older leaves",
      "Yellowing around spots, leaves drop early",
      "Dark sunken spots on fruit near the stem"
    ],
    organic: [
      "Remove infected lower leaves; mulch to stop soil splash",
      "Spray neem oil 5 ml per litre weekly"
    ],
    chemical: [
      "Spray Mancozeb 75% WP at 2.5 g per litre",
      "Or Chlorothalonil 75% WP at 2 g per litre, every 10-14 days"
    ],
    prevention: [
      "Rotate - do not plant tomato/potato/brinjal in the same spot yearly",
      "Stake plants so leaves stay off the soil",
      "Water at the base, not on leaves"
    ]
  },
  {
    crop: "Tomato",
    name: "Leaf Curl Virus",
    type: "disease",
    symptoms: [
      "Leaves curl upward, become small, thick and yellow",
      "Plants stay stunted with few flowers and fruits",
      "Spread by whiteflies - check leaf undersides for tiny white insects"
    ],
    organic: [
      "Uproot and bury infected plants at first sight - virus has no cure",
      "Spray neem oil 5 ml per litre against whiteflies",
      "Use yellow sticky traps (10 per acre)"
    ],
    chemical: [
      "Control whiteflies: Imidacloprid 17.8% SL at 0.3 ml per litre",
      "No chemical cures the virus itself - prevention is the only fix"
    ],
    prevention: [
      "Grow resistant hybrids; use insect-proof nursery nets",
      "Remove weed hosts around the field"
    ]
  },
  {
    crop: "Brinjal (Eggplant)",
    name: "Shoot and Fruit Borer",
    type: "pest",
    symptoms: [
      "Drooping, drying shoot tips (larva inside the shoot)",
      "Holes in fruits with frass at the entry",
      "Fruits rot and become unfit for sale"
    ],
    organic: [
      "Clip and destroy infested shoots and fruits weekly",
      "Install pheromone traps, 8 per acre",
      "Release Trichogramma chilonis cards weekly"
    ],
    chemical: [
      "Spray Emamectin Benzoate 5% SG at 0.4 g per litre",
      "Alternate with Spinosad to avoid resistance; stop 5 days before harvest"
    ],
    prevention: [
      "Remove crop residue after final harvest",
      "Avoid ratoon cropping in infested fields"
    ]
  },
  {
    crop: "Mustard",
    name: "Mustard Aphid",
    type: "pest",
    symptoms: [
      "Colonies of greenish-black aphids on buds, flowers and pods",
      "Curled, yellowing leaves; poor pod filling",
      "Sticky honeydew with black sooty mould"
    ],
    organic: [
      "Spray neem oil 5 ml per litre or soap solution (5 g soap per litre)",
      "Conserve ladybird beetles and lacewings"
    ],
    chemical: [
      "Spray Dimethoate 30% EC at 1 ml per litre",
      "Or Thiamethoxam 25% WG at 0.2 g per litre"
    ],
    prevention: [
      "Sow early (by mid-October) to escape peak aphid season",
      "Grow border rows of mustard around wheat as a trap, then manage them"
    ]
  },
  {
    crop: "Onion",
    name: "Purple Blotch",
    type: "disease",
    symptoms: [
      "Small water-soaked spots that turn purple-brown with yellow rings",
      "Spots join together, leaf tips die and fall over",
      "Worse in warm, humid weather"
    ],
    organic: [
      "Remove worst-affected leaves; improve field drainage",
      "Spray Trichoderma solution as a protectant"
    ],
    chemical: [
      "Spray Mancozeb 75% WP at 2.5 g per litre",
      "Or Copper Oxychloride 50% WP at 3 g per litre, every 10 days"
    ],
    prevention: [
      "Use disease-free sets; rotate crops - avoid onion/garlic in sequence",
      "Avoid overhead irrigation late in the day"
    ]
  },
  {
    crop: "Chilli",
    name: "Chilli Leaf Curl",
    type: "disease",
    symptoms: [
      "Leaves curl upward and downward, become puckered and brittle",
      "Stunted plants, flower drop, small deformed fruits",
      "Spread by whiteflies and thrips"
    ],
    organic: [
      "Uproot infected plants early - it is viral, no cure",
      "Spray neem oil 5 ml per litre against the insect carriers",
      "Yellow sticky traps at 10 per acre"
    ],
    chemical: [
      "Control vectors: Acetamiprid 20% SP at 0.2 g per litre",
      "Spray only for the insects - the virus itself has no spray cure"
    ],
    prevention: [
      "Nursery under insect net; transplant only healthy seedlings",
      "Keep the field weed-free"
    ]
  },
  {
    crop: "General",
    name: "Nitrogen Deficiency",
    type: "nutrient",
    symptoms: [
      "Older leaves turn pale green to yellow, starting from the tip",
      "Overall slow, weak growth",
      "Same pattern across many plants, not scattered"
    ],
    organic: [
      "Apply well-rotted compost or farmyard manure",
      "Spray cow urine diluted 1:10 with water (traditional foliar feed)"
    ],
    chemical: [
      "Top-dress urea as per crop stage; or spray 1% urea solution (10 g per litre) on leaves",
      "Confirm with a soil test before heavy application"
    ],
    prevention: [
      "Test soil once a year (free at KVK / agriculture department camps)",
      "Follow balanced NPK based on the soil report, not guesswork"
    ]
  }
];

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

/* Hindi version of the guide. Same order as DISEASE_GUIDE above. */
const DISEASE_HI = [
  { crop: "धान", name: "धान का झोंका रोग (राइस ब्लास्ट)",
    symptoms: ["पत्तों पर हीरे या आंख के आकार के धब्बे, बीच में राख जैसा और किनारे भूरे", "बाली की गर्दन भूरी होकर टूट जाती है (नेक ब्लास्ट)", "ठंडे, नमी वाले मौसम में धब्बे तेज़ी से फैलते हैं"],
    organic: ["बीमार पौधों पर ट्राइकोडर्मा विरिडी का घोल (5 ग्राम प्रति लीटर) छिड़कें", "यूरिया ज़्यादा न डालें, नाइट्रोजन 3 छोटी किस्तों में दें", "खेत से पानी निकासी रखें, ठंडी रातों में पानी जमा न रहने दें"],
    chemical: ["ट्राइसाइक्लाज़ोल 75% WP, 0.6 ग्राम प्रति लीटर पानी में छिड़कें", "विकल्प: कार्बेन्डाज़िम 50% WP, 1 ग्राम प्रति लीटर", "धब्बे फैलते रहें तो 15 दिन बाद दोबारा छिड़कें"],
    prevention: ["रोग सहने वाली किस्में लगाएं (जैसे स्वर्णा श्रेया, राजेंद्र महसूरी)", "बुवाई से पहले बीज को ट्राइकोडर्मा से उपचारित करें", "पौधे बहुत सटाकर न लगाएं"] },
  { crop: "धान", name: "जीवाणु पर्ण झुलसा (बैक्टीरियल लीफ ब्लाइट)",
    symptoms: ["पत्ते की नोक से पीली-सफेद धारियां शुरू होकर किनारों पर नीचे आती हैं", "पत्ते सूखकर जले जैसे दिखते हैं", "सुबह कटे पत्ते से दूध जैसा चिपचिपा रिसाव निकलता है"],
    organic: ["ताज़ा गोबर का घोल (20 ग्राम प्रति 1 लीटर, छानकर) छिड़कें, यह पारंपरिक है और असर हल्का है", "ज़्यादा बीमार पौधे उखाड़कर जला दें", "रोग रुकने तक नाइट्रोजन (यूरिया) न डालें"],
    chemical: ["प्रति लीटर पानी में स्ट्रेप्टोसाइक्लिन 0.15 ग्राम + कॉपर ऑक्सीक्लोराइड 3 ग्राम मिलाकर छिड़कें", "ज़रूरत हो तो 12 दिन बाद दोबारा छिड़कें"],
    prevention: ["प्रमाणित रोगमुक्त बीज इस्तेमाल करें", "बीमार खेत का पानी स्वस्थ खेत में न जाने दें", "संतुलित खाद दें, यूरिया ज़्यादा न दें"] },
  { crop: "धान", name: "भूरा धब्बा रोग (ब्राउन स्पॉट)",
    symptoms: ["पत्तों पर तिल जैसे अंडाकार भूरे धब्बे", "दाने बदरंग और हल्के हो जाते हैं", "कम उपजाऊ मिट्टी वाले खेतों में ज़्यादा होता है"],
    organic: ["मिट्टी सुधारने के लिए अच्छी सड़ी गोबर की खाद डालें", "फैलाव धीमा करने के लिए नीम बीज का अर्क 5% छिड़कें"],
    chemical: ["मैन्कोज़ेब 75% WP, 2.5 ग्राम प्रति लीटर छिड़कें", "अगले सीज़न के लिए बीज को कार्बेन्डाज़िम 2 ग्राम प्रति किलो से उपचारित करें"],
    prevention: ["मिट्टी में पोटाश और ज़िंक की कमी दूर करें", "स्वस्थ और उपचारित बीज इस्तेमाल करें"] },
  { crop: "धान", name: "तना छेदक (स्टेम बोरर)",
    symptoms: ["डेड हार्ट: बीच का कल्ला सूख जाता है और आसानी से खिंच जाता है (छोटे पौधों में)", "सफेद बाली: खाली सफेद बालियां (फूल आने के समय)", "तने पर छोटे छेद और अंदर कीड़े का मल"],
    organic: ["ट्राइकोग्रामा जैपोनिकम कार्ड लगाएं (20,000 प्रति एकड़, हर हफ्ते)", "फेरोमोन ट्रैप लगाएं, 8 प्रति एकड़", "अंडों वाली पत्ती की नोक काटकर नष्ट कर दें"],
    chemical: ["खड़े पानी में कार्टैप हाइड्रोक्लोराइड 4G दाने 8 किलो प्रति एकड़ डालें", "या क्लोरान्ट्रानिलिप्रोल 18.5% SC, 0.4 मिली प्रति लीटर छिड़कें"],
    prevention: ["कटाई के बाद ठूंठ नष्ट कर दें, इल्लियां वहीं छिपती हैं", "एक इलाके में सभी खेत 2-3 हफ्ते के अंदर ही लगाएं"] },
  { crop: "गेहूं", name: "पीला रतुआ (येलो रस्ट)",
    symptoms: ["पत्ती की नसों के साथ पीली-नारंगी पाउडर जैसी धारियां", "पाउडर उंगली से रगड़ने पर लग जाता है", "ठंडे (10-15°C) और नम मौसम में तेज़ी से फैलता है"],
    organic: ["कोई पक्का जैविक इलाज नहीं है, सबसे पहले बीमार हिस्से उखाड़कर नष्ट करें", "देर से बुवाई न करें, वरना फसल ठंडी नमी की चपेट में आती है"],
    chemical: ["पहला लक्षण दिखते ही प्रोपिकोनाज़ोल 25% EC, 1 मिली प्रति लीटर छिड़कें", "मौसम ठंडा और नम रहे तो 15 दिन बाद दोबारा छिड़कें"],
    prevention: ["रोग सहने वाली किस्में उगाएं (जैसे HD-2967, DBW-187)", "समय पर (नवंबर में) बुवाई करें, देर न करें"] },
  { crop: "गेहूं", name: "माहू (एफिड)",
    symptoms: ["बालियों और पत्तों के नीचे छोटे हरे/काले कीड़ों के झुंड", "पत्तों पर चिपचिपा रस और काली फफूंद", "दाने सिकुड़ जाते हैं"],
    organic: ["नीम तेल 5 मिली प्रति लीटर में एक बूंद साबुन मिलाकर छिड़कें", "लेडीबर्ड भृंग को बढ़ने दें, तेज़ कीटनाशक से बचें"],
    chemical: ["प्रकोप ज़्यादा हो तो डाइमेथोएट 30% EC, 1 मिली प्रति लीटर छिड़कें", "या इमिडाक्लोप्रिड 17.8% SL, 0.3 मिली प्रति लीटर"],
    prevention: ["जल्दी बुवाई से माहू का दबाव कम रहता है", "नाइट्रोजन संतुलित दें, ज़्यादा खाद से नरम बढ़त होती है जो माहू को बुलाती है"] },
  { crop: "मक्का", name: "फॉल आर्मीवर्म (फौजी कीड़ा)",
    symptoms: ["पत्तों में फटे-फटे छेद और गोभ में बुरादे जैसा मल", "छोटे पौधे जड़ के पास से कटे मिलते हैं", "बीच की गोभ के अंदर इल्लियां दिखती हैं"],
    organic: ["रेत + नीम बीज पाउडर (2:1) गोभ में डालें", "नीम तेल 5 मिली प्रति लीटर सीधे गोभ में छिड़कें", "सुबह-सुबह इल्लियां हाथ से चुनकर नष्ट करें"],
    chemical: ["इमामेक्टिन बेंजोएट 5% SG, 0.4 ग्राम प्रति लीटर गोभ में छिड़कें", "या स्पिनोसैड 45% SC, 0.3 मिली प्रति लीटर"],
    prevention: ["हफ्ते में दो बार खेत देखें, 10% पौधों में नुकसान दिखे तो तुरंत कदम उठाएं", "दलहन के साथ मिश्रित खेती करें, देर से बुवाई न करें"] },
  { crop: "आलू", name: "पछेती झुलसा (लेट ब्लाइट)",
    symptoms: ["पत्तों के किनारे और नोक पर पानी जैसे हरे-काले धब्बे", "नमी वाली सुबह पत्तों के नीचे सफेद फफूंद", "कंद पर सख्त भूरा सड़न, ठंडे गीले मौसम में बहुत तेज़ी से फैलता है"],
    organic: ["बीमार पौधे तुरंत उखाड़कर गाड़ दें या जला दें, खाद में न डालें", "बचाव के लिए बोर्डो मिश्रण (नीला थोथा + चूना) छिड़कें"],
    chemical: ["बीमारी आने से पहले बचाव में मैन्कोज़ेब 75% WP, 2.5 ग्राम प्रति लीटर छिड़कें", "बीमारी लगने पर: साइमोक्सानिल + मैन्कोज़ेब 2 ग्राम प्रति लीटर, हर 7 दिन में दोहराएं"],
    prevention: ["प्रमाणित बीज कंद इस्तेमाल करें (यह रोग कंद से आता है)", "अच्छी मिट्टी चढ़ाने से कंद बचते हैं", "सूखे मौसम में खुदाई करें और फसल के बचे अवशेष नष्ट करें"] },
  { crop: "टमाटर", name: "अगेती झुलसा (अर्ली ब्लाइट)",
    symptoms: ["पुराने पत्तों पर गोल छल्लों वाले भूरे धब्बे (निशाने जैसा)", "धब्बों के आसपास पीलापन, पत्ते जल्दी झड़ते हैं", "फल पर डंठल के पास काले धंसे धब्बे"],
    organic: ["नीचे के बीमार पत्ते तोड़ दें, मल्चिंग करें ताकि मिट्टी के छींटे न उड़ें", "हर हफ्ते नीम तेल 5 मिली प्रति लीटर छिड़कें"],
    chemical: ["मैन्कोज़ेब 75% WP, 2.5 ग्राम प्रति लीटर छिड़कें", "या क्लोरोथैलोनिल 75% WP, 2 ग्राम प्रति लीटर, हर 10-14 दिन पर"],
    prevention: ["फसल चक्र अपनाएं, टमाटर/आलू/बैंगन हर साल एक ही जगह न लगाएं", "पौधों को सहारा दें ताकि पत्ते मिट्टी से दूर रहें", "पानी जड़ में दें, पत्तों पर नहीं"] },
  { crop: "टमाटर", name: "पत्ता मोड़ वायरस (लीफ कर्ल)",
    symptoms: ["पत्ते ऊपर की ओर मुड़ते हैं, छोटे, मोटे और पीले हो जाते हैं", "पौधे बौने रहते हैं, फूल और फल कम आते हैं", "सफेद मक्खी से फैलता है, पत्तों के नीचे छोटे सफेद कीड़े देखें"],
    organic: ["बीमार पौधे दिखते ही उखाड़कर गाड़ दें, वायरस का कोई इलाज नहीं है", "सफेद मक्खी के लिए नीम तेल 5 मिली प्रति लीटर छिड़कें", "पीले चिपचिपे ट्रैप लगाएं (10 प्रति एकड़)"],
    chemical: ["सफेद मक्खी रोकें: इमिडाक्लोप्रिड 17.8% SL, 0.3 मिली प्रति लीटर", "वायरस को कोई दवा ठीक नहीं करती, बचाव ही एकमात्र उपाय है"],
    prevention: ["रोग सहने वाले हाइब्रिड उगाएं, नर्सरी पर कीट-रोधी जाली लगाएं", "खेत के आसपास की खरपतवार हटाएं"] },
  { crop: "बैंगन", name: "तना और फल छेदक",
    symptoms: ["डंठल की नोक मुरझाकर सूख जाती है (अंदर इल्ली होती है)", "फलों में छेद और छेद पर मल", "फल सड़ जाते हैं और बेचने लायक नहीं रहते"],
    organic: ["हर हफ्ते कीड़े लगी टहनियां और फल तोड़कर नष्ट करें", "फेरोमोन ट्रैप लगाएं, 8 प्रति एकड़", "हर हफ्ते ट्राइकोग्रामा चिलोनिस कार्ड लगाएं"],
    chemical: ["इमामेक्टिन बेंजोएट 5% SG, 0.4 ग्राम प्रति लीटर छिड़कें", "असर बना रहे इसलिए स्पिनोसैड के साथ बारी-बारी से इस्तेमाल करें; तोड़ाई से 5 दिन पहले छिड़काव बंद करें"],
    prevention: ["आखिरी तोड़ाई के बाद फसल के अवशेष हटाएं", "कीड़े वाले खेत में पौधे को दोबारा बढ़ाकर फसल न लें"] },
  { crop: "सरसों", name: "सरसों का माहू (एफिड)",
    symptoms: ["कलियों, फूलों और फलियों पर हरे-काले माहू के झुंड", "पत्ते मुड़कर पीले हो जाते हैं, फलियां ठीक से नहीं भरतीं", "चिपचिपा रस और काली फफूंद"],
    organic: ["नीम तेल 5 मिली प्रति लीटर या साबुन का घोल (5 ग्राम साबुन प्रति लीटर) छिड़कें", "लेडीबर्ड भृंग और लेसविंग को बचाएं"],
    chemical: ["डाइमेथोएट 30% EC, 1 मिली प्रति लीटर छिड़कें", "या थायामेथोक्सम 25% WG, 0.2 ग्राम प्रति लीटर"],
    prevention: ["माहू के मौसम से बचने के लिए जल्दी (मध्य अक्टूबर तक) बुवाई करें", "गेहूं के किनारे सरसों की पंक्तियां जाल की तरह लगाएं, फिर उन्हीं पर दवा करें"] },
  { crop: "प्याज", name: "बैंगनी धब्बा रोग (पर्पल ब्लॉच)",
    symptoms: ["छोटे पानी जैसे धब्बे जो बैंगनी-भूरे होकर पीले छल्ले बनाते हैं", "धब्बे जुड़ जाते हैं, पत्तों की नोक सूखकर गिर जाती है", "गर्म और नम मौसम में ज़्यादा होता है"],
    organic: ["सबसे ज़्यादा बीमार पत्ते हटाएं, खेत में पानी की निकासी सुधारें", "बचाव के लिए ट्राइकोडर्मा का घोल छिड़कें"],
    chemical: ["मैन्कोज़ेब 75% WP, 2.5 ग्राम प्रति लीटर छिड़कें", "या कॉपर ऑक्सीक्लोराइड 50% WP, 3 ग्राम प्रति लीटर, हर 10 दिन पर"],
    prevention: ["रोगमुक्त कंद इस्तेमाल करें, फसल चक्र अपनाएं, प्याज/लहसुन लगातार न लगाएं", "शाम के समय ऊपर से सिंचाई न करें"] },
  { crop: "मिर्च", name: "मिर्च का पत्ता मोड़ रोग (लीफ कर्ल)",
    symptoms: ["पत्ते ऊपर-नीचे मुड़ते हैं, सिकुड़ जाते हैं और भुरभुरे हो जाते हैं", "पौधे बौने, फूल झड़ते हैं, फल छोटे और टेढ़े-मेढ़े", "सफेद मक्खी और थ्रिप्स से फैलता है"],
    organic: ["बीमार पौधे जल्दी उखाड़ दें, यह वायरस है, इलाज नहीं है", "कीड़ों के लिए नीम तेल 5 मिली प्रति लीटर छिड़कें", "पीले चिपचिपे ट्रैप 10 प्रति एकड़ लगाएं"],
    chemical: ["कीट रोकें: एसिटामिप्रिड 20% SP, 0.2 ग्राम प्रति लीटर", "छिड़काव सिर्फ कीड़ों के लिए है, वायरस का कोई स्प्रे इलाज नहीं है"],
    prevention: ["नर्सरी कीट-रोधी जाली के नीचे रखें, सिर्फ स्वस्थ पौधे रोपें", "खेत खरपतवार से साफ रखें"] },
  { crop: "सामान्य", name: "नाइट्रोजन की कमी",
    symptoms: ["पुराने पत्ते नोक से हल्के हरे से पीले होने लगते हैं", "कुल मिलाकर बढ़त धीमी और कमज़ोर", "कई पौधों में एक जैसा असर, इधर-उधर बिखरा हुआ नहीं"],
    organic: ["अच्छी सड़ी कम्पोस्ट या गोबर की खाद डालें", "गोमूत्र को 1:10 पानी में मिलाकर छिड़कें (पारंपरिक पत्तों पर खाद)"],
    chemical: ["फसल की अवस्था के हिसाब से यूरिया ऊपर से डालें, या 1% यूरिया घोल (10 ग्राम प्रति लीटर) पत्तों पर छिड़कें", "ज़्यादा खाद डालने से पहले मिट्टी की जांच कराएं"],
    prevention: ["साल में एक बार मिट्टी की जांच कराएं (KVK या कृषि विभाग के कैंप में मुफ्त)", "अंदाज़े से नहीं, मिट्टी रिपोर्ट के हिसाब से संतुलित NPK दें"] }
];
const CROP_HI = { "All": "सभी", "Rice (Paddy)": "धान", "Wheat": "गेहूं", "Maize (Corn)": "मक्का", "Potato": "आलू", "Tomato": "टमाटर", "Brinjal (Eggplant)": "बैंगन", "Mustard": "सरसों", "Onion": "प्याज", "Chilli": "मिर्च", "General": "सामान्य" };

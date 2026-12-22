/* Site content. Edit this file to change the brand name, experiments and samples. */

window.SITE = {
  // Company name: keep this exact capitalisation. The logo is not final yet.
  brand: "cOrtrit",
  // The three C ideas behind the name ("tri" = three). They structure the loop on every page.
  // steps: the two loop steps in each idea. text: About page. teams: home page, written for borrowers.
  nameWords: [
    {
      word: "Craft", steps: ["Design", "Make"],
      text: "We design gear to fit your experiment and make it to last.",
      teams: "Tell us what your experiment needs. We design a piece to fit and make it, or prepare one from our library.",
    },
    {
      word: "Carry", steps: ["Lend", "Return"],
      text: "We lend it to one team, take it back and check it, ready for the next.",
      teams: "We lend it to you for as long as your project runs. When you're done, you return it and we check it.",
    },
    {
      word: "Circulate", steps: ["Repair", "Recover"],
      text: "We repair it and send it out again. If it can't be fixed, we recover its parts for the next build.",
      teams: "We repair it and lend it to the next team. If it can't be fixed, we recover its parts for the next build.",
    },
  ],
  tagline: "Custom lab gear for student research. Borrowed, returned, reused.",
  email: "hello@example.com",
  currency: "NT$",
  priceUnit: "week",
};

window.COURSES = [
  {
    id: "bubbles",
    course: "Natural Science Inquiry & Practice",
    title: "Soap Bubbles",
    subtitle: "Thin-film interference",
    image: "assets/img/bubble.jpg",
    cover: "assets/img/bubble.jpg",
    summary:
      "The colors on a bubble come from light reflecting off both surfaces of a film thinner than a micron. As the film drains and thins, the colors shift in a predictable order, so the color tells you the thickness.",
    whyHard:
      "A bubble is a curved mirror. In a normal room it reflects the ceiling, lamps and people, and the interference colors get buried in that noise. You need a dark surround and an even, bright white light source, and nothing on the market is sized for a desk-top bubble.",
    directions: [
      {
        title: "Recipe vs. lifetime",
        text: "Change the ratio of water, dish soap and glycerin and measure how long a hemispherical bubble survives.",
      },
      {
        title: "Reading thickness from color",
        text: "Film the top of a bubble and match its color to the theoretical interference band to track how fast the film thins.",
      },
      {
        title: "Humidity and temperature",
        text: "Keep the recipe fixed and compare lifetimes in a dry room, a humid room, or a warmed enclosure.",
      },
      {
        title: "Size vs. lifetime",
        text: "Blow bubbles of different diameters with the same solution and test whether larger bubbles drain faster.",
      },
    ],
    gear: ["black-box", "light-table"],
    /* Everything a team needs for this topic; "Add the whole kit" puts it all in the borrow list. */
    kit: [
      { id: "black-box", qty: 1 }, { id: "light-table", qty: 1 }, { id: "beaker", qty: 3 },
      { id: "cylinder", qty: 1 }, { id: "rod", qty: 1 }, { id: "dropper", qty: 1 }, { id: "stopwatch", qty: 1 },
    ],
    caseStudy: {
      title: "Case study: “Rainbow on a Film”",
      text: "Our own team used the Black Box and Diffuse Light Table to film 15 bubbles across three recipes. With extra glycerin, the median lifetime rose from 47.8 s to 321.7 s, about 6.7 times longer.",
    },
  },
  {
    id: "photosynthesis",
    course: "Natural Science Inquiry & Practice",
    title: "Photosynthesis",
    subtitle: "Floating leaf disk assay",
    image: null,
    diagram: true,
    cover: "assets/img/leaf-disks.jpg",
    summary:
      "Leaf disks sink in a bicarbonate solution once the air is drawn out of them. As they photosynthesize, oxygen builds up inside and they float again. The time it takes them to rise is a simple measure of the photosynthesis rate.",
    whyHard:
      "To vary only the light, you have to block room light completely, keep the lamp distance fixed, and step the intensity down in repeatable amounts. A desk lamp alone cannot do that.",
    directions: [
      {
        title: "Light intensity vs. rate",
        text: "Stack 0 to 4 layers of screen mesh between the lamp and the beaker to step the light down, and time how fast disks float.",
      },
      {
        title: "Light color vs. rate",
        text: "Put red, green or blue filters over the lamp and compare which wavelengths drive photosynthesis best.",
      },
      {
        title: "CO₂ supply",
        text: "Change the sodium bicarbonate concentration to change how much carbon dioxide the leaf disks can use.",
      },
      {
        title: "Temperature",
        text: "Use a water bath to hold the beaker at different temperatures and see where the rate peaks.",
      },
    ],
    gear: ["black-box", "mesh-frames"],
    kit: [
      { id: "black-box", qty: 1 }, { id: "mesh-frames", qty: 1 }, { id: "beaker", qty: 3 }, { id: "petri", qty: 4 },
      { id: "balance", qty: 1 }, { id: "cylinder", qty: 1 }, { id: "stopwatch", qty: 1 },
    ],
    caseStudy: {
      title: "Reuse in action",
      text: "This setup reuses the same Black Box first built for the bubble project, with a new lid insert for the lamp. One box, two research projects, zero new cardboard.",
    },
  },
];

window.SAMPLES = [
  {
    id: "black-box",
    code: "BX-01",
    name: "Black Box",
    status: "Available",
    image: "assets/img/black-box.webp",
    short: "A light-tight enclosure with a matte black interior.",
    description:
      "A cardboard enclosure painted matte black inside, with a camera port and an access port. It blocks room reflections so only the light you choose reaches your sample.",
    specs: [
      ["Material", "Recycled cardboard, matte black paint"],
      ["Ports", "1 camera port, 1 access port"],
      ["Best with", "Phone camera on a stand"],
    ],
    usedIn: ["bubbles", "photosynthesis"],
    loops: 2,
    price: 50,
    stock: 2,
  },
  {
    id: "light-table",
    code: "LT-01",
    name: "Diffuse Light Table",
    status: "Available",
    image: "assets/img/light-table.webp",
    short: "Turns a phone flashlight into an even, white light source.",
    description:
      "A cardboard frame sealed on top with taped white paper. Place a phone flashlight underneath facing up and the paper spreads it into a soft, uniform white surface, which gives bubbles clean, saturated interference colors.",
    specs: [
      ["Material", "Recycled cardboard, white paper, clear tape"],
      ["Light source", "Any phone flashlight"],
      ["Best with", "Black Box, black backdrop cloth"],
    ],
    usedIn: ["bubbles"],
    loops: 1,
    price: 30,
    stock: 3,
  },
  {
    id: "mesh-frames",
    code: "MF-01",
    name: "Mesh Dimmer Frames",
    status: "Prototype",
    image: null,
    short: "Stackable mesh layers that step light intensity down.",
    description:
      "A set of frames that slide into the Black Box between the lamp and the sample. Each layer of screen mesh cuts the light by a repeatable amount, and a slide-out shutter starts the exposure on cue.",
    specs: [
      ["Layers", "0 to 4 mesh frames + 1 shutter"],
      ["Lamp", "9 W LED desk lamp, fixed distance"],
      ["Best with", "Black Box, water bath tray"],
    ],
    usedIn: ["photosynthesis"],
    loops: 0,
    price: 40,
    stock: 0,
  },
];

/* Standard lab equipment. Prices are per week, in SITE.currency.
   Photos are from Wikimedia Commons; see CREDITS below and credits.html. */
window.LAB = [
  { id: "beaker", code: "GL-01", name: "Glass Beaker, 100 mL", category: "Glassware", price: 5, stock: 40, image: "assets/img/lab/beaker.jpg", short: "Borosilicate glass with printed graduations. For mixing and holding solutions.", fit: "cover", credit: {"title": "Glass 100ml beaker.jpg", "author": "Lilly_M", "license": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Glass_100ml_beaker.jpg"} },
  { id: "cylinder", code: "GL-02", name: "Graduated Cylinder, 100 mL", category: "Glassware", price: 8, stock: 20, image: "assets/img/lab/cylinder.jpg", short: "Measures liquid volume to ±1 mL. Ideal for mixing recipes in exact ratios.", credit: {"title": "Glass graduated cylinder-250ml 1.jpg", "author": "Lilly_M", "license": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Glass_graduated_cylinder-250ml_1.jpg"} },
  { id: "flask", code: "GL-03", name: "Erlenmeyer Flask, 250 mL", category: "Glassware", price: 8, stock: 20, image: "assets/img/lab/flask.jpg", short: "Narrow neck reduces splashing when swirling or heating solutions.", fit: "cover", credit: {"title": "Glass Conical Flask.jpg", "author": "Srini297", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Glass_Conical_Flask.jpg"} },
  { id: "petri", code: "GL-04", name: "Petri Dish, 90 mm", category: "Glassware", price: 3, stock: 60, image: "assets/img/lab/petri.jpg", short: "Glass dish with lid. For cultures, seed germination and leaf disk assays.", fit: "cover", credit: {"title": "Petri dish containing Sodium Chloride.jpg", "author": "Roi.Frvr", "license": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Petri_dish_containing_Sodium_Chloride.jpg"} },
  { id: "testtube", code: "GL-05", name: "Test Tubes (10) with Rack", category: "Glassware", price: 15, stock: 12, image: "assets/img/lab/testtube.jpg", short: "Ten glass test tubes and a rack, for running several samples side by side.", credit: {"title": "Reagenzgläser.png", "author": "MediaLab TH Köln", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Reagenzgl%C3%A4ser.png"} },
  { id: "dropper", code: "GL-06", name: "Glass Droppers (5)", category: "Glassware", price: 5, stock: 15, image: "assets/img/lab/dropper.jpg", short: "Add liquids a drop at a time, such as indicators or dish soap.", fit: "cover", credit: {"title": "Pasteur Pipets.jpg", "author": "Beliason", "license": "CC BY 2.5", "source": "https://commons.wikimedia.org/wiki/File:Pasteur_Pipets.jpg"} },
  { id: "funnel", code: "GL-07", name: "Glass Funnel", category: "Glassware", price: 3, stock: 15, image: "assets/img/lab/funnel.jpg", short: "Pour or filter liquids into narrow containers without spills.", credit: {"title": "Funnel MET DP234124.jpg", "author": "an unknown author", "license": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Funnel_MET_DP234124.jpg"} },
  { id: "rod", code: "GL-08", name: "Glass Stirring Rods (5)", category: "Glassware", price: 2, stock: 30, image: "assets/img/lab/rod.jpg", short: "Stir solutions evenly without adding bubbles, such as dissolving glycerin or baking soda.", fit: "cover", credit: {"title": "Glasstab.png", "author": "MediaLab TH Köln", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Glasstab.png"} },
  { id: "thermometer", code: "MS-01", name: "Digital Thermometer", category: "Measuring", price: 15, stock: 10, image: "assets/img/lab/thermometer.jpg", short: "Probe thermometer reading to 0.1 °C. For water baths and solutions.", credit: {"title": "2023 Termometr kuchenny.jpg", "author": "Jacek Halicki", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:2023_Termometr_kuchenny.jpg"} },
  { id: "balance", code: "MS-02", name: "Electronic Balance, 0.01 g", category: "Measuring", price: 40, stock: 4, image: "assets/img/lab/balance.jpg", short: "Weigh powders and small samples precisely, such as baking soda for NaHCO₃ solutions.", credit: {"title": "Electronic Scale; from a science laboratory in Abuja, Nigeria.png", "author": "Frankincense Diala", "license": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Electronic_Scale;_from_a_science_laboratory_in_Abuja,_Nigeria.png"} },
  { id: "caliper", code: "MS-03", name: "Digital Caliper", category: "Measuring", price: 15, stock: 6, image: "assets/img/lab/caliper.jpg", short: "Measures lengths and diameters to 0.01 mm, such as bubble rings or leaf disks.", credit: {"title": "2020 Suwmiarka cyfrowa.jpg", "author": "Jacek Halicki", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:2020_Suwmiarka_cyfrowa.jpg"} },
  { id: "stopwatch", code: "MS-04", name: "Digital Stopwatch", category: "Measuring", price: 10, stock: 8, image: "assets/img/lab/stopwatch.jpg", short: "Time reactions, floating leaf disks or bubble lifetimes to 0.01 s.", credit: {"title": "Stoppuhr digital noBG.jpg", "author": "Lesselich", "license": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Stoppuhr_digital_noBG.jpg"} },
  { id: "magnifier", code: "MS-05", name: "Magnifying Glass", category: "Measuring", price: 5, stock: 10, image: "assets/img/lab/magnifier.jpg", short: "Look closely at leaf surfaces, crystals or film textures.", credit: {"title": "Magnifying glass.jpg", "author": "Tomomarusan", "license": "CC BY 2.5", "source": "https://commons.wikimedia.org/wiki/File:Magnifying_glass.jpg"} },
  { id: "stand", code: "SP-01", name: "Retort Stand with Clamp", category: "Support & Safety", price: 20, stock: 8, image: "assets/img/lab/stand.jpg", short: "Hold a phone, lamp or flask steady at an exact height.", credit: {"title": "Retort stand with a burette clamp.jpg", "author": "Tsaenmai", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Retort_stand_with_a_burette_clamp.jpg"} },
  { id: "washbottle", code: "SP-02", name: "Wash Bottle, 500 mL", category: "Support & Safety", price: 5, stock: 10, image: "assets/img/lab/washbottle.jpg", short: "Squeeze bottle for rinsing glassware and topping up distilled water.", fit: "cover", credit: {"title": "Wash bottle.jpg", "author": "Kessaya.gae", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Wash_bottle.jpg"} },
  { id: "goggles", code: "SP-03", name: "Safety Glasses", category: "Support & Safety", price: 5, stock: 20, image: "assets/img/lab/goggles.jpg", short: "Clear eye protection for anyone handling solutions. One pair per person.", credit: {"title": "Schutzbrille DSCF6373.JPG", "author": "Martina Nolte", "license": "CC BY-SA 3.0 de", "source": "https://commons.wikimedia.org/wiki/File:Schutzbrille_DSCF6373.JPG"} },
];

window.STATUSES = [
  { key: "submitted", label: "Submitted", note: "We received your request." },
  { key: "reviewing", label: "Reviewing", note: "We are checking feasibility and safety." },
  { key: "building", label: "Building", note: "Your gear is being made or prepared." },
  { key: "ready", label: "Ready for pickup", note: "Collect it at the agreed time." },
  { key: "in-use", label: "In use", note: "Good luck with your experiment." },
  { key: "returned", label: "Returned", note: "Thanks! We are inspecting it." },
  { key: "reused", label: "Back in the library", note: "Refurbished and ready for the next team." },
];

/* Other photos used on the site that need attribution (shown on credits.html). */
window.PHOTOS = [
  { name: "Photosynthesis course photo", image: "assets/img/leaf-disks.jpg", credit: {"title": "Measuring Photosynthesis.jpg", "author": "PappasBiology", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Measuring_Photosynthesis.jpg"} },
  { name: "Home page banner: leaves", image: "assets/img/leaf-light.jpg", credit: {"title": "Backlit (14234047217).jpg", "author": "Susanne Nilsson", "license": "CC BY-SA 2.0", "source": "https://commons.wikimedia.org/wiki/File:Backlit_(14234047217).jpg"} },
];

/* Gear passports: each item's life so far (sample data for this demo).
   lent     = times a piece of this item has gone out on loan (all units together)
   repairs  = repairs and refurbishments so far
   newPrice = what a team would pay to buy one new, in SITE.currency (estimate)
   kg       = weight of one piece, used to estimate new gear not made
   end      = what happens when a piece can't be repaired
   story    = life history, newest last (custom gear only) */
window.PASSPORT = {
  "black-box": {
    lent: 7, repairs: 2, newPrice: 600, kg: 1.2,
    material: "Recycled cardboard, water-based matte black paint",
    end: "Ports and hardware move to the next box; cardboard goes to paper recycling.",
    story: [
      ["2025 Sep", "Built from delivery boxes for our soap bubble project."],
      ["2025 Nov", "First loans: about three other groups borrowed it."],
      ["2026 Mar", "Worn lid re-cut and the inside repainted."],
      ["2026 Sep", "New lamp insert added for photosynthesis. No new box built."],
      ["2026 Dec", "Out on loan for the floating leaf disk assay."],
    ],
  },
  "light-table": {
    lent: 5, repairs: 1, newPrice: 500, kg: 0.8,
    material: "Recycled cardboard, white paper, clear tape",
    end: "Paper top is replaced when it yellows; the frame is reused or recycled.",
    story: [
      ["2025 Sep", "Built alongside the Black Box for bubble colors."],
      ["2026 Jan", "Paper top replaced after five loans."],
      ["2026 Oct", "Second unit made from a returned box's offcuts."],
    ],
  },
  "mesh-frames": {
    lent: 0, repairs: 0, newPrice: 400, kg: 0.5,
    material: "Window-screen offcuts, cardboard frames",
    end: "Designed to come apart: mesh and frames are separated for reuse.",
    story: [
      ["2026 Nov", "Prototype built from leftover window-screen mesh."],
      ["Next", "Testing in the Black Box, then into the library."],
    ],
  },
  beaker:      { lent: 96,  repairs: 0, newPrice: 120,  kg: 0.07, material: "Borosilicate glass",            end: "Chipped glass goes to glass recycling." },
  cylinder:    { lent: 44,  repairs: 0, newPrice: 250,  kg: 0.15, material: "Borosilicate glass",            end: "Cracked cylinders go to glass recycling." },
  flask:       { lent: 38,  repairs: 0, newPrice: 180,  kg: 0.12, material: "Borosilicate glass",            end: "Cracked flasks go to glass recycling." },
  petri:       { lent: 150, repairs: 0, newPrice: 60,   kg: 0.08, material: "Soda-lime glass",               end: "Broken dishes go to glass recycling." },
  testtube:    { lent: 22,  repairs: 3, newPrice: 450,  kg: 0.6,  material: "Glass tubes, wooden rack",      end: "Broken tubes are replaced one by one; the rack stays in use." },
  dropper:     { lent: 30,  repairs: 2, newPrice: 150,  kg: 0.05, material: "Glass, rubber bulbs",           end: "Worn bulbs are replaced; the glass is reused." },
  funnel:      { lent: 18,  repairs: 0, newPrice: 120,  kg: 0.1,  material: "Glass",                         end: "Broken funnels go to glass recycling." },
  rod:         { lent: 64,  repairs: 0, newPrice: 100,  kg: 0.06, material: "Glass",                         end: "Broken rods go to glass recycling." },
  thermometer: { lent: 21,  repairs: 4, newPrice: 350,  kg: 0.08, material: "Steel probe, plastic body",     end: "Batteries are replaced; dead units go to e-waste collection." },
  balance:     { lent: 14,  repairs: 2, newPrice: 1800, kg: 0.6,  material: "Plastic body, steel pan",       end: "Recalibrated each loop; dead units go to e-waste collection." },
  caliper:     { lent: 11,  repairs: 1, newPrice: 600,  kg: 0.15, material: "Stainless steel",               end: "Batteries are replaced; steel is recycled at end of life." },
  stopwatch:   { lent: 19,  repairs: 2, newPrice: 300,  kg: 0.07, material: "Plastic, electronics",          end: "Batteries are replaced; dead units go to e-waste collection." },
  magnifier:   { lent: 15,  repairs: 0, newPrice: 150,  kg: 0.1,  material: "Glass lens, plastic handle",    end: "Lenses are kept as spare parts." },
  stand:       { lent: 17,  repairs: 1, newPrice: 900,  kg: 2.5,  material: "Steel",                         end: "Clamps are swapped when worn; steel is recycled at end of life." },
  washbottle:  { lent: 20,  repairs: 0, newPrice: 120,  kg: 0.08, material: "LDPE plastic",                  end: "Cracked bottles go to plastic recycling." },
  goggles:     { lent: 48,  repairs: 0, newPrice: 200,  kg: 0.05, material: "Polycarbonate",                 end: "Cleaned after every loan; scratched lenses are retired." },
};

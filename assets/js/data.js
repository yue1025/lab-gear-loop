/* Site content. Edit this file to change the brand name, experiments and samples. */

window.SITE = {
  // Temporary brand: replace when the company name and logo are decided.
  brand: "Untitled Lab",
  tagline: "Custom lab gear for student research. Borrowed, returned, reused.",
  email: "hello@example.com",
};

window.COURSES = [
  {
    id: "bubbles",
    course: "Natural Science Inquiry & Practice",
    title: "Soap Bubbles",
    subtitle: "Thin-film interference",
    image: "assets/img/bubble.jpg",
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
  },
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

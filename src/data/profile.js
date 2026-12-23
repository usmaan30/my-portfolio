import partyGame from "../assests/portfolio/party-game.webp";
import rapidKurier from "../assests/portfolio/rapid-kurier.webp";
import shopifySections from "../assests/portfolio/shopify-sections.webp";
import topWorldHotel from "../assests/portfolio/top-world-hotel.webp";

// Everything you are likely to update lives in this file.

export const profile = {
  name: "Usman Munir",
  email: "usmanmunir1008@gmail.com",
  linkedin: "https://www.linkedin.com/in/osmanmunir/",
  github: "https://github.com/usmaan30",
  // Files in the public folder are served from the site root.
  resume: "/Usman_Munir_Full_Stack_Developer_CV.pdf",
  // To show your photo: put it in the public folder as photo.jpg,
  // then change null to "/photo.jpg".
  photo: null,
};

// Shown large, in this order. An image, live link and code link are all optional.
export const featuredProjects = [
  {
    title: "Merryturn party game shows",
    description:
      "Survey-style party games that run in the browser and work offline, for playing on a TV or over Zoom. Hosts can edit the questions. I built them with Claude Code, directing and reviewing its work, and sell them on Etsy in four editions.",
    tech: "React, TypeScript and Tailwind CSS",
    image: partyGame,
    live: "https://www.etsy.com/listing/4641550197",
    liveLabel: "View on Etsy",
  },
  {
    title: "Rapid Kurier GmbH",
    description:
      "A website for a courier company in Rüsselsheim, Germany. Visitors can switch between German and English, read about each service and send an enquiry straight to the business.",
    tech: "React, Tailwind CSS and React i18n",
    image: rapidKurier,
    live: "https://rapidkurier.netlify.app/",
    code: "https://github.com/usmaan30/rapid-kurier_react",
  },
  {
    title: "Top World Hotel",
    description:
      "A collection of boutique and luxury hotels around the world, which I worked on at Dev Paragon. I built the hotel listing and detail pages, the search and filters, and reusable components used across the site.",
    tech: "Vue.js and Tailwind CSS",
    image: topWorldHotel,
    live: "https://www.topworldhotel.com/",
  },
  {
    title: "Shopify sections",
    description:
      "An assignment for a Shopify developer role: a custom banner and product grid for the Dawn theme. Each product opens in a popup where shoppers pick a size and color and add it to the cart.",
    tech: "Liquid and vanilla JavaScript",
    image: shopifySections,
  },
];

export const moreProjects = [
  {
    title: "Adopt Me",
    description:
      "A pet adoption app. Search by location, animal and breed, then open a pet to see its details.",
    tech: "React",
    live: "https://adopt-mee-please.netlify.app/",
    code: "https://github.com/usmaan30/adopt-me",
  },
  {
    title: "Used car marketplace",
    description:
      "A practice interface for browsing cars, with filters, sorting, and grid and list views.",
    tech: "React and Tailwind CSS",
  },
];

export const skills = [
  {
    group: "Frontend",
    items:
      "HTML, CSS, JavaScript, TypeScript, React.js, Next.js, Vue.js, Inertia.js, Tailwind CSS",
  },
  {
    group: "Backend and database",
    items: "Next.js API routes, PostgreSQL, SQL",
  },
  {
    group: "Shopify",
    items:
      "Dawn customization, custom sections, product and collection templates",
  },
  { group: "Tools", items: "GitHub, Claude Code, Codex, Trello, ClickUp" },
];

export const jobs = [
  {
    role: "Frontend Developer",
    place: "Dev Paragon, Multan",
    dates: "Jan 2025 to Sep 2026",
    points: [
      "Built user interfaces with React.js, Vue.js, Inertia.js and Tailwind CSS, including Top World Hotel.",
      "Turned design files into responsive pages and reusable components.",
      "Tested across browsers and devices before release, and reported and fixed interface bugs.",
      "Used Claude Code and Codex for AI-assisted development, writing guidelines for the AI and reviewing its code before using it.",
    ],
  },
  {
    role: "Frontend Developer (internship)",
    place: "128 Technologies, Islamabad",
    dates: "Jul 2023 to Aug 2023",
    points: [
      "Built interfaces with React.js and Tailwind CSS, working closely with designers.",
      "Fixed responsive layout issues across mobile, tablet and desktop.",
    ],
  },
];

export const education = [
  {
    title: "Bachelor's in Computer Science",
    place: "Air University, Islamabad",
    dates: "2020 to 2024",
  },
  {
    title: "Front-End Developer Professional Certificate",
    place: "Meta",
    dates: "Jul 2024",
    link: "https://coursera.org/share/c1d70553817265acd2e430537acf1ffa",
  },
  {
    title: "JavaScript Essentials 1",
    place: "Cisco Networking Academy",
    dates: "Aug 2023",
    link: "https://www.credly.com/badges/f4793357-2fea-4667-a75b-c23bc285f10f",
  },
  {
    title: "Fundamentals of Digital Marketing",
    place: "Google Digital Garage",
    dates: "Jul 2022",
  },
  {
    title: "HTML, CSS and JavaScript for Web Developers",
    place: "Johns Hopkins University, on Coursera",
    dates: "Jul 2022",
    link: "https://coursera.org/share/bced42580c0ae4ff95fd357e4c58ae1a",
  },
];

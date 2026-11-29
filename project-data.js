// All project content lives here. To add a project, add one more entry.
const PROJECTS = {
    nestora: {
    label: "Internship Project · Velacres",
    title: "Nestora",
    tagline: "Property discovery by lifestyle “vibe”",
    problem:
      "Property sites make buyers filter by numbers alone. People actually choose homes by how life would feel there: sunlit mornings, pet-friendly streets, quiet evenings.",
    solution:
      "A multi-page property listing website where buyers search by lifestyle vibe alongside area, type and budget. Designed around an editorial “Arch & Paper” concept: arch-framed images on a warm cream palette. Built from scratch with plain HTML, CSS and JavaScript.",
    features: [
      "Vibe-first search with filters for neighborhood, type, price, bedrooms and bathrooms",
      "Shareable filter URLs and keyword search with instant suggestions",
      "Vibe quiz that matches you to homes with a match percentage",
      "Compare up to 3 homes side by side, with the best value highlighted",
      "Interactive map with price pins (Leaflet and OpenStreetMap)",
      "Property pages with gallery, day/night toggle and monthly payment calculator",
      "Favorites, recently viewed homes and a Saved page",
      "List-a-property form with photo upload and live preview",
      "Light, dark and auto modes, plus text size and reduced-motion settings",
      "Custom arch-curtain page transitions and scroll animations"
    ],
    impact: [
      { value: "12", label: "Pages, all hand-coded" },
      { value: "0", label: "Frameworks, themes or templates" }
    ],
    stack: ["HTML", "CSS", "JavaScript", "Leaflet", "OpenStreetMap", "localStorage"],
    links: [
      { label: "Live site ↗", url: "https://sinch12345.github.io/property-listing-site", primary: true },
      { label: "GitHub", url: "https://github.com/sinch12345/property-listing-site" },
      { label: "AI-built version (comparison)", url: "https://pixel-perfect-scene-68.lovable.app" }
    ]
  },
    "cycle-tracker": {
    label: "Mobile App",
    title: "Cycle Tracker",
    tagline: "A private, offline-first period tracking app",
    problem:
      "Period trackers hold some of the most personal data a person has, yet many send it to the cloud. People deserve predictions and insights without giving up their privacy.",
    solution:
      "A mobile app built with React Native and Expo that keeps cycle data on the device. It predicts cycles, ovulation and fertile windows, and offers an on-device assistant that needs no AI service or internet.",
    features: [
      "Cycle, ovulation and fertile window predictions",
      "Calendar with period logging",
      "Daily log for flow, symptoms, mood and notes",
      "Insights on cycle history, common symptoms and moods",
      "Optional PIN and biometric lock",
      "Period reminders",
      "Data export and one-tap delete",
      "Optional end-to-end encrypted partner sharing, off by default",
      "Aura: an on-device assistant with no AI service and no internet needed"
    ],
    impact: [
      { value: "0", label: "AI services needed for the Aura assistant" },
      { value: "On-device", label: "Cycle data stays on your phone" }
    ],
    stack: ["React Native", "Expo", "TypeScript"],
    links: [
      { label: "GitHub ↗", url: "https://github.com/sinch12345/cycle-tracker", primary: true }
    ]
  },
    reviewpulse: {
    label: "Full-Stack Project",
    title: "ReviewPulse",
    tagline: "Turn 1-star reviews into 5-star customer experiences",
    problem:
      "E-commerce sellers on Amazon and Shopify get more reviews than they can answer. Unanswered negative reviews hurt the brand, and replying by hand takes time.",
    solution:
      "Paste in a batch of reviews and the app runs sentiment analysis on each one, shows a confidence score, and writes a suggested reply tailored to the sentiment. A reactive 3D avatar shows the overall sentiment mix.",
    features: [
      "Batch review input, one review per line",
      "Sentiment classification with a confidence score",
      "Suggested reply generated for every review",
      "Reactive 3D avatar that visualizes the sentiment mix",
      "Backend API deployed on Vercel"
    ],
    impact: [
      { value: "$29/mo", label: "Proposed subscription price" },
      { value: "3D", label: "Reactive avatar built with Three.js" }
    ],
    stack: ["Flask", "Python", "VADER", "JavaScript", "Three.js", "Vercel"],
    links: [
      { label: "Live demo ↗", url: "https://sinch12345.github.io/internet-mirror/", primary: true },
      { label: "GitHub", url: "https://github.com/sinch12345/internet-mirror" }
    ]
  }
};
// src/data/projects.js
// All portfolio text, links and images live here. Edit this file to change the site.
// Images go in /public/screens. Set an image to null to show a placeholder frame instead.

export const site = {
  name: "Jan Egil Staff",
  studio: "Qup DA",
  role: "App developer",
  location: "Norway",
  email: "jan.egil.staff@qupda.com",
  intro:
    "I build complete apps on my own: the iPhone and Android app, the web app and the server behind them. Here are five of them, each one designed, built and shipped by me.",
};

export const projects = [
  {
    id: "space",
    name: "Qup Space",
    tagline: "Watch the work move.",
    accent: "#6D5EFC",
    accentSoft: "#1C1748",
    dark: true, // the app and site use a dark "night" look
    icon: "/screens/space-icon.png",
    // Shown in the phones at the top of the page instead of the first screenshot
    hero: { src: "/screens/space-hero.webp", alt: "Qup Space projects screen with progress for each project" },
    banner: { src: "/screens/space-cover.webp", alt: "Qup Space board on the web, with the Today and Inbox screens on two phones" },
    description: [
      "Qup Space is a shared board for small teams. Projects, tasks and the conversation about them live in one place, and every change shows up live: when someone drags a card to Done, everyone else sees it land, on the web and on their phone.",
      "It is the largest of my apps: an iPhone and Android app, a web app with board, list and calendar views, and a Node.js API that pushes updates over WebSockets and sends push notifications and email. It is free, and anyone can try it without an account: the demo opens a sample workspace that resets every night.",
    ],
    features: [
      {
        title: "Live boards",
        text: "Drag a card and everyone sees it move, and you can see who else is looking at the same board.",
      },
      {
        title: "Board, list and calendar",
        text: "Three views of the same tasks on the web. On the phone, one column per screen that you swipe between.",
      },
      {
        title: "Today and inbox",
        text: "What's due and overdue across every project, and one inbox for assignments, moves, comments and mentions.",
      },
      {
        title: "Comments and @mentions",
        text: "Talk about the work on the task itself, and mention a teammate to make sure they see it.",
      },
      {
        title: "Search everything",
        text: "⌘K on the web finds tasks, projects and people. Type a key like WEB-12 to jump straight to a task.",
      },
      {
        title: "Made for real teams",
        text: "Owners, admins, members and guests, email invites, push notifications you choose, and the history of every change.",
      },
    ],
    screens: [
      { src: "/screens/space-projects.webp", alt: "Qup Space projects with progress for each" },
      { src: "/screens/space-today.webp", alt: "Qup Space Today screen with overdue and upcoming tasks" },
      { src: "/screens/space-inbox.webp", alt: "Qup Space inbox with assignments, moves and comments" },
    ],
    web: {
      url: "space.qupda.com",
      // Several web screenshots are shown side by side. `live` shows an animated component instead of an image.
      shots: [
        // Live copy of the animated board on the space.qupda.com front page
        { live: "space-board", alt: "Qup Space board where three people move tasks between To do, In progress and Done" },
        { src: "/screens/space-web-dashboard.webp", alt: "Qup Space home on the web: tasks assigned to me, due dates and progress for each project" },
      ],
    },
    links: [
      // No href = shown as a muted pill. Add the store URLs when the app is live.
      { label: "App Store (soon)", href: null },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.qup.space" },
      { label: "space.qupda.com", href: "https://space.qupda.com" },
    ],
    stack: ["Expo Router / React Native", "Next.js", "Node.js / Express", "Socket.IO", "MongoDB", "zod", "DigitalOcean", "Vercel"],
  },
  {
    id: "recover",
    name: "Qup Recover",
    tagline: "A daily companion for recovery from substance use.",
    accent: "#4A7AB5",
    accentSoft: "#DCE6F2",
    icon: "/screens/recover-icon.png",
    description: [
      "Recovery looks different for everyone. Qup Recover gives people a calm place to check in every day: what they used, how strong the cravings were, their mood and wellbeing, side effects and medication.",
      "Over time the check-ins become a calendar and a diary that show patterns at a glance. When the person is ready, they can share their data with a doctor or counsellor using a one-time code. The clinician opens it in the web dashboard, with graphs, summaries and a PDF export.",
    ],
    features: [
      {
        title: "Daily check-ins",
        text: "Substances, cravings, mood, wellbeing, side effects and notes in under a minute.",
      },
      {
        title: "Calendar and diary",
        text: "Each day is coloured by craving level, with a monthly summary and breakdown.",
      },
      {
        title: "Validated questionnaires",
        text: "GAD-7, PHQ-9, AUDIT, DAST-10, CAGE and readiness to change.",
      },
      {
        title: "Medications and reminders",
        text: "Track medicines taken each day and get notified when it's time.",
      },
      {
        title: "Share with a clinician",
        text: "A one-time code opens the data in a web dashboard with graphs and PDF export.",
      },
      {
        title: "Private by design",
        text: "PIN lock, light and dark themes, and 12 languages.",
      },
    ],
    screens: [
      { src: "/screens/recover-home.webp", alt: "Qup Recover home screen with 30-day summary" },
      { src: "/screens/recover-diary.webp", alt: "Qup Recover calendar coloured by craving level" },
      { src: "/screens/recover-login.webp", alt: "Qup Recover sign-in screen" },
    ],
    web: {
      url: "recover.qupda.com",
      // Several web screenshots are shown side by side
      shots: [
        { src: "/screens/recover-web-calendar.webp", alt: "Qup Recover doctor view: wellness index and calendar" },
        { src: "/screens/recover-web-graphs.webp", alt: "Qup Recover doctor view: sober streaks and substance mix" },
      ],
    },
    links: [
      { label: "App Store", href: "https://apps.apple.com/app/id6762452909" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.qupda.recover" },
      { label: "recover.qupda.com", href: "https://recover.qupda.com" },
    ],
    stack: ["Expo / React Native", "Next.js", "Node.js API", "MongoDB", "Recharts"],
  },
  {
    id: "pulse",
    name: "Qup Pulse",
    tagline: "What's happening right around you.",
    accent: "#E8457F",
    accentSoft: "#2A1650",
    dark: true, // this section uses the app's own dark look
    icon: "/screens/pulse-icon.png",
    banner: { src: "/screens/pulse-hero.webp", alt: "Two people watching the sunset over a city" },
    description: [
      "Qup Pulse is the pulse of whatever neighbourhood you're in. Post to the people who are actually near you, and see what's happening right now, whether you're in Bergen, Berlin or Bangkok.",
      "The feed ranks posts by how close to you they were made, and you decide the range: just the blocks around you or the whole world. When you meet someone interesting, you can follow them, chat, or start a voice or video call, on your phone or at pulse.qupda.com.",
    ],
    features: [
      {
        title: "Local or global",
        text: "Set your feed to the streets around you or the whole world, whenever you like.",
      },
      {
        title: "Right now",
        text: "Posts are about the present moment, from the people sharing your space.",
      },
      {
        title: "People nearby",
        text: "Check in to be found by people close by. You can also pick a place by hand.",
      },
      {
        title: "Chat and calls",
        text: "Messages plus voice and video calls with the people you've matched with.",
      },
      {
        title: "Built for safety",
        text: "Report and block in one tap. Your profile shows your area, never your exact position.",
      },
      {
        title: "Phone and web",
        text: "The same account on iPhone, Android and pulse.qupda.com, in 12 languages.",
      },
    ],
    screens: [
      { src: "/screens/pulse-splash.webp", alt: "Qup Pulse start screen" },
      { src: "/screens/pulse-feed.webp", alt: "Qup Pulse local feed" },
      { src: "/screens/pulse-profile.webp", alt: "Qup Pulse profile page" },
    ],
    web: {
      url: "pulse.qupda.com",
      // Several web screenshots are shown side by side
      shots: [
        { src: "/screens/pulse-web-discover.webp", alt: "Qup Pulse on the web: people nearby in Bergen" },
        { src: "/screens/pulse-web-feed.webp", alt: "Qup Pulse on the web: the nearby feed" },
      ],
    },
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/qup-pulse/id6790453535" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.qup.pulse" },
      { label: "pulse.qupda.com", href: "https://pulse.qupda.com" },
    ],
    stack: ["Expo / React Native", "WebRTC", "Next.js", "Node.js API", "MongoDB", "DigitalOcean"],
  },
  {
    id: "asi",
    name: "Qup ASI",
    tagline: "When could AI surpass us?",
    accent: "#8B6CFF",
    accentSoft: "#1B1748",
    dark: true, // the app and site are dark, like this section
    icon: "/screens/asi-icon.png",
    description: [
      "Qup ASI is a guide to artificial superintelligence: AI that could one day far exceed human ability. It explains the ideas behind the debate in plain language and gathers what the experts actually predict, so anyone can follow one of the big questions of our time.",
      "Forecasts from surveys, professional forecasters and AI lab leaders sit side by side on one chart, each showing the year it gives roughly even odds, with a link to the source. A timeline runs from Turing to today, and a directory covers the labs, researchers and government institutes working on it. The app and asi.qupda.com read from the same API.",
    ],
    features: [
      {
        title: "Key ideas explained",
        text: "Definitions, theory, safety, governance and capability, in plain language.",
      },
      {
        title: "Expert forecasts",
        text: "Surveys, forecasters and lab leaders on one chart, with every source linked.",
      },
      {
        title: "Timeline since 1950",
        text: "The papers, books and events that shaped thinking about superintelligence.",
      },
      {
        title: "Who is working on it",
        text: "Frontier labs, safety researchers and government institutes.",
      },
      {
        title: "Search everything",
        text: "One search across concepts, forecasts, organizations and milestones.",
      },
      {
        title: "35 languages",
        text: "From Norwegian to Japanese, including right-to-left Arabic and Hebrew.",
      },
    ],
    screens: [
      { src: "/screens/asi-explore.webp", alt: "Qup ASI explore screen with key concepts" },
      { src: "/screens/asi-forecasts.webp", alt: "Qup ASI forecast chart" },
      { src: "/screens/asi-orgs.webp", alt: "Qup ASI organizations working on superintelligence" },
    ],
    web: {
      url: "asi.qupda.com",
      // Several web screenshots are shown side by side
      shots: [
        { src: "/screens/asi-web-home.webp", alt: "asi.qupda.com home page: When could AI surpass us?" },
        { src: "/screens/asi-web-forecasts.webp", alt: "asi.qupda.com forecasts: expert predictions on one chart" },
      ],
    },
    links: [
      // No href = shown as a muted pill. Add the store URLs when the app is live.
      { label: "App Store", href: "https://apps.apple.com/app/id6829129341" },
      { label: "Google Play (soon)", href: null },
      { label: "asi.qupda.com", href: "https://asi.qupda.com" },
    ],
    stack: ["Expo Router / React Native", "Next.js", "Node.js API", "i18next", "DigitalOcean", "Vercel"],
  },
  {
    id: "dating",
    name: "Qup Dating",
    tagline: "Match. Connect. Love.",
    accent: "#EC1C5C",
    accentSoft: "#3A0C24",
    dark: true, // the app and site use a dark rose look
    icon: "/screens/dating-icon.png",
    // Shown in the phones at the top of the page instead of the first screenshot
    hero: { src: "/screens/dating-hero.webp", alt: "Qup Dating Discover screen with a profile card to swipe" },
    description: [
      "Qup Dating is a dating app for meeting people near you, in your own language. Swipe through profiles with photos, prompts and interests, see who already likes you, and when it's a match, chat and video call in the app or at dating.qupda.com.",
      "Behind it is an iPhone and Android app and a website on the same account, and a Node.js API with live chat over WebSockets and video calls that work between phone and browser. New photos are checked automatically before others see them, and reports land in an admin tool. It speaks 35 languages, including right-to-left Arabic and Hebrew.",
    ],
    features: [
      {
        title: "Swipe and Likes You",
        text: "Swipe through people or open the whole profile. Likes You shows who already liked you, so one tap makes a match.",
      },
      {
        title: "Profiles with personality",
        text: "Photos, prompts, interests and what you're looking for, and a verified badge for people who show it's really them.",
      },
      {
        title: "Live chat",
        text: "Typing and read receipts, reactions, photos and GIFs, and you can delete a message for both of you.",
      },
      {
        title: "Video calls",
        text: "Call a match from the app or the website, iPhone to Android to browser, once you've both written.",
      },
      {
        title: "Built for safety",
        text: "Report and block in one tap, gentle warnings about common scams, and photos checked for nudity.",
      },
      {
        title: "35 languages",
        text: "The whole app and site, from Norwegian to Japanese, with sign-in by email, Google or Apple.",
      },
    ],
    screens: [
      { src: "/screens/dating-likes.webp", alt: "Qup Dating Likes You: people who already liked you" },
      { src: "/screens/dating-matches.webp", alt: "Qup Dating new matches" },
      { src: "/screens/dating-chat.webp", alt: "Qup Dating chat with a reaction and a deleted message" },
    ],
    web: {
      url: "dating.qupda.com",
      // Several web screenshots are shown side by side
      shots: [
        { src: "/screens/dating-web-home.webp", alt: "dating.qupda.com front page: Match. Connect. Love." },
        { src: "/screens/dating-web-discover.webp", alt: "Qup Dating on the web: Discover with a profile card" },
      ],
    },
    links: [
      // No href = shown as a muted pill. Add the store URLs when the app is live.
      { label: "App Store (coming soon)", href: null },
      { label: "Google Play (coming soon)", href: null },
      { label: "dating.qupda.com", href: "https://dating.qupda.com" },
    ],
    stack: ["Expo Router / React Native", "Next.js", "Node.js / Express", "Socket.IO", "LiveKit", "MongoDB", "Cloudinary", "DigitalOcean", "Vercel"],
  },
];

export const skills = [
  {
    title: "Mobile apps",
    text: "One codebase in Expo and React Native for iPhone and Android, taken all the way through App Store and Google Play review.",
  },
  {
    title: "Web apps",
    text: "Next.js sites and dashboards that share the same account and data as the mobile app.",
  },
  {
    title: "Servers and data",
    text: "Node.js APIs with MongoDB, real-time updates, sign-in, admin tools and hosting on DigitalOcean.",
  },
];

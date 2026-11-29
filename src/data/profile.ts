// Single source of truth for profile content.
// Everything here comes from the resume. Items marked TODO need Shreya's input.

export const profile = {
  name: 'Shreya V Holla',
  role: 'Software Engineer',
  focus: 'iOS & AI',
  location: 'Bengaluru, India',
  // TODO: confirm relocation / remote preference wording for European roles.
  availability: 'Open to software engineering roles at product companies and startups, including in Europe.',
  email: 'shreyavholla@gmail.com',
  links: {
    // The resume lists github.com/shreyavholla; the active account appears to be ShreyaHolla. TODO: confirm.
    github: 'https://github.com/ShreyaHolla',
    linkedin: 'https://www.linkedin.com/in/shreyavholla',
  },
  headline:
    'Building polished products with Swift, SwiftUI and on-device AI, from native iOS apps used by millions to reusable SDKs and AI-powered web apps.',
  summary:
    'Software engineer with 4 years of experience building high-performance iOS apps used by millions. I work in Swift and SwiftUI with modular, testable architecture (MVVM, VIPER, Clean Architecture), have shipped AI-powered features (OCR, summarization, RAG-style Q&A), and my SDK work generated $1.2M in incremental revenue.',
};

export const highlights = [
  { value: '4 yrs', label: 'Shipping native iOS at scale' },
  { value: '$1.2M', label: 'Incremental revenue from the Locked Folder SDK' },
  { value: 'Millions', label: 'Of users on the apps I work on' },
  { value: '1st place', label: 'Synchronoss Innovation Jam 2024' },
];

// Toolkit shown with logos on the home page. `icon` is a simple-icons export name;
// items without an official logo get a monogram tile.
export const toolkit = [
  {
    group: 'Languages',
    items: [
      { name: 'Swift', icon: 'siSwift' },
      { name: 'Objective-C', mono: 'Oc' },
      { name: 'C++', icon: 'siCplusplus' },
      { name: 'Python', icon: 'siPython' },
      { name: 'JavaScript', icon: 'siJavascript' },
    ],
  },
  {
    group: 'iOS Frameworks',
    items: [
      { name: 'SwiftUI', mono: 'UI' },
      { name: 'UIKit', mono: 'UK' },
      { name: 'Combine', mono: 'Cb' },
      { name: 'Swift Concurrency & GCD', mono: 'aw' },
      { name: 'Core Data', mono: 'CD' },
      { name: 'MapKit', mono: 'Mk' },
      { name: 'Push Notifications (APNs)', mono: 'PN' },
    ],
  },
  {
    group: 'Architecture',
    items: [
      { name: 'MVVM', mono: 'MV' },
      { name: 'VIPER', mono: 'VP' },
      { name: 'Clean Architecture', mono: 'CL' },
      { name: 'Modular Architecture', mono: 'Md' },
      { name: 'SDK design & decoupling', mono: 'SD' },
    ],
  },
  {
    group: 'API, Data & Dependencies',
    items: [
      { name: 'REST APIs', mono: '{}' },
      { name: 'GraphQL', icon: 'siGraphql' },
      { name: 'Apollo GraphQL', icon: 'siApollographql' },
      { name: 'Swift Package Manager', mono: 'Pk' },
      { name: 'CocoaPods', icon: 'siCocoapods' },
    ],
  },
  {
    group: 'AI on Apple platforms',
    items: [
      { name: 'Apple Foundation Models', mono: 'FM' },
      { name: 'Vision', mono: 'Vi' },
      { name: 'Create ML', mono: 'ML' },
      { name: 'Natural Language', mono: 'NL' },
      { name: 'Claude (MCP, Agent Skills)', icon: 'siClaude' },
      { name: 'GitHub Copilot', icon: 'siGithubcopilot' },
    ],
  },
  {
    group: 'Testing & Quality',
    items: [
      { name: 'XCTest & TDD', mono: 'XT' },
      { name: 'UI Testing', mono: 'UT' },
      { name: 'Instruments & Profiling', icon: 'siXcode' },
      { name: 'SwiftLint', mono: 'SL' },
      { name: 'Charles Proxy', icon: 'siCharles' },
    ],
  },
  {
    group: 'CI/CD & Tooling',
    items: [
      { name: 'GitHub Actions', icon: 'siGithubactions' },
      { name: 'Fastlane', icon: 'siFastlane' },
      { name: 'TestFlight', mono: 'TF' },
      { name: 'App Store Connect', icon: 'siAppstore' },
      { name: 'Firebase', icon: 'siFirebase' },
      { name: 'Git', icon: 'siGit' },
      { name: 'Jira', icon: 'siJira' },
      { name: 'Figma', icon: 'siFigma' },
    ],
  },
];

// Flat list kept for the About page.
export const skills = toolkit.map((g) => ({ group: g.group, items: g.items.map((i) => i.name) }));

export const experience = [
  {
    company: 'Synchronoss Technologies',
    title: 'iOS Developer',
    period: 'Jul 2022 – Present',
    location: 'Bengaluru, India',
    points: [
      'Delivered modular iOS features for iPhone and iPad in Swift, SwiftUI and MVVM/VIPER, keeping quality high through structured reviews and XCTest coverage.',
      'Decoupled the Locked Folder feature into a standalone SDK and integrated it via Swift Package Manager into Verizon Protect, generating $1.2M in incremental professional services revenue.',
      'Translated Figma designs into reusable SwiftUI components aligned with Apple\'s Human Interface Guidelines.',
      'Built REST and Apollo GraphQL data layers with caching and error handling to power dynamic app features.',
      'Eliminated data races and improved responsiveness by adopting Swift Concurrency (async/await, actors, structured concurrency) and GCD.',
      'Automated CI/CD with GitHub Actions and Fastlane for build, test and TestFlight distribution, coordinating releases across QA, design and product.',
      'Refactored legacy Objective-C to modern Swift with dependency injection and protocol-oriented design for better testability.',
      'Mentored junior engineers and interns through code reviews, design feedback and pair programming.',
    ],
  },
];

export const achievements = [
  {
    kind: 'Hackathon',
    title: 'GoDaddy Inclusive Innovation Hackathon',
    org: 'GoDaddy',
    year: '2026',
    detail: 'Built Liaisa, an AI liaison that answers small-business enquiries and drafts quotes for the owner to approve. Live at liaisa.co.in.',
    highlight: 'Live · in evaluation',
    link: '/work/liaisa',
  },
  {
    kind: 'Hackathon',
    title: 'Synchronoss Hackathon Jam Finalist',
    org: 'Synchronoss Technologies',
    // Updated resume lists this as "Hackathon Jam 2025". TODO (Shreya): confirm the year.
    year: '2025',
    detail: 'Led a team to build DocSense, an AI document-intelligence feature for SyncDrive iOS (OCR, summarization, smart search and Ask AI), finishing as a finalist among 37 teams.',
    highlight: 'Finalist · 37 teams',
    link: '',
  },
  {
    kind: 'Hackathon',
    title: 'Innovation Jam 2024 Champion',
    org: 'Synchronoss Technologies',
    year: '2024',
    detail: 'Led my team to 1st place with TravelVault, a personal cloud that integrates with travel apps to securely store travel documents, itineraries and memories.',
    highlight: '1st place',
    link: '/work/travelvault',
  },
  {
    kind: 'Award',
    title: 'SyncXcellence Award',
    org: 'Synchronoss Technologies',
    year: '2023',
    detail: 'For decoupling the Private Folder SDK and delivering custom provisioning and authentication that generated $1.2M in incremental professional services revenue.',
    highlight: '$1.2M impact',
    link: '/work/locked-folder-sdk',
  },
];

// Kept for the About page.
export const awards = achievements.map((a) => ({ title: a.title, detail: a.detail }));

export const education = {
  degree: 'B.E. in Information Science',
  school: 'Sai Vidya Institute of Technology',
  period: '2018 – 2022',
};

// Skills called out in the Professional section.
export const proSkills = [
  {
    name: 'SwiftLint',
    tag: 'Code quality',
    text: 'Keeping Swift code consistent and reviewable with SwiftLint rules for style and common mistakes.',
  },
  {
    name: 'iOS app profiling',
    tag: 'Performance',
    text: 'Profiling iOS apps with Xcode Instruments to find CPU hotspots, memory growth and leaks.',
  },
];

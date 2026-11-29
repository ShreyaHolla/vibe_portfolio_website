// Single source of truth for profile content.
// Everything here comes from the resume. Items marked TODO need Shreya's input.

export const profile = {
  name: 'Shreya V Holla',
  role: 'iOS Engineer',
  location: 'Bengaluru, India',
  // TODO: confirm relocation / remote preference wording for European roles.
  availability: 'Open to iOS roles at product companies and startups, including in Europe.',
  email: 'shreyavholla@gmail.com',
  links: {
    // The resume lists github.com/shreyavholla; the active account appears to be ShreyaHolla. TODO: confirm.
    github: 'https://github.com/ShreyaHolla',
    linkedin: 'https://www.linkedin.com/in/shreyavholla',
  },
  headline:
    'I build modular, high-performance native iOS apps in Swift and SwiftUI, and turn monoliths into reusable SDKs.',
  summary:
    'iOS Engineer with 3.5+ years of experience building native applications that serve millions of users. I work in Swift, SwiftUI and MVVM-C, with a focus on Swift Concurrency, Combine, GraphQL, code quality and system design. My SDK work on Verizon Protect contributed to a $1.2M revenue milestone.',
};

export const highlights = [
  { value: '3.5+ yrs', label: 'Shipping native iOS at scale' },
  { value: '$1.2M', label: 'Incremental revenue from the Locked Folder SDK' },
  { value: 'Millions', label: 'Of users on the apps I work on' },
  { value: '1st place', label: 'Synchronoss Innovation Jam 2024' },
];

// Toolkit shown with logos on the home page. `icon` is a simple-icons export name;
// items without an official logo get a monogram tile.
export const toolkit = [
  {
    group: 'Languages & UI',
    items: [
      { name: 'Swift', icon: 'siSwift' },
      { name: 'SwiftUI', mono: 'UI' },
      { name: 'Combine', mono: 'Cb' },
      { name: 'Swift Concurrency', mono: 'aw' },
      { name: 'Core Animation', mono: 'CA' },
    ],
  },
  {
    group: 'Architecture',
    items: [
      { name: 'MVVM-C', mono: 'MC' },
      { name: 'Modular / SPM', mono: 'Pk' },
      { name: 'Clean Architecture', mono: 'CL' },
      { name: 'VIPER', mono: 'VP' },
      { name: 'SOLID', mono: 'SO' },
    ],
  },
  {
    group: 'Data & Network',
    items: [
      { name: 'GraphQL', icon: 'siGraphql' },
      { name: 'Apollo', icon: 'siApollographql' },
      { name: 'REST APIs', mono: '{}' },
      { name: 'Core Data', mono: 'CD' },
      { name: 'AES Encryption', mono: 'AE' },
    ],
  },
  {
    group: 'Tooling & Quality',
    items: [
      { name: 'Xcode & Instruments', icon: 'siXcode' },
      { name: 'Firebase', icon: 'siFirebase' },
      { name: 'Charles Proxy', icon: 'siCharles' },
      { name: 'GitHub Copilot', icon: 'siGithubcopilot' },
      { name: 'Claude', icon: 'siClaude' },
      { name: 'Acoustic', mono: 'Ac' },
    ],
  },
  {
    group: 'DevOps & Testing',
    items: [
      { name: 'Fastlane', icon: 'siFastlane' },
      { name: 'App Store Connect', icon: 'siAppstore' },
      { name: 'TestFlight', mono: 'TF' },
      { name: 'CI/CD', mono: 'CI' },
      { name: 'XCTest & Swift Testing', mono: 'XT' },
      { name: 'TDD', mono: 'TD' },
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
      'Architected modular features in SwiftUI and MVVM-C, keeping navigation fast and responsive across a wide range of iOS versions.',
      'Built a reusable SDK for the Locked Folder feature, decoupled from a monolithic cloud app via SPM. Its integration into Verizon Protect generated $1.2M in incremental revenue.',
      'Removed data races and improved UI responsiveness by moving multi-threaded work to Swift Concurrency (async/await, actors) and GCD.',
      'Integrated GraphQL (Apollo) and REST APIs with backend engineers, using clean architecture to isolate the data layer.',
      'Used Firebase and profiling tools to monitor crashes and drive architectural improvements for enterprise-grade stability.',
      'Technical interviewer and mentor, assessing candidates on ARC, memory management and Swift internals.',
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

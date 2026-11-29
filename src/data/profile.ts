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

export const skills = [
  { group: 'Languages & UI', items: ['Swift', 'SwiftUI', 'Core Animation', 'Combine', 'Swift Concurrency'] },
  { group: 'Architecture', items: ['MVVM-C (Coordinators)', 'Modular Architecture', 'VIPER', 'Clean Architecture', 'SOLID'] },
  { group: 'Data & Network', items: ['GraphQL (Apollo)', 'REST APIs', 'Core Data', 'Offline Caching', 'AES Encryption'] },
  { group: 'Tooling & Quality', items: ['SPM', 'Firebase', 'Acoustic', 'Charles Proxy', 'Xcode Instruments', 'AI pair programming'] },
  { group: 'DevOps & Testing', items: ['Fastlane', 'CI/CD', 'XCTest', 'Swift Testing', 'TDD', 'App Store Connect', 'TestFlight'] },
];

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

export const awards = [
  {
    title: 'Innovation Jam 2024 Champion',
    detail: 'Led my team to 1st place at the Synchronoss Innovation Jam with TravelVault, a personal cloud for travel documents, itineraries and memories.',
  },
  {
    title: 'SyncXcellence Award',
    detail: 'For decoupling the Private Folder SDK and delivering custom provisioning and authentication that generated $1.2M in incremental professional services revenue.',
  },
];

export const education = {
  degree: 'B.E. in Information Science',
  school: 'Sai Vidya Institute of Technology',
  period: '2018 – 2022',
};

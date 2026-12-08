// List items may be a plain string or a [boldLead, rest] pair.
// Open roles shown on /careers and rendered at /careers/[slug].
// To add a role, append an entry here; the details page is generated at build time.

export const openRoles = [
  {
    slug: "frontend-developer-intern",
    title: "Frontend Developer Intern (Paid)",
    department: "Engineering",
    location: "100% Remote (Cameroon)",
    type: "Paid Internship",
    listingMeta: "Remote · Paid Internship",
    stack: "JavaScript, React, Next.js, Git/GitHub",
    compensation: "100,000 FCFA / month",
    start: "January 2027",
    deadline: "31 December 2026", // can be null
    applyEmail: "frontend-engineering@afkanerd.com",
    applySubject: "Frontend Developer Intern – [Your Name]",
    about: [
      "Afkanerd is an African-based team of human rights technologists building open-source tools for digital rights, privacy and security. Our best-known project is SMSWithoutBorders, home to RelaySMS, an app that lets people keep posting and messaging on platforms like Gmail and X even when the internet is cut off. Everything we build is free, open source and developed in public on GitHub.",
      "We're a small team, which means the work you do here ships, gets used, and matters to people in places where connectivity can't be taken for granted.",
    ],
    role: [
      "We're looking for a frontend developer intern to help build and improve the web interfaces behind our projects. You'll work closely with our designers and engineers, turn designs into working React/Next.js interfaces, dig into existing codebases, and contribute to open-source repositories that real users depend on.",
      "This is a paid internship with the possibility of moving into a full-time role based on performance and fit.",
    ],
    responsibilities: [
      "Build and maintain user interfaces with React and Next.js",
      "Read, understand and improve existing code across our open-source projects",
      "Turn Figma designs into clean, responsive, accessible pages",
      "Collaborate with designers, backend developers and the wider team in a remote setup",
      "Take ownership of tasks from start to finish and communicate progress clearly",
      "Contribute to issues, pull requests and documentation in the open",
    ],
    requirements: [
      {
        heading: "Technical",
        items: [
          "Solid JavaScript fundamentals",
          "Hands-on experience with React",
          "Working knowledge of Next.js",
          "The ability to read and make sense of code you didn't write",
        ],
      },
      {
        heading: "How you work",
        items: [
          ["High agency", "you spot what needs doing and get on with it, without waiting to be told"],
          ["Self-managed", "you can organise your own time and deliver reliably while working remotely"],
          ["Team player", "you share knowledge, ask for help when stuck and give honest feedback"],
          ["Open-source enthusiast", "you care about building in the open, and bonus points if you've contributed to open-source projects before"],
          ["Curious about our work", "you've taken the time to look into what Afkanerd builds and why"],
        ],
      },
      {
        heading: "Eligibility",
        items: [
          "Available to start in January 2027 and committed to working through the year if you are retained.",
          "Fluent in English, both written and spoken.",
          "Willing to travel when needed.",
          "Open to all genders. Women are highly encouraged to apply.",
        ],
      },
    ],
    offer: [
      "100,000 FCFA per month",
      "Fully remote work",
      "Internet Stipend",
      "Real experience shipping open-source software used in the field",
      "Mentorship from a team working at the intersection of tech and human rights",
      "The possibility of a full-time role after the internship",
    ],
    applyInclude: [
      "Your CV",
      "A link to your portfolio, GitHub or any projects you've built (if you have one)",
      "A short note (150–300 words) telling us what you understand about Afkanerd's work, which of our projects interests you most, and why",
    ],
    applyNote: "We read every note, and it carries real weight.",
  },
];

export function getRoleBySlug(slug) {
  return openRoles.find((role) => role.slug === slug);
}

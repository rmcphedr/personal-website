export const site = {
  url: "https://ryanmcphedrain.dev",
  name: "Ryan McPhedrain",
  descriptor: "AI agents and automation for teams",
  email: "rmcphedr@gmail.com",
  bookingUrl: "https://calendly.com/rmcphedr",
  linkedin: "https://linkedin.com/in/ryanmcphedrain",
  github: "https://github.com/rmcphedr",
  resume: "/Resume_RM_04-11-2026.pdf",
} as const;

export const callHref = site.bookingUrl || "/contact/#book";

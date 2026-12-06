/* EDIT ME: all site content lives here. Replace placeholder text, names and links. */
export const SITE = {
  email: "acm@qu.edu.pk (placeholder)",
  recruiting: false,                 // true shows the apply button
  formUrl: "#", updatesUrl: "#",     // membership form, WhatsApp/newsletter link
  about: ["Qarshi University's first ACM student chapter, run by students for students across every department.", "We exist to help members learn computing properly, build real projects and show them in public."],
  tracks: [
    { name: "AI and machine learning", text: "Python, data and your first models." },
    { name: "Web development", text: "From HTML to a deployed project." },
    { name: "Competitive programming", text: "Algorithms and weekly contests." }
  ],
  events: [                          // dummy events: replace or delete
    { id: "orientation", title: "Chapter orientation", date: "2027-01-20", time: "11:00 am", place: "Main auditorium, Qarshi University",
      desc: "Meet the team, learn what ACM offers students, and pick a learning track for the semester.", kit: [] },
    { id: "git-github", title: "Git and GitHub for beginners", date: "2026-11-25", time: "2:00 pm", place: "Computer lab 2",
      desc: "A hands-on session on version control: commits, branches and your first pull request.", kit: ["Slides", "Starter repository", "Session recording"] }
  ],
  changelog: [                       // newest first
    { v: "v0.3", title: "Website goes live", text: "The chapter now has a public home for events and projects." },
    { v: "v0.2", title: "Core team formed", text: "Roles filled and a faculty sponsor confirmed." },
    { v: "v0.1", title: "Chapter charter", text: "Qarshi University's first ACM student chapter is registered." }
  ],
  projects: [{ title: "Sample project", text: "A short description of what the team built and what they learned.", link: "#" }],
  team: [
    { name: "Name Surname", role: "Faculty sponsor" }, { name: "Name Surname", role: "Chair" }, { name: "Name Surname", role: "Vice chair" },
    { name: "Name Surname", role: "Web master" }, { name: "Name Surname", role: "Secretary" }, { name: "Name Surname", role: "Treasurer" }
  ],
  certs: { "ACM-QU-0001": { name: "Sample Member", event: "Git and GitHub for beginners", date: "2026-11-25" } }
};
export const URL = process.env.NEXT_PUBLIC_SITE_URL || "https://YOUR-DOMAIN";

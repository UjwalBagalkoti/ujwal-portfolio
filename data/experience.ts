export interface ExperienceItem {
  role: string;
  org: string;
  period?: string;
  summary: string;
}

// Most recent first. `period` is optional.
export const experience: ExperienceItem[] = [
  {
    role: "Python Development Intern",
    org: "Global Quest Technologies",
    period: "Feb – May 2026",
    summary:
      "Built Ultron, an AI-powered web assistant using Python, Flask, and the Google Gemini API, including backend REST endpoints, the web interface, and API error handling.",
  },
  {
    role: "Full Stack Development Intern",
    org: "Athreya Technologies",
    period: "Feb – Jun 2023",
    summary:
      "Built a Virtual Classroom web application with HTML, CSS, JavaScript, and React.js, developing responsive reusable components and integrating them with backend APIs and a database (640 hours).",
  },
];

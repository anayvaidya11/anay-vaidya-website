export const metadata = {
  title: "Work | Anay Vaidya",
};

const roles = [
  {
    org: "Biio",
    orgHref: "https://biio.ai",
    role: "CEO's Associate",
    dates: "Mar 2026 to Present",
    location: "Copenhagen Metropolitan Area, remote. Part-time.",
    bullets: [
      "I am an equity holder in the startup.",
      "TRL 4 SME business development, plus technical writing.",
    ],
  },
  {
    org: "The Alternative Board (Triangle West Office)",
    role: "AI Strategy and Software Operations Intern",
    dates: "May 2025 to Oct 2025",
    location: "Chapel Hill, NC.",
    bullets: [
      "Turned two linear marketing tools into AI-powered nonlinear campaigns for better outreach.",
      "Built an Excel system tied into the CRM to track client business networking.",
      "Sat in on the July advisory board meeting and saw business-owner interactions firsthand.",
    ],
  },
  {
    org: "Footprints & Pages",
    role: "Co-founder, Vice President, and STEM Academy Founder",
    dates: "Jun 2023 to Present",
    location: "501(c)(3) nonprofit.",
    bullets: [
      "Over $5,000 raised, 150+ registered volunteers, 8 company partnerships, 500+ people reached, and 5 chapters (3 domestic, plus India and Indonesia).",
      "I assign and manage weekly board tasks, run local and online donation events, and oversee STEM Academy operations.",
    ],
  },
  {
    org: "Aestas Pharmaceuticals",
    role: "Research Fellow",
    dates: "Nov 2023 to Nov 2025",
    location: "Durham, NC.",
    bullets: [
      "Completed research methodology training and studied Influenza A under my PhD mentor, Dr. Sudarshan Upadhya.",
      "Moved to literature analysis of ANG1005, an angiopep-2 and paclitaxel conjugate, for blood-brain-barrier transport and CNS tumor work.",
    ],
  },
];

export default function WorkPage() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Work</h1>
        <p className="page-intro">Where I have worked, most recent first.</p>
      </header>

      <ol className="work-list">
        {roles.map((item) => (
          <li key={item.org} className="work-item">
            <div className="work-meta">
              <p className="work-dates">{item.dates}</p>
              {item.location ? <p className="work-location">{item.location}</p> : null}
            </div>
            <div className="work-body">
              <h2 className="work-role">{item.role}</h2>
              <p className="work-org">
                {item.orgHref ? (
                  <a href={item.orgHref} target="_blank" rel="noopener noreferrer">
                    {item.org}
                  </a>
                ) : (
                  item.org
                )}
              </p>
              <ul className="work-bullets">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

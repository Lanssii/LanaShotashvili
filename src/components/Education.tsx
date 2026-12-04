const educationData = [
  {
    role: "AI Engineer",
    institution: "Interbusiness Academy",
    period: "11/2026 — Present",
    status: "In Progress",
    gpa: null,
    description:
      "Intensive diploma-level program focused on machine learning, neural networks, large language models, and building production-ready AI agents and intelligent workflows.",
    skills: [
      "Machine Learning",
      "LLMs",
      "AI Agents",
      "Python",
      "Prompt Engineering",
    ],
  },
  {
    role: "Informatics & Control Systems",
    institution: "Georgian Technical University",
    period: "09/2023 — Present",
    status: "In Progress",
    gpa: "3.83 / 4.0",
    description:
      "Bachelor's degree covering software engineering, system architecture, control theory, algorithms, and data structures alongside applied research in 3D modeling and autonomous systems.",
    skills: [
      "System Architecture",
      "Algorithms",
      "Control Theory",
      "SQL",
      "Data Structures",
    ],
  },
  {
    role: "Frontend Developer",
    institution: "Interbusiness Academy",
    period: "11/2025 — 07/2026",
    status: "Completed",
    gpa: null,
    description:
      "Comprehensive practical engineering program specializing in modern frontend architecture, responsive interface design, component-driven development, and API integration.",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="bg-[#3F605D] w-full py-20 md:py-32 px-4 md:px-[50px] flex justify-center relative overflow-hidden border-b border-white/15"
    >
      <div className="w-full max-w-[1350px] relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-8">
          <div className="flex flex-col">
            <span className="font-[Amiko] font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] text-[#F28C38] mb-4">
              Academic Path
            </span>
            <h2 className="font-[Anton] text-[52px] md:text-[90px] leading-[1] uppercase text-white">
              Education
            </h2>
          </div>

          <div className="flex flex-col md:items-end w-full md:w-auto">
            <span className="font-[Amiko] font-bold text-[10px] uppercase tracking-[0.15em] text-white/70 mb-4">
              2023 — Present
            </span>
            <div className="w-full md:w-[300px] h-[1px] bg-white/20" />
          </div>
        </div>

        {/* Education Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
          {educationData.map((edu, index) => (
            <div key={index} className="flex flex-col group">
              {/* Period & Status / GPA */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="font-[Amiko] font-bold text-[11px] uppercase tracking-[0.08em] text-[#F28C38]">
                  {edu.period}
                </span>

                <div className="flex items-center gap-2">
                  {edu.gpa && (
                    <span className="rounded bg-white/15 px-2 py-0.5 font-[Amiko] font-bold text-[10px] uppercase tracking-wider text-white">
                      GPA: {edu.gpa}
                    </span>
                  )}
                  <span className="font-[Amiko] font-bold text-[10px] uppercase tracking-[0.1em] text-white/60">
                    {edu.status}
                  </span>
                </div>
              </div>

              {/* Role / Specialization */}
              <h3 className="font-[Anton] text-[28px] md:text-[32px] leading-[1.08] uppercase text-white mb-2 transition-colors duration-300 group-hover:text-[#F28C38]">
                {edu.role}
              </h3>

              {/* Institution */}
              <span className="font-[Amiko] font-bold text-[12px] uppercase tracking-[0.08em] text-[#F28C38] mb-5">
                {edu.institution}
              </span>

              {/* Description */}
              <p className="font-[Amiko] text-[13px] md:text-[14px] leading-[1.65] text-white/80 mb-7">
                {edu.description}
              </p>

              {/* Skill Chips */}
              <div className="mt-auto pt-5 border-t border-white/15 flex flex-wrap gap-2">
                {edu.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border border-white/15 bg-white/10 px-2.5 py-1 font-[Amiko] font-bold text-[10px] uppercase tracking-[0.08em] text-white/90 transition-colors duration-300 hover:border-[#F28C38] hover:bg-[#F28C38] hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

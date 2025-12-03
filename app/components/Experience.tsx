import SectionHeader from "./SectionHeader";

export default function Experience() {
  const experiences = [
    {
      title: "Chief Technology Officer",
      company: "AppAmbit",
      period: "Oct 2025 - Present",
      description: "Leading technology strategy and engineering team for mobile analytics platform",
      featured: true,
    },
    {
      title: "Lead Software Engineer",
      company: "Niu Apps",
      period: "Mar 2025 - Present",
      description: "Building scalable mobile solutions. Reduced AWS costs by 73% through infrastructure optimization",
    },
    {
      title: "Professor",
      company: "Universidad Cuauhtémoc Querétaro",
      period: "Mar 2023 - Present",
      description: "Teaching software engineering and computer science",
    },
    {
      title: "Senior Software Engineer",
      company: "Dozal Inc",
      period: "Sep 2023 - Jan 2025",
      description: "Full-stack development for enterprise applications",
    },
    {
      title: "Technical Lead",
      company: "Collok.io",
      period: "May 2020 - Jul 2023",
      description: "Led engineering team building SaaS products.",
      featured: true,
    },
    {
      title: "Software Engineer",
      company: "MM.LaFleur, Few, BairesDev & More",
      period: "2018 - 2020",
      description: "Full-stack development across multiple companies",
    },
  ];

  return (
    <section className="mb-32">
      <SectionHeader
        id="experience"
        icon={
          <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/>
          </svg>
        }
        title="Experience"
      />

      {/* Timeline Layout */}
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500 via-stone-600 to-stone-700"></div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-8 md:pl-20">
              {/* Timeline dot */}
              <div className={`absolute left-0 md:left-8 top-6 -translate-x-1/2 ${
                index === 0
                  ? 'w-4 h-4 bg-emerald-500 rounded-full border-4 border-[#0a0a0a] shadow-lg shadow-emerald-500/50'
                  : 'w-3 h-3 bg-stone-500 rounded-full border-4 border-[#0a0a0a]'
              }`}></div>

              {/* Content card */}
              <div className={`bg-stone-800/40 border ${
                index === 0 ? 'border-emerald-500/30' : 'border-stone-700/50'
              } p-6 rounded-xl hover:border-stone-600 hover:bg-stone-800/60 transition-all`}>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-bold">{exp.title}</h3>
                      {index === 0 && (
                        <span className="px-2 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-emerald-400 font-medium">{exp.company}</p>
                  </div>
                  <span className="text-sm text-neutral-400 font-medium whitespace-nowrap">{exp.period}</span>
                </div>
                {exp.description && (
                  <p className="text-neutral-300 text-sm leading-relaxed">{exp.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

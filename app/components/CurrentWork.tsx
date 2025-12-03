import SectionHeader from "./SectionHeader";

export default function CurrentWork() {
  return (
    <section className="mb-32 relative">
      <SectionHeader
        id="about"
        icon={
          <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        }
        title="Current Work"
      />

      <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl -z-10"></div>
      <div className="bg-gradient-to-br from-stone-900/60 to-stone-800/40 border border-stone-700/50 p-8 md:p-10 rounded-2xl shadow-2xl backdrop-blur-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/5 rounded-full blur-2xl"></div>
        <div className="relative z-10">
          <div className="flex items-start gap-4">
            <div>
              <h3 className="text-3xl font-bold mb-3 text-white">AppAmbit</h3>
              <p className="text-neutral-300 text-lg leading-relaxed mb-5 max-w-3xl">
                All-in-one mobile analytics and build distribution platform. Track user sessions, debug crashes,
                and distribute builds without the complexity of juggling multiple tools.
              </p>
              <a
                href="https://appambit.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 text-base font-medium transition-colors group"
              >
                Visit appambit.com
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

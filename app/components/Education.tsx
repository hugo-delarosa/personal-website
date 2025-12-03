import SectionHeader from "./SectionHeader";

export default function Education() {
  return (
    <section className="mb-32">
      <SectionHeader
        id="education"
        icon={
          <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/>
          </svg>
        }
        title="Education & Achievements"
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
        <div className="lg:col-span-2">
          <p className="text-neutral-400 text-sm leading-relaxed">
            Continuous learning and recognition across technology and leadership domains.
          </p>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="bg-stone-800/20 border border-stone-700/40 p-5 rounded-xl hover:border-stone-600 transition-all">
            <div className="flex justify-between items-start flex-wrap gap-2">
              <div>
                <h3 className="text-lg font-semibold">Postgraduate Degree, Project Management</h3>
                <p className="text-neutral-300">Douglas College</p>
              </div>
              <span className="text-sm text-neutral-400">2024 - 2025</span>
            </div>
          </div>
          <div className="bg-stone-800/20 border border-stone-700/40 p-5 rounded-xl hover:border-stone-600 transition-all">
            <div className="flex justify-between items-start flex-wrap gap-2">
              <div>
                <h3 className="text-lg font-semibold">Computer Systems Engineering</h3>
                <p className="text-neutral-300">Tecnológico de Monterrey</p>
              </div>
              <span className="text-sm text-neutral-400">2013 - 2018</span>
            </div>
          </div>
          <div className="bg-stone-800/20 border border-stone-700/40 p-5 rounded-xl hover:border-stone-600 transition-all">
            <div className="flex justify-between items-start flex-wrap gap-2">
              <div>
                <h3 className="text-lg font-semibold">Cyber Security Program</h3>
                <p className="text-neutral-300">Cevro Institut - Praha</p>
              </div>
              <span className="text-sm text-neutral-400">2017</span>
            </div>
          </div>

          <div className="pt-6 border-t border-stone-700/50">
            <p className="text-neutral-300 text-sm mb-4 font-semibold flex items-center gap-2">
              <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              Hackathon Wins & Awards
            </p>
            <div className="flex flex-wrap gap-2 text-sm">
              <span className="px-4 py-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-lg">TADHACK Global Winner</span>
              <span className="px-4 py-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-lg">MXHacks MLH Winner</span>
              <span className="px-4 py-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-lg">Taller Vertical Winner</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

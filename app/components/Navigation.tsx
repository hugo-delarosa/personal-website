import { MdLightbulb, MdWork, MdInterests, MdEmail } from "react-icons/md";

export default function Navigation() {
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 md:left-auto md:right-6 md:translate-x-0 z-50">
      <div className="bg-stone-900/80 backdrop-blur-md border border-stone-700/50 rounded-full px-2 py-2 flex items-center gap-1 shadow-xl shadow-black/20">
        <a
          href="#philosophy"
          className="px-3 md:px-4 py-2 text-neutral-400 hover:text-emerald-400 hover:bg-stone-800 rounded-full transition-all text-xs md:text-sm flex items-center gap-1.5"
          title="Philosophy"
        >
          <MdLightbulb className="w-4 h-4" />
          <span className="hidden sm:inline">Philosophy</span>
        </a>
        <a
          href="#experience"
          className="px-3 md:px-4 py-2 text-neutral-400 hover:text-emerald-400 hover:bg-stone-800 rounded-full transition-all text-xs md:text-sm flex items-center gap-1.5"
          title="Experience"
        >
          <MdWork className="w-4 h-4" />
          <span className="hidden sm:inline">Experience</span>
        </a>
        <a
          href="#hobbies"
          className="px-3 md:px-4 py-2 text-neutral-400 hover:text-emerald-400 hover:bg-stone-800 rounded-full transition-all text-xs md:text-sm flex items-center gap-1.5"
          title="Hobbies"
        >
          <MdInterests className="w-4 h-4" />
          <span className="hidden sm:inline">Hobbies</span>
        </a>
        <a
          href="#contact"
          className="px-3 md:px-4 py-2 bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 rounded-full transition-all text-xs md:text-sm border border-emerald-500/30 flex items-center gap-1.5"
          title="Contact"
        >
          <MdEmail className="w-4 h-4" />
          <span className="hidden sm:inline">Contact</span>
        </a>
      </div>
    </nav>
  );
}

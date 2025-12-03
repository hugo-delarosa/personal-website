import { MdWork, MdLocationOn, MdEmail } from "react-icons/md";
import { SiGithub, SiLinkedin } from "react-icons/si";

export default function Hero() {
  return (
    <section className="mb-32 relative">
      <div className="max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-4 bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent leading-tight pb-1">
          Hugo De la Rosa
        </h1>
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-3 text-neutral-300 text-base md:text-lg mb-6">
            <span className="flex items-center gap-2">
              <MdWork className="w-5 h-5 text-emerald-400" />
              Chief Technology Officer
            </span>
            <span className="text-neutral-600 hidden md:inline">|</span>
            <span className="flex items-center gap-1">
              <MdLocationOn className="w-4 h-4 text-emerald-400" />
              Vancouver, BC
            </span>
          </div>
          <p className="text-xl text-neutral-300 leading-relaxed mb-8">
              I turn business problems into modern, reliable applications. <br/>
              With 10+ years of experience, I specialize in full-stack development, cloud architecture, and leading engineering teams.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <a
              href="mailto:me@hugodelarosa.dev"
              className="px-5 py-2.5 bg-emerald-600/20 border border-emerald-500/50 text-emerald-300 hover:bg-emerald-600/30 hover:border-emerald-400 transition-all rounded-lg flex items-center gap-2 shadow-lg shadow-emerald-500/10"
            >
              <MdEmail className="w-4 h-4" />
              Email
            </a>
            <a
              href="https://github.com/hugo-delarosa"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-stone-700/50 border border-stone-600/50 hover:bg-stone-600/50 hover:border-stone-500 transition-all rounded-lg flex items-center gap-2"
            >
              <SiGithub className="w-4 h-4" />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/hugoricardodelarosacoronado"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-stone-700/50 border border-stone-600/50 hover:bg-stone-600/50 hover:border-stone-500 transition-all rounded-lg flex items-center gap-2"
            >
              <SiLinkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </div>
      </div>
    </section>
  );
}

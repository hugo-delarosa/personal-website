import SectionHeader from "./SectionHeader";
import { MdEmail } from "react-icons/md";
import { SiLinkedin, SiGithub } from "react-icons/si";

export default function Contact() {
  return (
    <section className="mb-16 relative">
      <SectionHeader
        id="contact"
        icon={<MdEmail className="w-5 h-5 text-emerald-400" />}
        title="Get In Touch"
      />

      <div className="absolute -top-10 left-10 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -z-10"></div>
      <div className="bg-gradient-to-r from-stone-900/80 to-stone-800/60 border border-stone-700/50 p-10 md:p-12 rounded-2xl shadow-2xl backdrop-blur-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-2xl"></div>
        <div className="relative z-10">
          <p className="text-neutral-200 mb-8 text-2xl font-medium leading-relaxed max-w-2xl">
            Open to interesting opportunities and collaborations. Let&apos;s build something great together.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="mailto:me@hugodelarosa.dev"
              className="px-6 py-3 bg-emerald-600/20 border border-emerald-500/50 text-emerald-300 hover:bg-emerald-600/30 hover:border-emerald-400 transition-all rounded-lg text-base flex items-center gap-2 shadow-lg shadow-emerald-500/10"
            >
              <MdEmail className="w-5 h-5" />
              Send Email
            </a>
            <a
              href="https://linkedin.com/in/hugoricardodelarosacoronado"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-stone-700/50 border border-stone-600/50 hover:border-stone-500 hover:bg-stone-700 transition-all rounded-lg text-base flex items-center gap-2"
            >
              <SiLinkedin className="w-5 h-5" />
              LinkedIn
            </a>
            <a
              href="https://github.com/hugo-delarosa"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-stone-700/50 border border-stone-600/50 hover:border-stone-500 hover:bg-stone-700 transition-all rounded-lg text-base flex items-center gap-2"
            >
              <SiGithub className="w-5 h-5" />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

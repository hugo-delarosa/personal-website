import SectionHeader from "./SectionHeader";
import Image from "next/image";
import { MdLightbulb, MdShield, MdRefresh, MdGroup, MdVerified } from "react-icons/md";

export default function Philosophy() {
  return (
    <section className="mb-40 relative">
      <div className="text-center mb-10">
        <SectionHeader
          id="philosophy"
          icon={<MdLightbulb className="w-5 h-5 text-emerald-400" />}
          title="Engineering Philosophy"
        />
      </div>

      {/* Quote Section with Overlapping Image */}
      <div className="bg-stone-900/80 pb-20 sm:pb-24 xl:pb-0 border border-stone-700/50 rounded-2xl mb-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-x-8 gap-y-10 px-6 sm:gap-y-8 lg:px-8 xl:flex-row xl:items-stretch">
          <div className="-mt-8 w-full max-w-2xl xl:-mb-8 xl:w-96 xl:flex-none">
            <div className="relative aspect-[2/1] h-full after:absolute after:inset-0 after:rounded-2xl after:ring-1 after:ring-inset after:ring-emerald-500/20 md:-mx-8 xl:mx-0 xl:aspect-auto">
              <Image
                alt="Hugo De la Rosa"
                src="/hugo_de_la_rosa.jpeg"
                width={400}
                height={600}
                className="absolute inset-0 size-full rounded-2xl bg-stone-800 object-cover shadow-2xl"
                priority
              />
            </div>
          </div>
          <div className="w-full max-w-2xl xl:max-w-none xl:flex-auto xl:px-16 xl:py-24">
            <figure className="relative isolate pt-6 sm:pt-12">
              <svg
                fill="none"
                viewBox="0 0 162 128"
                aria-hidden="true"
                className="absolute left-0 top-0 -z-10 h-32 stroke-emerald-500/20"
              >
                <path
                  d="M65.5697 118.507L65.8918 118.89C68.9503 116.314 71.367 113.253 73.1386 109.71C74.9162 106.155 75.8027 102.28 75.8027 98.0919C75.8027 94.237 75.16 90.6155 73.8708 87.2314C72.5851 83.8565 70.8137 80.9533 68.553 78.5292C66.4529 76.1079 63.9476 74.2482 61.0407 72.9536C58.2795 71.4949 55.276 70.767 52.0386 70.767C48.9935 70.767 46.4686 71.1668 44.4872 71.9924L44.4799 71.9955L44.4726 71.9988C42.7101 72.7999 41.1035 73.6831 39.6544 74.6492C38.2407 75.5916 36.8279 76.455 35.4159 77.2394L35.4047 77.2457L35.3938 77.2525C34.2318 77.9787 32.6713 78.3634 30.6736 78.3634C29.0405 78.3634 27.5131 77.2868 26.1274 74.8257C24.7483 72.2185 24.0519 69.2166 24.0519 65.8071C24.0519 60.0311 25.3782 54.4081 28.0373 48.9335C30.703 43.4454 34.3114 38.345 38.8667 33.6325C43.5812 28.761 49.0045 24.5159 55.1389 20.8979C60.1667 18.0071 65.4966 15.6179 71.1291 13.7305C73.8626 12.8145 75.8027 10.2968 75.8027 7.38572C75.8027 3.6497 72.6341 0.62247 68.8814 1.1527C61.1635 2.2432 53.7398 4.41426 46.6119 7.66522C37.5369 11.6459 29.5729 17.0612 22.7236 23.9105C16.0322 30.6019 10.618 38.4859 6.47981 47.558L6.47976 47.558L6.47682 47.5647C2.4901 56.6544 0.5 66.6148 0.5 77.4391C0.5 84.2996 1.61702 90.7679 3.85425 96.8404L3.8558 96.8445C6.08991 102.749 9.12394 108.02 12.959 112.654L12.959 112.654L12.9646 112.661C16.8027 117.138 21.2829 120.739 26.4034 123.459L26.4033 123.459L26.4144 123.465C31.5505 126.033 37.0873 127.316 43.0178 127.316C47.5035 127.316 51.6783 126.595 55.5376 125.148L55.5376 125.148L55.5477 125.144C59.5516 123.542 63.0052 121.456 65.9019 118.881L65.5697 118.507Z"
                  id="quote-path"
                />
                <use x={86} href="#quote-path" />
              </svg>
              <blockquote className="text-xl/8 font-semibold text-neutral-100 sm:text-2xl/9">
                <p>
                  Build software that scales beyond boilerplate implementations. Write code that your future self will thank you for. <br/><br/>Lead teams by creating safe, productive environments where engineers can do their best work.
                </p>
              </blockquote>
              <figcaption className="mt-8 text-base">
                <div className="font-semibold text-neutral-100">Hugo De la Rosa</div>
                <div className="mt-1 text-neutral-400">Chief Technology Officer</div>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Principle Cards - Clean 4-column grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        <div className="group bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-500/20 p-8 rounded-2xl hover:border-blue-400/40 hover:shadow-xl hover:shadow-blue-500/10 transition-all">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <MdShield className="w-8 h-8 text-blue-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2 text-blue-100">Ownership</h3>
              <p className="text-neutral-300 text-sm leading-relaxed">Taking features from idea to production with confidence</p>
            </div>
          </div>
        </div>

        <div className="group bg-gradient-to-br from-purple-500/10 to-purple-600/5 border border-purple-500/20 p-8 rounded-2xl hover:border-purple-400/40 hover:shadow-xl hover:shadow-purple-500/10 transition-all">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <MdRefresh className="w-8 h-8 text-purple-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2 text-purple-100">Pragmatism</h3>
              <p className="text-neutral-300 text-sm leading-relaxed">Balancing immediate needs with long-term strategic goals</p>
            </div>
          </div>
        </div>

        <div className="group bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 border border-emerald-500/20 p-8 rounded-2xl hover:border-emerald-400/40 hover:shadow-xl hover:shadow-emerald-500/10 transition-all">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <MdGroup className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2 text-emerald-100">Collaboration</h3>
              <p className="text-neutral-300 text-sm leading-relaxed">Strong opinions, weakly held</p>
            </div>
          </div>
        </div>

        <div className="group bg-gradient-to-br from-amber-500/10 to-amber-600/5 border border-amber-500/20 p-8 rounded-2xl hover:border-amber-400/40 hover:shadow-xl hover:shadow-amber-500/10 transition-all">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 bg-amber-500/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <MdVerified className="w-8 h-8 text-amber-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2 text-amber-100">Quality</h3>
              <p className="text-neutral-300 text-sm leading-relaxed">Comprehensive testing and thoughtful code reviews</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

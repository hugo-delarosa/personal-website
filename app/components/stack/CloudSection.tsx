import TechBadge from "../TechBadge";
import { MdCloud } from "react-icons/md";

export default function CloudSection() {
  const cloud = ['AWS', 'GCP', 'Digital Ocean', 'Docker', 'GitHub Actions', 'CircleCI'];

  return (
    <div className="lg:col-span-1 bg-gradient-to-br from-stone-800/50 to-stone-900/30 border border-stone-700/50 p-6 rounded-xl">
      <div className="flex items-center gap-2 mb-4">
        <MdCloud className="w-5 h-5 text-fuchsia-400" />
        <h3 className="text-base font-semibold text-neutral-200">Cloud & DevOps</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {cloud.map((tech) => (
          <TechBadge key={tech} tech={tech} />
        ))}
      </div>
    </div>
  );
}

import TechBadge from "../TechBadge";
import { MdStorage } from "react-icons/md";

export default function DatabasesSection() {
  const databases = ['MySQL', 'PostgreSQL', 'Redis'];

  return (
    <div className="bg-gradient-to-br from-stone-800/50 to-stone-900/30 border border-stone-700/50 p-6 rounded-xl">
      <div className="flex items-center gap-2 mb-4">
        <MdStorage className="w-5 h-5 text-fuchsia-400" />
        <h3 className="text-base font-semibold text-neutral-200">Databases</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {databases.map((tech) => (
          <TechBadge key={tech} tech={tech} />
        ))}
      </div>
    </div>
  );
}

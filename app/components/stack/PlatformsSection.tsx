import TechBadge from "../TechBadge";
import { MdConstruction } from "react-icons/md";

export default function PlatformsSection() {
  const platforms = ['Filament', 'Nova', 'Backpack', 'Inertia.js', 'Tailwind CSS', 'Stripe', 'PayPal', 'Braintree'];

  return (
    <div className="lg:col-span-2 bg-gradient-to-br from-stone-800/50 to-stone-900/30 border border-stone-700/50 p-6 rounded-xl">
      <div className="flex items-center gap-2 mb-4">
        <MdConstruction className="w-5 h-5 text-fuchsia-400" />
        <h3 className="text-base font-semibold text-neutral-200">Platforms</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {platforms.map((tech) => (
          <TechBadge key={tech} tech={tech} />
        ))}
      </div>
    </div>
  );
}

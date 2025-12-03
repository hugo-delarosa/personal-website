interface SectionHeaderProps {
  icon: React.ReactNode;
  title: string;
  id?: string;
}

export default function SectionHeader({ icon, title, id }: SectionHeaderProps) {
  return (
    <div id={id} className="mb-10">
      <div className="flex items-center gap-3 mb-3">
        <div className="text-emerald-400">
          {icon}
        </div>
        <h2 className="text-lg font-bold text-neutral-100 uppercase tracking-wide">
          {title}
        </h2>
      </div>
      <div className="h-px bg-gradient-to-r from-stone-700 via-stone-600 to-transparent"></div>
    </div>
  );
}

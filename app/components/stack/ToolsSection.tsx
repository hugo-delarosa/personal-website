import TechBadge from "../TechBadge";
import { MdBuild } from "react-icons/md";

export default function ToolsSection() {
  const tools = ['PhpStorm', 'DataGrip', 'Jira', 'Asana', 'Slack', 'Zoom', 'Obsidian', 'Claude Code', 'GitHub Copilot', 'Postman', 'Apple Music', 'Discord', 'macOS'];

  return (
    <div className="lg:col-span-2 bg-gradient-to-br from-stone-800/50 to-stone-900/30 border border-stone-700/50 p-6 rounded-xl">
      <div className="flex items-center gap-2 mb-4">
        <MdBuild className="w-5 h-5 text-fuchsia-400" />
        <h3 className="text-base font-semibold text-neutral-200">Tools</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {tools.map((tech) => (
          <TechBadge key={tech} tech={tech} />
        ))}
      </div>
    </div>
  );
}

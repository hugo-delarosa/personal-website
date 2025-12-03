import SectionHeader from "./SectionHeader";
import { MdCode } from "react-icons/md";
import LanguagesSection from "./stack/LanguagesSection";
import DatabasesSection from "./stack/DatabasesSection";
import CloudSection from "./stack/CloudSection";
import PlatformsSection from "./stack/PlatformsSection";
import ToolsSection from "./stack/ToolsSection";
import WorkSetupSection from "./stack/WorkSetupSection";

export default function TechStack() {
  return (
    <section className="mb-32">
      <SectionHeader
        id="stack"
        icon={<MdCode className="w-5 h-5 text-emerald-400" />}
        title="Tech Stack"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <LanguagesSection />
        <DatabasesSection />
        <CloudSection />
        <PlatformsSection />
        <ToolsSection />
        <WorkSetupSection />
      </div>
    </section>
  );
}

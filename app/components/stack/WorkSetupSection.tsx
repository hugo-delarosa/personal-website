import { MdDesktopMac, MdMouse, MdKeyboard, MdMic, MdHeadset, MdMonitor } from "react-icons/md";

export default function WorkSetupSection() {
  const setup = [
    { icon: MdMonitor, label: "4 Monitors" },
    { icon: MdDesktopMac, label: "Mac Studio M1 Max" },
    { icon: MdMouse, label: "Magic Mouse" },
    { icon: MdKeyboard, label: "Magic Keyboard" },
    { icon: MdMic, label: "HyperX Microphone" },
    { icon: MdHeadset, label: "AirPods Max" },
  ];

  return (
    <div className="lg:col-span-1 bg-gradient-to-br from-stone-800/50 to-stone-900/30 border border-stone-700/50 p-6 rounded-xl">
      <div className="flex items-center gap-2 mb-4">
        <MdDesktopMac className="w-5 h-5 text-fuchsia-400" />
        <h3 className="text-base font-semibold text-neutral-200">Work Setup</h3>
      </div>
      <div className="space-y-3">
        {setup.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex items-center gap-2 text-neutral-300 text-sm">
              <Icon className="w-5 h-5 text-fuchsia-400 flex-shrink-0" />
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

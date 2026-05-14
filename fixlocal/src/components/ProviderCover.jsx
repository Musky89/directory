// A polished decorative cover used in place of stock photography.
// Builds a unique, branded mark per provider using their colour.

import {
  Droplets,
  Zap,
  Wrench,
  Hammer,
  PaintRoller,
  WashingMachine,
  DoorOpen,
  Home,
  Umbrella,
  Wind,
} from "lucide-react";

const iconMap = {
  Plumbers: Droplets,
  Electricians: Zap,
  Handymen: Wrench,
  Carpenters: Hammer,
  Painters: PaintRoller,
  "Appliance Repair": WashingMachine,
  "Gate Motors": DoorOpen,
  "Roof Repairs": Home,
  Waterproofing: Umbrella,
  "Aircon Repair": Wind,
};

export default function ProviderCover({ provider, className = "", showName = false }) {
  const Icon = iconMap[provider.category] || Wrench;
  const color = provider.coverColor || "#127C56";
  return (
    <div
      className={`relative w-full h-full overflow-hidden rounded-2xl ${className}`}
      style={{ background: color }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      />
      <div
        className="absolute -right-12 -top-12 h-44 w-44 rounded-full"
        style={{ background: "rgba(255,255,255,0.10)" }}
      />
      <div
        className="absolute -left-10 -bottom-12 h-32 w-32 rounded-full"
        style={{ background: "rgba(255,255,255,0.07)" }}
      />
      <div className="absolute inset-0 p-5 flex flex-col justify-between text-white">
        <div className="flex items-center justify-between">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
            <Icon size={20} strokeWidth={2.2} />
          </span>
          <span className="text-[10px] uppercase tracking-[0.18em] font-semibold opacity-80">
            {provider.category}
          </span>
        </div>
        <div>
          {showName && (
            <div className="font-display text-lg font-bold leading-tight">
              {provider.name}
            </div>
          )}
          <div className="mt-1 text-[11px] opacity-80 inline-flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber animate-pulseDot" />
            Serving {provider.area}
          </div>
        </div>
      </div>
    </div>
  );
}

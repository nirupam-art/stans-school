import type { LucideIcon } from "lucide-react";

const shield = "polygon(0 0, 100% 0, 100% 78%, 50% 100%, 0 78%)";

/** Icon inside a white shield with a gold border, the site's icon badge. */
export default function ShieldIcon({ icon: Icon, size = "md" }: { icon: LucideIcon; size?: "sm" | "md" }) {
  const box = size === "sm" ? "h-[66px] w-[58px] pt-3" : "h-[84px] w-[74px] pt-4";
  return (
    <div className="w-fit bg-[#C89B3C] p-[3px]" style={{ clipPath: shield }}>
      <div className={`flex items-start justify-center bg-white ${box}`} style={{ clipPath: shield }}>
        <Icon size={size === "sm" ? 28 : 36} strokeWidth={1.6} className="text-[#0F2747]" aria-hidden="true" />
      </div>
    </div>
  );
}

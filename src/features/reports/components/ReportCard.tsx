
import type { ReactNode } from "react";

type ReportCardProps = {
  title: string;
  value: string | number;
  description: string;
  icon: ReactNode;
};

const ReportCard = ({
  title,
  value,
  description,
  icon,
}: ReportCardProps) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-[3px] transition hover:border-[#49D6C8]/30">
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-[#A9C0CA]">
          {title}
        </p>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#49D6C8]/10 text-xl text-[#49D6C8]">
          {icon}
        </div>
      </div>

      <h3 className="mb-2 text-3xl font-bold text-white">
        {value}
      </h3>

      <p className="text-xs text-[#829EAA]">
        {description}
      </p>
    </div>
  );
};

export default ReportCard;

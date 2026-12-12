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
    <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 backdrop-blur-[3px] transition hover:border-[var(--color-accent)]/40">
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-[var(--text-secondary)]">
          {title}
        </p>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-xl text-[var(--color-accent)]">
          {icon}
        </div>
      </div>

      <h3 className="mb-2 text-3xl font-bold text-[var(--text-primary)]">
        {value}
      </h3>

      <p className="text-xs text-[var(--text-secondary)]">
        {description}
      </p>
    </div>
  );
};

export default ReportCard;
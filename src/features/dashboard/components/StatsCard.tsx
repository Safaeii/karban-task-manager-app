
type StatsCardProps = {
  title: string;
  value: number;
  color: string;
};

function StatsCard({ title, value, color }: StatsCardProps) {
  return (
    <div
      className="
        group relative overflow-hidden rounded-2xl
        border border-[var(--border-color)]
        bg-[var(--surface)]
        p-4 backdrop-blur-[3px]
        transition-all duration-300
        hover:-translate-y-1
        hover:shadow-lg
        sm:p-5
      "
    >
      {/* Accent */}
      <div
        className="absolute right-0 top-0 h-full w-1 opacity-80 transition-opacity group-hover:opacity-100"
        style={{ backgroundColor: color }}
      />

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-[var(--text-secondary)]">
          {title}
        </p>

        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{
            backgroundColor: color,
            boxShadow: `0 0 12px ${color}80`,
          }}
        />
      </div>

      <h2
        className="mt-3 text-3xl font-black tabular-nums"
        style={{ color }}
      >
        {value.toLocaleString("fa-IR")}
      </h2>

      <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
        تعداد وظایف ثبت‌شده
      </p>
    </div>
  );
}

export default StatsCard;

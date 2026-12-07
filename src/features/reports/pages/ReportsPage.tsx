
import {
  FiBarChart2,
  FiCheckCircle,
  FiClock,
  FiTarget,
} from "react-icons/fi";

function ReportsPage() {
  const stats = [
    {
      title: "کل وظایف",
      value: "۲۴",
      icon: FiTarget,
    },
    {
      title: "وظایف تکمیل‌شده",
      value: "۱۸",
      icon: FiCheckCircle,
    },
    {
      title: "وظایف در انتظار",
      value: "۶",
      icon: FiClock,
    },
  ];

  return (
    <main dir="rtl" className="min-h-screen bg-[#102D3B] p-4 text-white sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-xl bg-[#49D6C8]/10 p-3 text-[#49D6C8]">
            <FiBarChart2 size={25} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">آمار و گزارش‌ها</h1>
            <p className="mt-1 text-sm text-[#A9C0CA]">
              عملکرد و میزان پیشرفت خودت رو بررسی کن
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-white/10 bg-white/[0.035] p-5"
              >
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-sm text-[#A9C0CA]">{stat.title}</p>
                  <Icon size={22} className="text-[#49D6C8]" />
                </div>

                <h2 className="text-3xl font-bold">{stat.value}</h2>
              </div>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.035] p-6">
          <h2 className="mb-3 text-lg font-semibold">گزارش عملکرد</h2>
          <p className="text-sm leading-7 text-[#A9C0CA]">
            نمودارهای پیشرفت و گزارش‌های هفتگی در این بخش قرار خواهند گرفت.
          </p>
        </div>
      </div>
    </main>
  );
}

export default ReportsPage;

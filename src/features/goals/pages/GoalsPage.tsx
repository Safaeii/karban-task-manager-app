
import { FiTarget, FiPlus, FiTrendingUp } from "react-icons/fi";

function GoalsPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#102D3B] p-4 text-white sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#49D6C8]/10 p-3 text-[#49D6C8]">
              <FiTarget size={25} />
            </div>
            <div>
              <h1 className="text-2xl font-bold">اهداف من</h1>
              <p className="mt-1 text-sm text-[#A9C0CA]">
                هدف‌گذاری کن و پیشرفتت رو دنبال کن
              </p>
            </div>
          </div>

          <button className="flex items-center gap-2 rounded-xl bg-[#49D6C8] px-4 py-3 text-sm font-semibold text-[#102D3B] transition hover:bg-[#70E8DC]">
            <FiPlus size={18} />
            هدف جدید
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "یادگیری برنامه‌نویسی", progress: 65 },
            { title: "افزایش بهره‌وری", progress: 40 },
            { title: "مطالعه روزانه", progress: 80 },
          ].map((goal) => (
            <div key={goal.title} className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
              <div className="mb-5 flex items-center justify-between">
                <FiTarget size={22} className="text-[#49D6C8]" />
                <span className="text-sm text-[#49D6C8]">{goal.progress}٪</span>
              </div>

              <h3 className="font-semibold">{goal.title}</h3>

              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#49D6C8]"
                  style={{ width: `${goal.progress}%` }}
                />
              </div>

              <p className="mt-3 flex items-center gap-2 text-xs text-[#A9C0CA]">
                <FiTrendingUp />
                میزان پیشرفت هدف
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default GoalsPage;

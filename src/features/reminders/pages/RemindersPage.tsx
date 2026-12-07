
import { FiBell, FiPlus, FiClock } from "react-icons/fi";

function RemindersPage() {
  const reminders = [
    { title: "بررسی وظایف روزانه", time: "امروز - ۹:۰۰" },
    { title: "تمرین برنامه‌نویسی", time: "امروز - ۱۶:۰۰" },
    { title: "برنامه‌ریزی هفته آینده", time: "فردا - ۱۰:۰۰" },
  ];

  return (
    <main dir="rtl" className="min-h-screen bg-[#102D3B] p-4 text-white sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#49D6C8]/10 p-3 text-[#49D6C8]">
              <FiBell size={25} />
            </div>
            <div>
              <h1 className="text-2xl font-bold">یادآورها</h1>
              <p className="mt-1 text-sm text-[#A9C0CA]">
                هیچ کار مهمی رو فراموش نکن
              </p>
            </div>
          </div>

          <button className="flex items-center gap-2 rounded-xl bg-[#49D6C8] px-4 py-3 text-sm font-semibold text-[#102D3B] transition hover:bg-[#70E8DC]">
            <FiPlus size={18} />
            یادآور جدید
          </button>
        </div>

        <div className="space-y-3">
          {reminders.map((reminder, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:bg-white/[0.06]"
            >
              <div>
                <h3 className="font-semibold">{reminder.title}</h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-[#A9C0CA]">
                  <FiClock size={15} />
                  {reminder.time}
                </p>
              </div>

              <FiBell className="text-[#49D6C8]" size={21} />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default RemindersPage;

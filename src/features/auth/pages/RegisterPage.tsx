
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiUserPlus, FiArrowLeft } from "react-icons/fi";

function RegisterPage() {
  const navigate = useNavigate();

  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F3F7FC] px-4 py-10"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#EAF3FC] via-[#F8FAFD] to-[#DCEBFA]" />

      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#7DA9D8]/25 blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#A9C9EA]/35 blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-lg"
      >
        <div className="rounded-[28px] border border-white/80 bg-white/85 p-6 shadow-[0_20px_70px_rgba(73,115,165,0.12)] backdrop-blur-xl sm:p-9">
          <div className="mb-7 flex flex-col items-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A9C9EA] to-[#6F9FCF] text-white shadow-lg shadow-blue-200/60">
              <FiUserPlus size={29} />
            </div>

            <h1 className="text-2xl font-black text-[#26364A]">
              ورود مستقیم به کاربان
            </h1>

            <p className="mt-3 text-center text-sm leading-7 text-[#8493A5]">
              برای استفاده از کاربان نیازی به ساخت حساب کاربری نیست.
              <br />
              اطلاعات و وظایفت در همین مرورگر ذخیره می‌شوند.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-[#6F9FCF] to-[#7DA9D8] py-3.5 font-bold text-white shadow-lg shadow-blue-200/50 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-200/70"
          >
            ورود به داشبورد
            <FiArrowLeft className="transition-transform group-hover:-translate-x-1" />
          </button>

          <div className="mt-7 border-t border-[#EDF2F8] pt-6 text-center">
            <p className="text-sm text-[#8493A5]">
              همین حالا برنامه‌هات رو مدیریت کن 💙
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-[#91A3B8]">
          کاربان؛ همراه تو در مسیر رسیدن به اهدافت 💙
        </p>
      </motion.div>
    </main>
  );
}

export default RegisterPage;

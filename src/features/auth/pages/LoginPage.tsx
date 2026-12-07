
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft, FiLogIn, FiCheckCircle } from "react-icons/fi";

function LoginPage() {
  const navigate = useNavigate();

  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F1F6F7] px-4 py-12"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white via-[#F1F6F7] to-[#DCEBED]" />

      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#49A6A0]/15 blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#315D70]/15 blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-[430px]"
      >
        <div className="rounded-[28px] border border-[#E1EAED] bg-white p-7 shadow-[0_25px_80px_rgba(32,59,80,0.10)] sm:p-10">

          {/* Logo */}
          <div className="mb-8 flex flex-col items-center">
            <div className="mb-5 flex h-[72px] w-[72px] items-center justify-center rounded-[22px] bg-gradient-to-br from-[#49A6A0] to-[#315D70] text-white shadow-lg shadow-[#49A6A0]/20">
              <FiLogIn size={30} />
            </div>

            <span className="mb-3 rounded-full bg-[#E8F4F3] px-4 py-1.5 text-xs font-bold text-[#315D70]">
              به فضای کاری خودت خوش اومدی
            </span>

            <h1 className="text-2xl font-black text-[#203B50] sm:text-3xl">
              ورود به کاربان
            </h1>

            <p className="mt-4 text-center text-sm leading-8 text-[#8296A1]">
              برای مدیریت وظایف و پیگیری اهدافت،
              <br className="hidden sm:block" />
              وارد فضای کاری خودت شو.
            </p>
          </div>

          {/* Benefits */}
          <div className="mb-7 space-y-3 rounded-2xl bg-[#F5F9FA] p-4">
            <div className="flex items-center gap-3 text-sm text-[#315D70]">
              <FiCheckCircle className="shrink-0 text-[#49A6A0]" size={18} />
              مدیریت و سازمان‌دهی وظایف
            </div>

            <div className="flex items-center gap-3 text-sm text-[#315D70]">
              <FiCheckCircle className="shrink-0 text-[#49A6A0]" size={18} />
              پیگیری پیشرفت و اهداف
            </div>

            <div className="flex items-center gap-3 text-sm text-[#315D70]">
              <FiCheckCircle className="shrink-0 text-[#49A6A0]" size={18} />
              برنامه‌ریزی بهتر برای روزهای شلوغ
            </div>
          </div>

          {/* Login Button */}
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#49A6A0] py-4 font-bold text-white shadow-lg shadow-[#49A6A0]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#3D918C] hover:shadow-xl hover:shadow-[#49A6A0]/30 active:translate-y-0"
          >
            ورود به داشبورد
            <FiArrowLeft
              size={19}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </button>

          <p className="mt-5 text-center text-xs text-[#8296A1]">
            بدون نیاز به وارد کردن ایمیل یا رمز عبور
          </p>
        </div>

        <p className="mt-7 text-center text-sm font-medium text-[#8296A1]">
          کاربان؛ همراه تو در مسیر رسیدن به اهدافت
          <span className="mr-1 text-[#49A6A0]">♥</span>
        </p>
      </motion.div>
    </main>
  );
}

export default LoginPage;

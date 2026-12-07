
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import Particles from "@tsparticles/react";
import type { ISourceOptions } from "@tsparticles/engine";

import { FiUserPlus, FiArrowLeft, FiCheckCircle } from "react-icons/fi";

function RegisterPage() {
  const navigate = useNavigate();

  const particlesOptions = useMemo<ISourceOptions>(
    () => ({
      fullScreen: {
        enable: false,
      },
      fpsLimit: 60,
      detectRetina: true,

      interactivity: {
        events: {
          onHover: {
            enable: true,
            mode: "grab",
          },
          resize: {
            enable: true,
          },
        },
        modes: {
          grab: {
            distance: 200,
            links: {
              opacity: 1,
            },
          },
        },
      },

      particles: {
        number: {
          value: 400,
          density: {
            enable: true,
          },
        },
        color: {
          value: ["#FFFFFF", "#8AFFF0", "#49D6C8", "#B8F7F1"],
        },
        shape: {
          type: "circle",
        },
        opacity: {
          value: {
            min: 0.7,
            max: 1,
          },
          animation: {
            enable: true,
            speed: 0.8,
            minimumValue: 0.45,
            sync: false,
          },
        },
        size: {
          value: {
            min: 1,
            max: 2.8,
          },
        },
        links: {
          enable: true,
          distance: 125,
          color: "#70E8DC",
          opacity: 0.65,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.8,
          direction: "none",
          random: true,
          straight: false,
          outModes: {
            default: "out",
          },
        },
      },
    }),
    []
  );

  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#102D3B] px-4 py-10"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#102D3B] via-[#123544] to-[#0C2633]" />

      {/* Particles */}
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <Particles
          id="register-particles"
          options={particlesOptions}
          className="h-full w-full"
        />
      </div>

      {/* Register Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-lg"
      >
        <div className="rounded-[28px] border border-white/10 bg-[#183B4B]/75 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.2)] backdrop-blur-[3px] sm:p-9">
          {/* Logo */}
          <div className="mb-8 flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#49D6C8]/20 bg-[#49D6C8]/10 text-[#49D6C8]"
            >
              <FiUserPlus size={29} />
            </motion.div>

            <span className="mb-4 rounded-full border border-[#49D6C8]/20 bg-[#49D6C8]/10 px-4 py-2 text-xs font-bold text-[#70E8DC]">
              شروع ساده و سریع
            </span>

            <h1 className="text-2xl font-black text-white">
              ورود مستقیم به کاربان
            </h1>

            <p className="mt-4 text-center text-sm leading-8 text-[#A9C0CA]">
              برای استفاده از کاربان نیازی به ساخت حساب کاربری نیست.
              <br />
              اطلاعات و وظایفت در همین مرورگر ذخیره می‌شوند.
            </p>
          </div>

          {/* Benefits */}
          <div className="mb-8 space-y-4 rounded-2xl border border-white/[0.07] bg-[#102D3B]/60 p-5">
            {[
              "شروع سریع بدون ثبت‌نام",
              "مدیریت آسان وظایف روزانه",
              "تمرکز بیشتر روی اهداف",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 text-sm text-[#D2E2E8]"
              >
                <FiCheckCircle
                  size={18}
                  className="shrink-0 text-[#49D6C8]"
                />
                {item}
              </div>
            ))}
          </div>

          {/* Button */}
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#49D6C8] py-4 font-bold text-[#102D3B] transition-all duration-300 hover:-translate-y-1 hover:bg-[#70E8DC] active:translate-y-0"
          >
            ورود به داشبورد
            <FiArrowLeft
              size={19}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </button>

          <div className="mt-7 border-t border-white/10 pt-6 text-center">
            <p className="text-sm text-[#91AEBB]">
              همین حالا برنامه‌هات رو مدیریت کن
              <span className="mr-1 text-[#49D6C8]">♥</span>
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-[#829EAA]">
          کاربان؛ همراه تو در مسیر رسیدن به اهدافت
          <span className="mr-1 text-[#49D6C8]">♥</span>
        </p>
      </motion.div>
    </main>
  );
}

export default RegisterPage;

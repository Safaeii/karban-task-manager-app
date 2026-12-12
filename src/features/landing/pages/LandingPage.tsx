import { useEffect, useMemo } from "react";
import HeroDashboard from "../../landing/HeroDashboard";
import Features from "../components/Features";

import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FiCheckCircle,
  FiTarget,
  FiTrendingUp,
} from "react-icons/fi";

import {
  tsParticles,
  type ISourceOptions,
} from "@tsparticles/engine";

import { loadSlim } from "@tsparticles/slim";

function LandingPage() {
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

  useEffect(() => {
    let container:
      | Awaited<ReturnType<typeof tsParticles.load>>
      | undefined;

    let cancelled = false;

    const initializeParticles = async () => {
      try {
        await loadSlim(tsParticles);

        if (cancelled) return;

        container = await tsParticles.load({
          id: "landing-particles",
          options: particlesOptions,
        });

        if (cancelled) {
          await container?.destroy();
        }
      } catch (error) {
        console.error("Particles initialization error:", error);
      }
    };

    void initializeParticles();

    return () => {
      cancelled = true;

      if (container) {
        void container.destroy();
      }
    };
  }, [particlesOptions]);

  return (
    <main
      dir="rtl"
      className="relative isolate min-h-screen overflow-hidden bg-[var(--app-bg)] text-[var(--text-primary)] transition-colors duration-300"
    >
      {/* Particles Background */}
      <div
        id="landing-particles"
        className="pointer-events-auto absolute inset-0 z-0"
      />

      {/* Page Content */}
      <div className="relative z-10">

        {/* Hero Section */}
        <section
          id="home"
          className="relative mx-auto flex max-w-7xl flex-col items-center px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16"
        >
          {/* Hero Content */}
          <div className="mx-auto w-full max-w-5xl rounded-2xl border border-[var(--border-color)] bg-white/10 px-4 py-8 text-center shadow-none backdrop-blur-[2px] transition-colors duration-300 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:backdrop-blur-0 sm:px-8 sm:py-10 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-accent)]/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-[var(--color-accent)] shadow-none dark:bg-white/[0.03]">
                <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
                مدیریت هوشمند کارها
              </span>

              <h1 className="mx-auto max-w-3xl text-3xl font-black leading-[1.5] tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl lg:text-[3.5rem]">
                کارهات رو مدیریت کن،
                <span className="block text-[var(--color-accent)]">
                  به اهدافت نزدیک‌تر شو
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[var(--text-secondary)] sm:mt-6 sm:text-base md:text-lg">
                با کاربان وظایفت رو مدیریت کن، برای اهدافت برنامه‌ریزی کن
                و هر روز یک قدم به موفقیت نزدیک‌تر شو.
              </p>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-col justify-center gap-3 sm:mt-8 sm:flex-row">
                <Link
                  to="/register"
                  className="rounded-xl bg-[var(--color-accent)] px-8 py-3.5 font-bold text-[#102D3B] shadow-lg shadow-[var(--color-accent)]/20 transition duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-xl"
                >
                  شروع رایگان
                </Link>

                <Link
                  to="/login"
                  className="rounded-xl border border-[var(--color-accent)]/40 bg-white/10 px-8 py-3.5 font-bold text-[var(--text-primary)] shadow-none transition duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)]/5 dark:bg-white/[0.03]"
                >
                  ورود به حساب
                </Link>
              </div>

              {/* Benefits */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 text-xs text-[var(--text-secondary)] sm:mt-8 sm:gap-x-9 sm:text-sm">
                <span className="flex items-center gap-2">
                  <FiCheckCircle className="text-base text-[var(--color-accent)]" />
                  مدیریت آسان وظایف
                </span>

                <span className="flex items-center gap-2">
                  <FiTarget className="text-base text-[var(--color-accent)]" />
                  تمرکز روی اهداف
                </span>

                <span className="flex items-center gap-2">
                  <FiTrendingUp className="text-base text-[var(--color-accent)]" />
                  پیگیری پیشرفت
                </span>
              </div>
            </motion.div>
          </div>

          {/* Dashboard Preview */}
          <div className="relative mt-10 w-full sm:mt-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <HeroDashboard />
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section
          id="features"
          className="relative mx-auto mt-10 mb-10 w-full max-w-5xl rounded-3xl border border-[var(--border-color)] bg-white/10 px-4 py-14 shadow-none backdrop-blur-[2px] transition-colors duration-300 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:backdrop-blur-0 sm:mt-12 sm:px-8 sm:py-20 lg:px-10"
        >
          <Features />
        </section>
      </div>
    </main>
  );
}

export default LandingPage;
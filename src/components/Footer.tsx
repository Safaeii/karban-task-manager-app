
import {
  FiInstagram,
  FiSend,
  FiGithub,
  FiHeart,
} from "react-icons/fi";

import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer
      dir="rtl"
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#102D3B] px-4 py-4 sm:px-6"
    >
      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">

        {/* Logo and Description */}
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <Link
            to="/"
            className="text-lg font-black text-white transition-colors duration-300 hover:text-[#70E8DC]"
          >
            کاربان
          </Link>

          <p className="text-[11px] text-[#A9C0CA]">
            برنامه‌ریزی هوشمند، روزهایی پربازده‌تر
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-[#B8CCD5] sm:gap-6">
          <Link
            to="/"
            className="transition-colors duration-300 hover:text-[#70E8DC]"
          >
            خانه
          </Link>

          <Link
            to="/dashboard"
            className="transition-colors duration-300 hover:text-[#70E8DC]"
          >
            داشبورد
          </Link>

          <Link
            to="/#about"
            className="transition-colors duration-300 hover:text-[#70E8DC]"
          >
            درباره ما
          </Link>
        </nav>

        {/* Social Links */}
        <div className="flex items-center gap-2">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="اینستاگرام"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#B8CCD5] transition-all duration-300 hover:-translate-y-1 hover:border-[#49D6C8]/40 hover:bg-[#49A6A0] hover:text-[#102D3B]"
          >
            <FiInstagram size={16} />
          </a>

          <a
            href="https://t.me"
            target="_blank"
            rel="noreferrer"
            aria-label="تلگرام"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#B8CCD5] transition-all duration-300 hover:-translate-y-1 hover:border-[#49D6C8]/40 hover:bg-[#49A6A0] hover:text-[#102D3B]"
          >
            <FiSend size={16} />
          </a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            aria-label="گیت‌هاب"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#B8CCD5] transition-all duration-300 hover:-translate-y-1 hover:border-[#49D6C8]/40 hover:bg-[#49A6A0] hover:text-[#102D3B]"
          >
            <FiGithub size={16} />
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="relative mx-auto mt-4 max-w-7xl border-t border-white/10 pt-3">
        <p className="flex flex-wrap items-center justify-center gap-1 text-center text-[10px] text-[#91AEBB]">
          ساخته شده با
          <FiHeart size={11} className="text-rose-400" />
          برای مدیریت بهتر زمان شما
          <span className="mx-1 text-white/20">|</span>
          © ۱۴۰۵ کاربان
        </p>
      </div>
    </footer>
  );
}

export default Footer;

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import clinicBg from "../../../../public/clinc.jpeg";
import { useLandingT } from "@/hooks/useT";

export const Hero = () => {
  const tl = useLandingT();

  return (
    <section className="relative flex min-h-svh w-full items-center justify-center overflow-hidden px-4 pt-24 pb-16 text-white">
      {/* صورة الخلفية */}
      <img
        src={clinicBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

     
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0, 78, 84, 0.72) 0%, rgba(0, 145, 150, 0.66) 60%, rgba(0, 185, 190, 0.72) 100%)",
        }}
      />

      {/* المحتوى */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="max-w-4xl text-4xl font-extrabold leading-[1.70] tracking-tight text-white drop-shadow-sm sm:text-5xl md:text-6xl lg:text-[64px]"
        >
          {tl("heroTitle.part1")}
          <br />
          {tl("heroTitle.part2")}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            to="/dashboard/book"
            className="inline-flex min-w-40 items-center justify-center rounded-md bg-white px-8 py-3 text-sm font-bold text-[#00979c] shadow-sm transition-all duration-200 hover:scale-[1.03] hover:bg-white/95 sm:text-base"
          >
            {tl("heroButton")}
          </Link>

          <a
            href="#how-it-works"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("how-it-works")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="inline-flex min-w-40 items-center justify-center rounded-md border border-white/90 bg-white/10 px-8 py-3 text-sm font-semibold text-white backdrop-blur-[2px] transition-all duration-200 hover:scale-[1.03] hover:bg-white/20 sm:text-base"
          >
            {tl("heroHowItWorksButton")}
          </a>
        </motion.div>
      </div>
    </section>
  );
};
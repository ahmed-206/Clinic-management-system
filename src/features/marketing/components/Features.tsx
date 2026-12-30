import { motion } from "framer-motion";
import {
  LuCalendarCheck2,
  LuShield,
  LuChartColumnDecreasing,
  LuBellRing,
  LuFileText,
  LuUsers,
} from "react-icons/lu";
import type { LandingKeys } from "@/i18n/types";
import { useLandingT } from "@/hooks/useT";

interface Feature {
  icon: React.ReactNode;
  title: LandingKeys;
  desc: LandingKeys;
}

const features: Feature[] = [
  {
    icon: <LuCalendarCheck2 size={20} />,
    title: "features.bookSelf.title",
    desc: "features.bookSelf.desc",
  },
  {
    icon: <LuShield size={20} />,
    title: "features.noDouble.title",
    desc: "features.noDouble.desc",
  },
  {
    icon: <LuChartColumnDecreasing size={20} />,
    title: "features.dashboard.title",
    desc: "features.dashboard.desc",
  },
  {
    icon: <LuBellRing size={20} />,
    title: "features.reminders.title",
    desc: "features.reminders.desc",
  },
  {
    icon: <LuFileText size={20} />,
    title: "features.prescriptions.title",
    desc: "features.prescriptions.desc",
  },
  {
    icon: <LuUsers size={20} />,
    title: "features.multiDoctor.title",
    desc: "features.multiDoctor.desc",
  },
];

export const Features = () => {
  const tl = useLandingT();

  return (
    <section
      id="features"
      className="mx-auto w-full max-w-full  py-12  md:py-20"
    >
      <div
        className="relative overflow-hidden rounded-[28px] px-5 py-14 text-white shadow-xl sm:px-8 md:px-12 md:py-16"
        style={{
          background: "linear-gradient(180deg, #00CECE 0%, #005050 100%)",
        }}
      >
        <div className="relative z-10 mb-12 space-y-3 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-bold text-white drop-shadow-sm md:text-4xl"
          >
            {tl("features.featuresTitle")}
          </motion.h2>
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col gap-4 rounded-2xl border border-white/25 bg-white/15 p-6 backdrop-blur-md transition-all duration-500 hover:border-white/45 hover:bg-white/25 hover:shadow-xl hover:shadow-[#004e54]/15"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 text-white transition-colors duration-500 group-hover:bg-white group-hover:text-[#00979c]">
                {f.icon}
              </div>

              <div>
                <h3 className="mb-1.5 text-base font-bold text-white">
                  {tl(f.title)}
                </h3>
                <p className="text-xs leading-relaxed text-white/85">
                  {tl(f.desc)}
                </p>
              </div>

              <div className="absolute right-6 bottom-0 left-6 h-0.5 scale-x-0 bg-linear-to-r from-transparent via-white/80 to-transparent transition-transform duration-700 group-hover:scale-x-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

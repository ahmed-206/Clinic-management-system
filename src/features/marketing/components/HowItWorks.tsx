import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

type Tab = 'clinic' | 'patient';

export const HowItWorks = () => {
  const { t } = useTranslation('landing');
  const [tab, setTab] = useState<Tab>('clinic');

  const stepsObj = t(
    tab === 'clinic'
      ? 'howItWorks.clinicTab'
      : 'howItWorks.patientTab',
    { returnObjects: true }
  ) as Record<string, { n: string; title: string; desc: string }>;

  const steps = Object.values(stepsObj);

  return (
    <section id="how-it-works" className="scroll-mt-16 md:scroll-mt-20 max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
      <div className="text-center space-y-4 mb-14">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl md:text-4xl font-bold text-heading"
        >
          {t('howItWorks.howItWorksTitle')}
        </motion.h2>

        {/* tab toggle */}
        <div className="flex justify-center mt-4">
          <div className="inline-flex bg-neutral-100 p-1 rounded-xl">
            {(['clinic', 'patient'] as Tab[]).map((tabKey) => (
              <button
                key={tabKey}
                onClick={() => setTab(tabKey)}
                className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                  tab === tabKey
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-secondary/50 hover:text-secondary'
                }`}
              >
                {t(
                  tabKey === 'clinic'
                    ? 'howItWorks.tab.forClinic'
                    : 'howItWorks.tab.forPatient'
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.35 }}
          
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-14 pt-10"
        >
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="group relative bg-primary p-7 pt-12 rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 flex flex-col items-center text-center"
            >
              <div className="absolute -top-7 left-1/2 -translate-x-1/2">
                <div className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center p-1">
                  <div className="w-full h-full rounded-full bg-primary flex items-center justify-center text-lg font-bold text-white group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    {s.n}
                  </div>
                </div>
              </div>

              <h3 className="text-base font-bold text-white mb-2 transition-colors duration-300 mt-2">
                {s.title}
              </h3>
              <p className="text-xs text-white/80 leading-relaxed">
                {s.desc}
              </p>

            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
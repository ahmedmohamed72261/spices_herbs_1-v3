import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '@/store';

interface AppLoadingProps {
  show: boolean;
}

export default function AppLoading({ show }: AppLoadingProps) {
  const { language } = useAppStore();
  const isEn = language === 'en';

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#070b08]/95 backdrop-blur-2xl overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
          aria-live="polite"
          aria-busy="true"
        >
          <div className="pointer-events-none absolute -top-24 left-1/3 w-[380px] h-[380px] rounded-full bg-[#10b981]/20 blur-[130px] animate-pulse" />
          <div className="pointer-events-none absolute -bottom-24 right-1/3 w-[380px] h-[380px] rounded-full bg-[#5B8C51]/20 blur-[130px] animate-pulse" />

          <motion.div
            className="relative flex flex-col items-center gap-6 px-10 py-9 rounded-[32px] bg-white/[0.04] backdrop-blur-2xl border border-[#10b981]/25 shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
            initial={{ scale: 0.92, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative w-28 h-28 flex items-center justify-center">
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#34d399] border-r-[#10b981]/40"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute inset-2 rounded-full border border-transparent border-b-[#e9c46a]/70 border-l-[#e9c46a]/25"
                animate={{ rotate: -360 }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
              />

              <div className="w-20 h-20 rounded-full bg-white p-1.5 shadow-xl ring-2 ring-[#10b981]/40 overflow-hidden flex items-center justify-center">
                <img
                  src="/assets/img/logo/falcon-herbs-logo.jpg"
                  alt="Falcon Herbs"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
            </div>

            <div className="flex flex-col items-center text-center gap-1.5">
              <span className="font-headline-sm text-lg sm:text-xl font-extrabold tracking-[0.28em] uppercase text-white">
                {isEn ? 'FALCON HERBS' : 'فالكون هيربس'}
              </span>
              <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#34d399]">
                {isEn ? "Nature's Goodness · Our Priority" : 'خيرات الطبيعة · أولويتنا'}
              </span>
            </div>

            <div className="w-44 h-1 rounded-full bg-white/10 overflow-hidden relative">
              <motion.div
                className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#34d399] to-transparent"
                animate={{ x: ['-100%', '220%'] }}
                transition={{
                  duration: 1.25,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

'use client';

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';

export function ToastStack() {
  const { toasts, dismissToast } = useMaison();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 start-5 z-50 flex max-w-sm flex-col gap-2.5"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto flex items-center justify-between gap-3 rounded-full border border-[#F5DCE5] bg-white/95 px-4 py-3 text-sm text-[#27131D] shadow-[0_14px_34px_-10px_rgba(157,23,77,0.22)] backdrop-blur-md"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#BE185D] to-[#9D174D] text-white">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span className="leading-snug text-xs font-medium sm:text-sm">{toast.text}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="rounded-full p-1 text-[#7E5A6B] transition-colors hover:bg-[#FCE7F3] hover:text-[#9D174D]"
              aria-label="بستن اعلان"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

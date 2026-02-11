'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface BubblePopupProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
}

export function BubblePopup({
  isOpen,
  onClose,
  title,
  content,
}: BubblePopupProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Elegant Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
          />

          {/* Centered Elegant Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ type: 'spring', damping: 15, stiffness: 400 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-80 sm:w-96 md:w-112.5"
          >
            <div className="bg-white/30 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-white/40">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute -top-4 -right-4 w-10 h-10 bg-white/30 hover:bg-white/50 backdrop-blur-md text-white rounded-full flex items-center justify-center transition-all shadow-lg border border-white/40"
                aria-label="Close"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Title */}
              <h3 className="font-bold text-white mb-5 text-xl tracking-tight drop-shadow-lg">
                {title}
              </h3>
              
              {/* Divider */}
              <div className="w-12 h-1 bg-white/50 rounded-full mb-5" />
              
              {/* Content */}
              <p className="text-white text-sm leading-relaxed whitespace-pre-wrap max-h-64 overflow-y-auto font-light drop-shadow">
                {content}
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

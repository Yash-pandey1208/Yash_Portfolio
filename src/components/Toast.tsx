import React from 'react';
import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';

interface ToastProps {
  message: string;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  return (
    <motion.div
      id="notification-toast"
      role="status"
      aria-live="polite"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#1A202B] text-[#F3F5F8] px-4 py-3 rounded-lg border border-white/[0.14] shadow-2xl max-w-[calc(100vw-3rem)]"
    >
      <Check className="w-4 h-4 text-[#E5A93B] shrink-0" />
      <span id="toast-message-text" className="text-sm font-medium pr-1">
        {message}
      </span>
      <button
        id="toast-close-btn"
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="text-[#8893A5] hover:text-[#F3F5F8] p-1 rounded transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

import { motion } from 'framer-motion';
import { HiHeart } from 'react-icons/hi';

export default function FloatingDonateBtn({ onClick }) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 md:hidden p-4 rounded-full
        bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-2xl
        shadow-pink-500/30 animate-pulse-slow"
      aria-label="Support us"
    >
      <HiHeart className="w-6 h-6" />
    </motion.button>
  );
}

import { HiHeart } from 'react-icons/hi';
import { motion } from 'framer-motion';

export default function DonationCTA({ onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative overflow-hidden rounded-3xl p-8 md:p-12 text-center my-12"
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-rose-500/5 to-purple-500/10" />
      <div className="absolute inset-0 glass" />

      <div className="relative z-10">
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-5xl mb-4"
        >
          ☕
        </motion.div>
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
          Enjoy the content?
        </h3>
        <p className="text-dark-400 mb-6 max-w-md mx-auto">
          This platform is completely free. If you find it helpful, 
          consider supporting us to keep it alive and growing.
        </p>
        <button
          onClick={onClick}
          className="inline-flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-bold
            bg-gradient-to-r from-pink-500 to-rose-500 text-white
            hover:shadow-xl hover:shadow-pink-500/30 hover:scale-[1.03] transition-all duration-300"
        >
          <HiHeart className="w-5 h-5" />
          Buy Me a Coffee
        </button>
      </div>
    </motion.div>
  );
}

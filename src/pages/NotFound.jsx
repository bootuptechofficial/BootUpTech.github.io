import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiHome } from 'react-icons/hi';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center hero-gradient px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-8xl mb-6"
        >
          🚀
        </motion.div>
        <h1 className="text-6xl md:text-8xl font-black gradient-text mb-4">404</h1>
        <p className="text-xl text-dark-300 mb-8">
          Oops! This page has launched into space.
        </p>
        <Link to="/" className="btn-primary inline-flex items-center gap-2">
          <HiHome className="w-5 h-5" />
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
}

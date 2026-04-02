import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowRight, HiSparkles, HiDownload, HiBookOpen } from 'react-icons/hi';
import { fetchFeaturedPosts, fetchPosts, fetchCategories } from '../utils/api';
import PostCard from '../components/blog/PostCard';
import { PostCardSkeleton } from '../components/ui/Skeleton';
import DonationCTA from '../components/donation/DonationCTA';
import AdSlot from '../components/ads/AdSlot';

export default function HomePage({ onDonateClick }) {
  const [featured, setFeatured] = useState([]);
  const [latest, setLatest] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetchFeaturedPosts().catch(() => ({ data: { posts: [] } })),
      fetchPosts({ limit: 6 }).catch(() => ({ data: { posts: [] } })),
      fetchCategories().catch(() => ({ data: { categories: [] } }))
    ]).then(([featuredRes, latestRes, catRes]) => {
      setFeatured(featuredRes.data.posts);
      setLatest(latestRes.data.posts);
      setCategories(catRes.data.categories);
      setLoading(false);
    });
  }, []);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center hero-gradient overflow-hidden">
        {/* Animated gradient orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary-600/20 blur-[120px]"
          />
          <motion.div
            animate={{ x: [0, -80, 0], y: [0, 60, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent-500/15 blur-[100px]"
          />
          <motion.div
            animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full bg-pink-500/10 blur-[80px]"
          />
        </div>

        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), 
                              linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary-500/30 bg-primary-500/10 mb-8"
            >
              <HiSparkles className="w-4 h-4 text-primary-400" />
              <span className="text-sm font-medium text-primary-300">100% Free Platform</span>
            </motion.div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white leading-tight mb-6">
              Learn Tech.{' '}
              <span className="gradient-text">Build More.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-dark-300 max-w-2xl mx-auto mb-10 text-balance">
              Free tutorials, guides, downloads, and resources for developers and tech enthusiasts. 
              No premium content, no paywalls — just pure knowledge.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/blog" className="btn-primary flex items-center gap-2 text-base">
                <HiBookOpen className="w-5 h-5" />
                Explore Blog
                <HiArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/downloads" className="btn-ghost flex items-center gap-2 text-base">
                <HiDownload className="w-5 h-5" />
                Downloads
              </Link>
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 rounded-full border-2 border-dark-500 flex justify-center pt-2"
            >
              <div className="w-1 h-2 rounded-full bg-primary-400" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <AdSlot placement="header" />

      {/* Featured Posts */}
      {(loading || featured.length > 0) && (
        <section className="section">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white">⭐ Featured</h2>
              <p className="text-dark-400 mt-1">Hand-picked top content</p>
            </div>
            <Link to="/blog" className="text-primary-400 hover:text-primary-300 text-sm font-medium flex items-center gap-1">
              View all <HiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading
              ? [...Array(3)].map((_, i) => <PostCardSkeleton key={`featured-skeleton-${i}`} />)
              : featured.map((post, i) => <PostCard key={post._id} post={post} index={i} />)
            }
          </div>
        </section>
      )}

      {/* Categories */}
      {categories.length > 0 && (
        <section className="section pt-0">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">📂 Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={`/blog?category=${encodeURIComponent(cat.name)}`}
                  className="block card p-5 text-center group"
                >
                  <h3 className="font-semibold text-white group-hover:text-primary-400 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-dark-500 text-sm mt-1">{cat.count} posts</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      <AdSlot placement="in-content" />

      {/* Latest Posts */}
      <section className="section pt-0">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white">📝 Latest Posts</h2>
            <p className="text-dark-400 mt-1">Fresh content just for you</p>
          </div>
          <Link to="/blog" className="text-primary-400 hover:text-primary-300 text-sm font-medium flex items-center gap-1">
            See all <HiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? [...Array(6)].map((_, i) => <PostCardSkeleton key={`latest-skeleton-${i}`} />)
            : latest.map((post, i) => <PostCard key={post._id} post={post} index={i} />)
          }
        </div>

        {!loading && latest.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">📭</div>
            <h3 className="text-xl font-bold text-white mb-2">No posts yet</h3>
            <p className="text-dark-400">Content is coming soon. Stay tuned!</p>
          </div>
        )}
      </section>

      {/* Donation CTA */}
      <div className="section pt-0">
        <DonationCTA onClick={onDonateClick} />
      </div>

      <AdSlot placement="footer" />
    </div>
  );
}

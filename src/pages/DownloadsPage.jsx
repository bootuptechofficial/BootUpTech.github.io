import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiSearch } from 'react-icons/hi';
import { fetchDownloads, fetchDownloadCategories } from '../utils/api';
import DownloadCard from '../components/downloads/DownloadCard';
import { DownloadCardSkeleton } from '../components/ui/Skeleton';

export default function DownloadsPage() {
  const [searchParams] = useSearchParams();
  const [downloads, setDownloads] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOS, setSelectedOS] = useState(searchParams.get('os') || '');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchDownloadCategories().then(res => setCategories(res.data.categories)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = {
      ...(selectedOS && { os: selectedOS }),
      ...(selectedCategory && { category: selectedCategory }),
      ...(search && { search }),
    };
    fetchDownloads(params)
      .then(res => setDownloads(res.data.downloads))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [selectedOS, selectedCategory, search]);

  const osOptions = [
    { value: '', label: 'All' },
    { value: 'windows', label: '🪟 Windows' },
    { value: 'mac', label: '🍎 Mac' },
    { value: 'linux', label: '🐧 Linux' },
    { value: 'android', label: '📱 Android' },
  ];

  return (
    <div className="pt-20">
      <section className="section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">📥 Downloads</h1>
          <p className="text-dark-400">Free software, tools, and resources.</p>
        </motion.div>

        {/* Filters */}
        <div className="mt-8 flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search downloads..."
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-dark-800/50 border border-dark-700 text-white
                placeholder-dark-400 focus:outline-none focus:border-primary-500 transition-all"
            />
          </div>

          {/* OS Filter */}
          <div className="flex gap-2 flex-wrap">
            {osOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => setSelectedOS(opt.value)}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  selectedOS === opt.value
                    ? 'gradient-bg text-white'
                    : 'bg-dark-800 text-dark-300 hover:text-white border border-dark-700'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category pills */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            <button
              onClick={() => setSelectedCategory('')}
              className={`tag ${!selectedCategory ? 'bg-primary-500/30 border-primary-500/50' : ''}`}
            >
              All
            </button>
            {categories.map(cat => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`tag ${selectedCategory === cat.name ? 'bg-primary-500/30 border-primary-500/50' : ''}`}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>
        )}

        {/* Downloads Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {loading
            ? [...Array(6)].map((_, i) => <DownloadCardSkeleton key={`download-skeleton-${i}`} />)
            : downloads.map((dl, i) => <DownloadCard key={dl._id} download={dl} index={i} />)
          }
        </div>

        {!loading && downloads.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">📦</div>
            <h3 className="text-xl font-bold text-white mb-2">No downloads found</h3>
            <p className="text-dark-400">Try different filters or check back later.</p>
          </div>
        )}
      </section>
    </div>
  );
}

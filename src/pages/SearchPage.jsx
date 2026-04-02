import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiSearch } from 'react-icons/hi';
import { fetchPosts } from '../utils/api';
import PostCard from '../components/blog/PostCard';
import { PostCardSkeleton } from '../components/ui/Skeleton';
import { useDebounce } from '../hooks/useAnalytics';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (debouncedQuery.trim()) {
      setLoading(true);
      fetchPosts({ search: debouncedQuery, limit: 20 })
        .then(res => setResults(res.data.posts))
        .catch(() => {})
        .finally(() => setLoading(false));
    } else {
      setResults([]);
    }
  }, [debouncedQuery]);

  return (
    <div className="pt-20">
      <section className="section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-white mb-6">🔍 Search</h1>

          <div className="relative max-w-2xl">
            <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for tutorials, guides, downloads..."
              autoFocus
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-dark-800/50 border border-dark-700 text-white text-lg
                placeholder-dark-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
            />
          </div>
        </motion.div>

        {query && (
          <p className="text-dark-400 mt-6">
            {loading ? 'Searching...' : `${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"`}
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {loading
            ? [...Array(3)].map((_, i) => <PostCardSkeleton key={`search-skeleton-${i}`} />)
            : results.map((post, i) => <PostCard key={post._id} post={post} index={i} />)
          }
        </div>

        {!loading && query && results.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔎</div>
            <h3 className="text-xl font-bold text-white mb-2">No results found</h3>
            <p className="text-dark-400">Try different search terms.</p>
          </div>
        )}
      </section>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiSearch, HiFilter, HiX } from 'react-icons/hi';
import { fetchPosts, fetchCategories, fetchTags } from '../utils/api';
import PostCard from '../components/blog/PostCard';
import { PostCardSkeleton } from '../components/ui/Skeleton';
import AdSlot from '../components/ads/AdSlot';
import { useDebounce } from '../hooks/useAnalytics';

export default function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedTag, setSelectedTag] = useState(searchParams.get('tag') || '');
  const [showFilters, setShowFilters] = useState(false);

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    fetchCategories().then(res => setCategories(res.data.categories)).catch(() => {});
    fetchTags().then(res => setTags(res.data.tags)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = {
      page: pagination.page,
      limit: 12,
      ...(debouncedSearch && { search: debouncedSearch }),
      ...(selectedCategory && { category: selectedCategory }),
      ...(selectedTag && { tag: selectedTag }),
    };

    fetchPosts(params)
      .then(res => {
        setPosts(res.data.posts);
        setPagination(prev => ({
          ...prev,
          totalPages: res.data.pagination.totalPages,
          total: res.data.pagination.total
        }));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [pagination.page, debouncedSearch, selectedCategory, selectedTag]);

  const clearFilters = () => {
    setSearch('');
    setSelectedCategory('');
    setSelectedTag('');
    setPagination(prev => ({ ...prev, page: 1 }));
    setSearchParams({});
  };

  const hasActiveFilters = search || selectedCategory || selectedTag;

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">📝 Blog</h1>
          <p className="text-dark-400">Tutorials, guides, and tech articles — all free.</p>
        </motion.div>

        {/* Search bar */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPagination(p => ({ ...p, page: 1 })); }}
              placeholder="Search posts..."
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-dark-800/50 border border-dark-700 text-white
                placeholder-dark-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl border transition-all
              ${showFilters || hasActiveFilters
                ? 'border-primary-500 text-primary-400 bg-primary-500/10'
                : 'border-dark-700 text-dark-300 hover:border-dark-600'
              }`}
          >
            <HiFilter className="w-5 h-5" />
            Filters
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-primary-500" />
            )}
          </button>
        </div>

        {/* Filters panel */}
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className="mt-4 p-6 glass rounded-2xl"
          >
            {hasActiveFilters && (
              <button onClick={clearFilters} className="flex items-center gap-1 text-sm text-rose-400 hover:text-rose-300 mb-4">
                <HiX className="w-4 h-4" /> Clear all filters
              </button>
            )}

            {/* Categories */}
            {categories.length > 0 && (
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-dark-300 mb-2">Categories</h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map(cat => (
                    <button
                      key={cat.name}
                      onClick={() => {
                        setSelectedCategory(selectedCategory === cat.name ? '' : cat.name);
                        setPagination(p => ({ ...p, page: 1 }));
                      }}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                        selectedCategory === cat.name
                          ? 'gradient-bg text-white'
                          : 'bg-dark-800 text-dark-300 hover:text-white'
                      }`}
                    >
                      {cat.name} ({cat.count})
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            {tags.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-dark-300 mb-2">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {tags.slice(0, 20).map(tag => (
                    <button
                      key={tag.name}
                      onClick={() => {
                        setSelectedTag(selectedTag === tag.name ? '' : tag.name);
                        setPagination(p => ({ ...p, page: 1 }));
                      }}
                      className={`tag ${selectedTag === tag.name ? 'bg-primary-500/30 border-primary-500/50' : ''}`}
                    >
                      #{tag.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </section>

      <AdSlot placement="header" />

      {/* Posts Grid */}
      <section className="section pt-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? [...Array(6)].map((_, i) => <PostCardSkeleton key={`blog-skeleton-${i}`} />)
            : posts.map((post, i) => <PostCard key={post._id} post={post} index={i} />)
          }
        </div>

        {!loading && posts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-white mb-2">No posts found</h3>
            <p className="text-dark-400">Try different search terms or filters.</p>
            {hasActiveFilters && (
              <button onClick={clearFilters} className="mt-4 btn-ghost text-sm">
                Clear filters
              </button>
            )}
          </div>
        )}

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            {[...Array(pagination.totalPages)].map((_, i) => (
              <button
                key={`page-${i + 1}`}
                onClick={() => setPagination(p => ({ ...p, page: i + 1 }))}
                className={`w-10 h-10 rounded-xl text-sm font-medium transition-all ${
                  pagination.page === i + 1
                    ? 'gradient-bg text-white'
                    : 'bg-dark-800 text-dark-400 hover:text-white'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

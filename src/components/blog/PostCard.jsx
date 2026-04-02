import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiEye, HiClock, HiTag } from 'react-icons/hi';

export default function PostCard({ post, index = 0 }) {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Link to={`/post/${post.slug}`} className="block card group">
        {/* Image */}
        {post.featuredImage && (
          <div className="relative overflow-hidden aspect-video">
            <img
              src={post.featuredImage}
              alt={post.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent" />
            {post.isFeatured && (
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-primary-500 text-white">
                ⭐ Featured
              </span>
            )}
          </div>
        )}

        {/* Content */}
        <div className="p-5">
          {/* Category */}
          <div className="flex items-center gap-2 mb-3">
            <span className="tag">{post.category}</span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-white group-hover:text-primary-400 transition-colors line-clamp-2 mb-2">
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-dark-400 text-sm line-clamp-2 mb-4">
            {post.excerpt}
          </p>

          {/* Meta */}
          <div className="flex items-center gap-4 text-xs text-dark-500">
            <span className="flex items-center gap-1">
              <HiClock className="w-3.5 h-3.5" />
              {formatDate(post.createdAt)}
            </span>
            <span className="flex items-center gap-1">
              <HiEye className="w-3.5 h-3.5" />
              {post.views || 0} views
            </span>
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {post.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="text-xs text-dark-500 flex items-center gap-1">
                  <HiTag className="w-3 h-3" />
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.article>
  );
}

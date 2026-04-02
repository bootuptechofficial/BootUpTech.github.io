import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiClock, HiEye, HiTag, HiArrowLeft, HiShare } from 'react-icons/hi';
import { fetchPostBySlug } from '../utils/api';
import PostCard from '../components/blog/PostCard';
import DonationCTA from '../components/donation/DonationCTA';
import AdSlot from '../components/ads/AdSlot';
import Skeleton from '../components/ui/Skeleton';

export default function PostPage({ onDonateClick }) {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    window.scrollTo(0, 0);
    fetchPostBySlug(slug)
      .then(res => {
        setPost(res.data.post);
        setRelated(res.data.related || []);
      })
      .catch(() => setPost(null))
      .finally(() => setLoading(false));
  }, [slug]);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'long', day: 'numeric', year: 'numeric'
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: post.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  if (loading) {
    return (
      <div className="pt-24 section max-w-4xl">
        <Skeleton className="h-8 w-3/4 mb-4" />
        <Skeleton className="h-6 w-1/2 mb-8" />
        <Skeleton className="h-80 w-full mb-6" />
        <Skeleton className="h-4 w-full mb-2" count={10} />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="pt-24 section text-center">
        <div className="text-6xl mb-4">😕</div>
        <h1 className="text-3xl font-bold text-white mb-4">Post not found</h1>
        <p className="text-dark-400 mb-6">The post you're looking for doesn't exist or has been removed.</p>
        <Link to="/blog" className="btn-primary inline-flex items-center gap-2">
          <HiArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Article Header */}
      <article className="section max-w-4xl pb-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Back link */}
          <Link to="/blog" className="inline-flex items-center gap-2 text-dark-400 hover:text-primary-400 text-sm mb-6 transition-colors">
            <HiArrowLeft className="w-4 h-4" /> Back to blog
          </Link>

          {/* Category */}
          <div className="mb-4">
            <span className="tag">{post.category}</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight mb-4">
            {post.seoTitle || post.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-dark-400 mb-8">
            <span className="flex items-center gap-1.5">
              <HiClock className="w-4 h-4" />
              {formatDate(post.createdAt)}
            </span>
            <span className="flex items-center gap-1.5">
              <HiEye className="w-4 h-4" />
              {post.views} views
            </span>
            {post.author && (
              <span>By {post.author.name}</span>
            )}
            <button onClick={handleShare} className="flex items-center gap-1.5 hover:text-primary-400 transition-colors ml-auto">
              <HiShare className="w-4 h-4" /> Share
            </button>
          </div>

          {/* Featured Image */}
          {post.featuredImage && (
            <div className="rounded-2xl overflow-hidden mb-8">
              <img
                src={post.featuredImage}
                alt={post.title}
                className="w-full h-auto object-cover"
              />
            </div>
          )}
        </motion.div>
      </article>

      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <AdSlot placement="header" />
      </div>

      {/* Article Content */}
      <div className="max-w-4xl mx-auto px-4 md:px-6 pb-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="prose-custom"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <AdSlot placement="after-article" />
      </div>

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 border-t border-dark-800">
          <div className="flex items-center gap-2 flex-wrap">
            <HiTag className="w-4 h-4 text-dark-500" />
            {post.tags.map((tag) => (
              <Link key={tag} to={`/blog?tag=${encodeURIComponent(tag)}`} className="tag">
                #{tag}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Donation CTA */}
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <DonationCTA onClick={onDonateClick} />
      </div>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="section">
          <h2 className="text-2xl font-bold text-white mb-8">📚 Related Posts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p, i) => (
              <PostCard key={p._id} post={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

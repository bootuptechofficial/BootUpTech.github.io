import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiDownload, HiArrowLeft, HiDesktopComputer, HiInformationCircle } from 'react-icons/hi';
import { FaWindows, FaApple, FaLinux, FaAndroid } from 'react-icons/fa';
import { fetchDownloadBySlug } from '../utils/api';
import DownloadCard from '../components/downloads/DownloadCard';
import Skeleton from '../components/ui/Skeleton';

const osIcons = { windows: FaWindows, mac: FaApple, linux: FaLinux, android: FaAndroid };
const osNames = { windows: 'Windows', mac: 'macOS', linux: 'Linux', android: 'Android', ios: 'iOS' };

export default function DownloadDetailPage() {
  const { slug } = useParams();
  const [download, setDownload] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    window.scrollTo(0, 0);
    fetchDownloadBySlug(slug)
      .then(res => setDownload(res.data.download))
      .catch(() => setDownload(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="pt-24 section max-w-4xl">
        <Skeleton className="h-8 w-3/4 mb-4" />
        <Skeleton className="h-40 w-full mb-6" />
        <Skeleton className="h-14 w-full" />
      </div>
    );
  }

  if (!download) {
    return (
      <div className="pt-24 section text-center">
        <div className="text-6xl mb-4">📦</div>
        <h1 className="text-3xl font-bold text-white mb-4">Download not found</h1>
        <Link to="/downloads" className="btn-primary inline-flex items-center gap-2">
          <HiArrowLeft className="w-4 h-4" /> Browse Downloads
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <section className="section max-w-4xl">
        <Link to="/downloads" className="inline-flex items-center gap-2 text-dark-400 hover:text-primary-400 text-sm mb-6 transition-colors">
          <HiArrowLeft className="w-4 h-4" /> Back to downloads
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-3xl p-6 md:p-10"
        >
          <div className="flex flex-col md:flex-row gap-6">
            {/* Icon */}
            {download.image ? (
              <img src={download.image} alt={download.title} className="w-20 h-20 rounded-2xl object-cover" />
            ) : (
              <div className="w-20 h-20 rounded-2xl gradient-bg flex items-center justify-center flex-shrink-0">
                <HiDesktopComputer className="w-10 h-10 text-white" />
              </div>
            )}

            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">{download.title}</h1>
              <p className="text-dark-400 leading-relaxed mb-6">{download.description}</p>

              {/* File Info */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {download.version && (
                  <div className="glass rounded-xl p-4 text-center">
                    <p className="text-xs text-dark-500 mb-1">Version</p>
                    <p className="font-semibold text-white">{download.version}</p>
                  </div>
                )}
                {download.fileSize && (
                  <div className="glass rounded-xl p-4 text-center">
                    <p className="text-xs text-dark-500 mb-1">Size</p>
                    <p className="font-semibold text-white">{download.fileSize}</p>
                  </div>
                )}
                <div className="glass rounded-xl p-4 text-center">
                  <p className="text-xs text-dark-500 mb-1">Downloads</p>
                  <p className="font-semibold text-white">{download.downloadCount || 0}</p>
                </div>
                <div className="glass rounded-xl p-4 text-center">
                  <p className="text-xs text-dark-500 mb-1">Category</p>
                  <p className="font-semibold text-white">{download.category}</p>
                </div>
              </div>

              {/* OS Compatibility */}
              {download.os && download.os.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-sm font-semibold text-dark-300 mb-3 flex items-center gap-2">
                    <HiInformationCircle className="w-4 h-4" /> Compatible With
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {download.os.map((os) => {
                      const Icon = osIcons[os] || HiDesktopComputer;
                      return (
                        <div key={os} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-dark-800 border border-dark-700">
                          <Icon className="w-5 h-5 text-primary-400" />
                          <span className="text-sm text-dark-200">{osNames[os] || os}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Download Button */}
              <motion.a
                href={download.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl gradient-bg text-white 
                  font-bold text-lg shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 transition-all"
              >
                <HiDownload className="w-6 h-6" />
                Download Now
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Related Downloads */}
        {download.relatedDownloads && download.relatedDownloads.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-white mb-6">📦 Related Downloads</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {download.relatedDownloads.map((dl, i) => (
                <DownloadCard key={dl._id} download={dl} index={i} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

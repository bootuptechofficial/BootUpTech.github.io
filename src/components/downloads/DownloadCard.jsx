import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiDownload, HiDesktopComputer } from 'react-icons/hi';
import { FaWindows, FaApple, FaLinux, FaAndroid } from 'react-icons/fa';

const osIcons = {
  windows: FaWindows,
  mac: FaApple,
  linux: FaLinux,
  android: FaAndroid,
  ios: FaApple,
};

export default function DownloadCard({ download, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Link to={`/download/${download.slug}`} className="block card group p-5">
        {/* Icon or Image */}
        <div className="flex items-start gap-4">
          {download.image ? (
            <img src={download.image} alt={download.title} className="w-14 h-14 rounded-xl object-cover" loading="lazy" />
          ) : (
            <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center">
              <HiDesktopComputer className="w-7 h-7 text-white" />
            </div>
          )}

          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-white group-hover:text-primary-400 transition-colors line-clamp-1">
              {download.title}
            </h3>
            <p className="text-dark-400 text-sm line-clamp-2 mt-1">{download.description}</p>
          </div>
        </div>

        {/* Meta */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-dark-700/50">
          <div className="flex items-center gap-3 text-xs text-dark-500">
            {download.version && <span>v{download.version}</span>}
            {download.fileSize && <span>{download.fileSize}</span>}
          </div>

          {/* OS icons */}
          <div className="flex items-center gap-1.5">
            {download.os?.map((os) => {
              const Icon = osIcons[os] || HiDesktopComputer;
              return <Icon key={os} className="w-4 h-4 text-dark-400" title={os} />;
            })}
          </div>
        </div>

        {/* Download button */}
        <div className="mt-4">
          <span className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-primary-500/30 
            text-primary-400 text-sm font-semibold group-hover:gradient-bg group-hover:text-white group-hover:border-transparent 
            transition-all duration-300">
            <HiDownload className="w-4 h-4" />
            Download
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

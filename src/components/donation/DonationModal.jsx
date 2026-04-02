import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiClipboardCopy, HiExternalLink, HiCheckCircle } from 'react-icons/hi';
import { fetchDonationInfo } from '../../utils/api';

export default function DonationModal({ isOpen, onClose }) {
  const [info, setInfo] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    if (isOpen) {
      fetchDonationInfo().then(res => setInfo(res.data)).catch(() => {});
    }
  }, [isOpen]);

  // Close on Escape key for reliability
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose && onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const copyToClipboard = async (text, id) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        // fallback
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      // ignore copy errors
    }
  };

  const iconMap = {
    buymeacoffee: '☕',
    jazzcash: '📱',
    easypaisa: '💚',
    custom: '💳',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4"
          >
            <div
              className="glass rounded-3xl w-full max-w-lg max-h-[85vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
            >
              {/* Header */}
              <div className="relative p-6 pb-0">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 rounded-xl text-dark-400 hover:text-white hover:bg-dark-800 transition-all"
                >
                  <HiX className="w-5 h-5" />
                </button>

                <div className="text-center mb-6">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-4xl mb-3"
                  >
                    ❤️
                  </motion.div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    {info?.donationTitle || 'Support BootUP Tech ❤️'}
                  </h2>
                  <p className="text-dark-400 text-sm">
                    {info?.donationMessage || 'This platform is free. Your support keeps it alive.'}
                  </p>
                </div>
              </div>

              {/* Payment methods */}
              <div className="p-6 pt-0 space-y-3">
                {info?.paymentMethods?.map((method, idx) => (
                  <motion.div
                    key={method._id || method.id || `${method.type || 'm'}-${idx}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass rounded-2xl p-4 hover:border-primary-500/30 transition-all group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-2xl">{method.icon || iconMap[method.type] || '💳'}</div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-white text-sm">{method.label}</h3>
                        {method.details && (
                          <p className="text-dark-400 text-xs mt-1">{method.details}</p>
                        )}
                        {method.instructions && (
                          <p className="text-dark-500 text-xs mt-1 italic">{method.instructions}</p>
                        )}

                        <div className="flex items-center gap-2 mt-3">
                          {/* Phone number with copy */}
                          {method.phoneNumber && (
                            <button
                              onClick={() => copyToClipboard(method.phoneNumber, `phone-${idx}`)}
                              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-dark-800 hover:bg-dark-700
                                text-xs font-mono text-dark-200 transition-all"
                            >
                              <span>{method.phoneNumber}</span>
                              {copiedId === `phone-${idx}` ? (
                                <HiCheckCircle className="w-4 h-4 text-green-500" />
                              ) : (
                                <HiClipboardCopy className="w-4 h-4 text-dark-400" />
                              )}
                            </button>
                          )}

                          {/* External link */}
                          {method.link && (
                            <a
                              href={method.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 px-4 py-1.5 rounded-lg gradient-bg text-white text-xs font-semibold
                                hover:shadow-lg hover:shadow-primary-500/25 transition-all"
                            >
                              <span>Pay Now</span>
                              <HiExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {(!info?.paymentMethods || info.paymentMethods.length === 0) && (
                  <p className="text-center text-dark-500 py-8">
                    Donation methods are being set up. Check back soon! 
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

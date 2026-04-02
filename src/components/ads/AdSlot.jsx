import { useEffect, useRef, useState } from 'react';
import { fetchAdsByPlacement } from '../../utils/api';

export default function AdSlot({ placement }) {
  const [ads, setAds] = useState([]);
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Lazy load: only fetch when visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      fetchAdsByPlacement(placement)
        .then(res => setAds(res.data.ads))
        .catch(() => {});
    }
  }, [isVisible, placement]);

  if (!ads.length) return <div ref={containerRef} />;

  return (
    <div ref={containerRef} className="my-6">
      {ads.map((ad) => (
        <div
          key={ad._id}
          className="ad-slot"
          dangerouslySetInnerHTML={{ __html: ad.code }}
        />
      ))}
    </div>
  );
}

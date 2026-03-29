import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const VideoCard = ({ title, category, videoUrl, thumbnailUrl, variant = 'landscape' }) => {
  const videoRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.play().catch(e => console.error("Video play failed:", e));
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }} // Snappy tactile feel
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative rounded-2xl overflow-hidden cursor-pointer group glass will-change-transform gpu ${
        variant === 'portrait' ? 'aspect-[9/16]' : 'aspect-video'
      }`}
    >
      {/* Background Image/Thumbnail */}
      <img
        src={thumbnailUrl || `https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&q=80`}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 gpu"
        decoding="async"
        loading="lazy"
      />

      {/* Video Overlay (on hover) */}
      <video
        ref={videoRef}
        src={videoUrl || "https://assets.mixkit.co/videos/preview/mixkit-cinematic-forest-drone-shot-44445-preview.mp4"}
        muted
        loop
        playsInline
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Info Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={isHovered ? { y: 0, opacity: 1 } : { y: 10, opacity: 0 }}
          className="text-accent text-sm font-black uppercase tracking-widest mb-2"
        >
          {category}
        </motion.p>
        <motion.h3
          initial={{ y: 10, opacity: 0 }}
          animate={isHovered ? { y: 0, opacity: 1 } : { y: 10, opacity: 0 }}
          transition={{ delay: 0.1 }}
          className="text-2xl font-outfit"
        >
          {title}
        </motion.h3>
      </div>

      {/* Play Icon (center) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-16 h-16 rounded-full glass border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
          <Play size={24} fill="currentColor" />
        </div>
      </div>
    </motion.div>
  );
};

export default VideoCard;

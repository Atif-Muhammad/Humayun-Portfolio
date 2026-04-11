import React from 'react';
import { motion } from 'framer-motion';
import Container from '../ui/Container';
import VideoCard from '../common/VideoCard';

const recentVideos = [
  { id: 1, title: "Porsche Drift", category: "Commercial", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-urban-traffic-in-a-busy-city-at-night-44012-preview.mp4", thumbnailUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80" },
  { id: 2, title: "Street Style", category: "Reels", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-young-man-skateboarding-in-the-city-44286-preview.mp4", thumbnailUrl: "https://images.unsplash.com/photo-1520156584141-247ff18991b2?w=500&q=80" },
  { id: 3, title: "Modern Estate", category: "Cinematic", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-dense-forest-during-daytime-44289-preview.mp4", thumbnailUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80" },
  { id: 4, title: "Shadow Play", category: "Short-Form", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-clouds-moving-fast-over-the-mountains-44284-preview.mp4", thumbnailUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&q=80" },
  { id: 5, title: "Golden Hour", category: "Commercial", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-night-city-street-with-neon-lights-44285-preview.mp4", thumbnailUrl: "https://images.unsplash.com/photo-1519750783826-51d01777ed8f?w=500&q=80" },
  { id: 6, title: "Product Focus", category: "Ad", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-abstract-digital-background-with-colorful-pixels-44283-preview.mp4", thumbnailUrl: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=500&q=80" },
];

const VideosSection = () => {
  return (
    <section id="works" className="py-20 bg-black overflow-hidden">
      {/* Header Container */}
      <Container className="mb-8 max-w-[1600px] px-8 md:px-12 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-accent font-bold tracking-[0.3em] uppercase text-[9px] mb-1 font-outfit">OUR WORK</p>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase leading-[0.85]">Recent Videos</h2>
          </motion.div>
          
          <motion.p 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.5 }}
             className="text-white/30 text-[9px] uppercase tracking-widest font-medium hidden md:block pb-1"
          >
            Swipe to see more &rsaquo;
          </motion.p>
        </div>
      </Container>

      {/* Horizontal Slider Area */}
      <div className="relative">
        <div 
          className="flex overflow-x-auto gap-4 px-8 md:px-12 lg:px-16 pb-12 scrollbar-hide snap-x snap-mandatory scroll-smooth"
          style={{ 
            scrollbarWidth: 'none', 
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {recentVideos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1] 
              }}
              className="min-w-[65vw] md:min-w-[260px] lg:min-w-[300px] snap-center first:snap-start last:snap-end will-change-transform gpu"
            >
              <VideoCard {...video} variant="portrait" />
            </motion.div>
          ))}
          
          {/* Spacer for tail end */}
          <div className="min-w-[6vw] lg:min-w-[12vw] shrink-0" />
        </div>
      </div>
    </section>
  );
};

export default VideosSection;

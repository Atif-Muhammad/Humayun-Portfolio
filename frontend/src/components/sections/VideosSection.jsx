import React from 'react';
import { motion } from 'framer-motion';
import Container from '../ui/Container';
import VideoCard from '../common/VideoCard';

const works = {
  cinematic: [
    { id: 1, title: "Urban Pulse", category: "Commercial", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-urban-traffic-in-a-busy-city-at-night-44012-preview.mp4", thumbnailUrl: "https://images.unsplash.com/photo-1493246507139-91e8bef99c02?w=800&q=80" },
    { id: 2, title: "Nature's Echo", category: "Cinematic", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-dense-forest-during-daytime-44289-preview.mp4", thumbnailUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80" },
    { id: 3, title: "Cyber Horizon", category: "Motion Graphics", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-futuristic-digital-background-with-dots-and-lines-44287-preview.mp4", thumbnailUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80" },
  ],
  shortForm: [
    { id: 4, title: "Street Style", category: "Reels", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-young-man-skateboarding-in-the-city-44286-preview.mp4", thumbnailUrl: "https://images.unsplash.com/photo-1520156584141-247ff18991b2?w=500&q=80" },
    { id: 5, title: "Neon Vibes", category: "TikTok", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-night-city-street-with-neon-lights-44285-preview.mp4", thumbnailUrl: "https://images.unsplash.com/photo-1519750783826-51d01777ed8f?w=500&q=80" },
    { id: 6, title: "Fast Forward", category: "Shorts", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-clouds-moving-fast-over-the-mountains-44284-preview.mp4", thumbnailUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&q=80" },
    { id: 7, title: "Glitch Art", category: "Reels", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-abstract-digital-background-with-colorful-pixels-44283-preview.mp4", thumbnailUrl: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=500&q=80" },
  ]
};

const SectionHeading = ({ children, subtitle }) => (
  <motion.div
    initial={{ opacity: 0, x: -30, letterSpacing: "-0.05em" }}
    whileInView={{ opacity: 1, x: 0, letterSpacing: "0em" }}
    viewport={{ once: true }}
    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    className="mb-16 will-change-transform gpu"
  >
    <p className="text-accent font-bold tracking-widest uppercase text-xs mb-4">{subtitle}</p>
    <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">{children}</h2>
  </motion.div>
);

const VideosSection = () => {
  return (
    <div id="works" className="section-padding bg-black min-h-screen">
      <Container>
        {/* Cinematic Section */}
        <section className="mb-32">
          <SectionHeading subtitle="Cinematic Portfolio">SELECTED WORKS</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {works.cinematic.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, filter: "blur(5px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                  duration: 1, 
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1] 
                }}
                className="will-change-transform gpu"
              >
                <VideoCard {...item} />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Short Form Section */}
        <section>
          <SectionHeading subtitle="Short-Form Content">VIRAL REELS & TIKTOKS</SectionHeading>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {works.shortForm.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 50, filter: "blur(5px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                  duration: 1, 
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1] 
                }}
                className="will-change-transform gpu"
              >
                <VideoCard {...item} variant="portrait" />
              </motion.div>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
};

export default VideosSection;

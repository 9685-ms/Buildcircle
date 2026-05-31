import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const experiences = [
  {
    title: "Startup Meetups",
    description: "Connect with fellow founders building the next big thing",
    image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwbmV0d29ya2luZyUyMGV2ZW50fGVufDF8fHx8MTc3OTg3OTU0Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "Creator Sessions",
    description: "Late-night conversations with designers, developers, and dreamers",
    image: "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGNvd29ya2luZyUyMHNwYWNlfGVufDF8fHx8MTc3OTg3OTU0M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    title: "Tech Talks",
    description: "Learn from builders who've been there and done that",
    image: "https://images.unsplash.com/photo-1582192730841-2a682d7375f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwY29uZmVyZW5jZSUyMGF0dGVuZGVlc3xlbnwxfHx8fDE3Nzk4Nzk1NDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-orange-500/20 to-yellow-500/20",
  },
  {
    title: "Coffee Conversations",
    description: "Casual meetups where real friendships and partnerships form",
    image: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBtZWV0aW5nJTIwY29sbGFib3JhdGlvbnxlbnwxfHx8fDE3Nzk4Nzk1NDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-red-500/20 to-orange-500/20",
  },
];

export function CommunitySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);

  return (
    <section ref={containerRef} className="relative py-32 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="font-clash text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-white to-zinc-400 bg-clip-text text-transparent">
              The Experience
            </span>
          </h2>
          <p className="font-satoshi text-xl text-zinc-400 max-w-2xl mx-auto">
            More than events—it's about creating moments that matter.
          </p>
        </motion.div>
      </div>

      <motion.div style={{ x }} className="flex gap-6 px-6">
        {experiences.map((experience, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative flex-shrink-0 w-[400px]"
          >
            <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-2xl from-blue-500/30 to-purple-500/30" />
            
            <div className="relative h-[500px] rounded-3xl overflow-hidden border border-white/10 bg-black/40 backdrop-blur-sm">
              <div className="absolute inset-0">
                <ImageWithFallback
                  src={experience.image}
                  alt={experience.title}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              </div>
              
              <div className={`absolute inset-0 bg-gradient-to-br ${experience.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="font-clash text-3xl font-bold text-white mb-3">
                  {experience.title}
                </h3>
                <p className="font-satoshi text-zinc-300 leading-relaxed">
                  {experience.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

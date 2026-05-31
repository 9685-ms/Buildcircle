import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowUpRight } from "lucide-react";

const circles = [
  {
    title: "The Founder Circle",
    tag: "Startups",
    image: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Connect with early-stage founders building the future of SaaS and AI.",
    members: "120+ Builders",
  },
  {
    title: "Design Vanguard",
    tag: "Creative",
    image: "https://images.unsplash.com/photo-1574856049959-d3134a3e592f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "A space for product designers and brand strategists to push boundaries.",
    members: "85+ Creatives",
  },
  {
    title: "Content Architects",
    tag: "Media",
    image: "https://images.unsplash.com/photo-1544928147-79a2dbc1f389?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Join top creators and media entrepreneurs scaling their digital presence.",
    members: "200+ Creators",
  },
];

export function CircleDiscovery() {
  return (
    <section id="community" className="relative py-32 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h2 className="font-clash text-5xl md:text-6xl font-bold mb-6 text-white">
              Discover Your <br />
              <span className="text-zinc-500 italic">Vibe.</span>
            </h2>
            <p className="font-satoshi text-xl text-zinc-400">
              Find the specific community that matches your current stage and goals.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <button className="group flex items-center gap-2 text-white font-satoshi text-lg hover:text-zinc-300 transition-colors">
              View All Circles
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {circles.map((circle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl mb-6">
                <ImageWithFallback
                  src={circle.image}
                  alt={circle.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-medium uppercase tracking-widest">
                    {circle.tag}
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white/60 text-sm font-satoshi mb-1">
                    {circle.members}
                  </p>
                  <h3 className="text-2xl font-clash font-bold text-white group-hover:text-blue-400 transition-colors">
                    {circle.title}
                  </h3>
                </div>
              </div>
              
              <p className="font-satoshi text-zinc-400 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0">
                {circle.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[150px] -z-10" />
    </section>
  );
}

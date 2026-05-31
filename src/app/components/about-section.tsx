import { motion } from "motion/react";
import { Users, Zap, Heart, Rocket } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Built for Builders",
    description: "A space designed for creators, founders, and ambitious minds to connect authentically.",
    gradient: "from-blue-500/20 to-purple-500/20",
  },
  {
    icon: Zap,
    title: "Real Connections",
    description: "Skip the small talk. Meet people who are actually building something meaningful.",
    gradient: "from-purple-500/20 to-pink-500/20",
  },
  {
    icon: Heart,
    title: "Community First",
    description: "More than networking—it's about finding your tribe and growing together.",
    gradient: "from-orange-500/20 to-red-500/20",
  },
  {
    icon: Rocket,
    title: "Make It Happen",
    description: "From late-night ideas to launched startups. This is where things get built.",
    gradient: "from-cyan-500/20 to-blue-500/20",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-clash text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
              More Than a Network
            </span>
          </h2>
          <p className="font-satoshi text-xl text-zinc-400 max-w-2xl mx-auto">
            Build Circle is where ambitious people gather to create, collaborate,
            and build the future together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-3xl" />
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-xl from-blue-500/20 to-purple-500/20" />
                
                <div className="relative p-8 rounded-3xl border border-white/10 backdrop-blur-sm bg-black/40 overflow-hidden">
                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center mb-6 group-hover:border-white/20 transition-colors">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    
                    <h3 className="font-clash text-2xl font-bold text-white mb-3">
                      {feature.title}
                    </h3>
                    
                    <p className="font-satoshi text-zinc-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

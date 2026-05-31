import { motion } from "motion/react";
import { Users, Sparkles, Calendar, Target } from "lucide-react";

const benefits = [
  {
    icon: Users,
    title: "Meet Ambitious People",
    description: "Connect with founders, creators, and builders who are as driven as you are.",
  },
  {
    icon: Sparkles,
    title: "Build Real Connections",
    description: "Form genuine relationships that go beyond LinkedIn requests.",
  },
  {
    icon: Calendar,
    title: "Attend Curated Experiences",
    description: "Join exclusive events designed for meaningful interactions.",
  },
  {
    icon: Target,
    title: "Collaborate with Creators",
    description: "Find co-founders, partners, and collaborators for your next big idea.",
  },
];

export function WhyJoinSection() {
  return (
    <section id="why-join" className="relative py-32 bg-black">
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
              Why Join?
            </span>
          </h2>
          <p className="font-satoshi text-xl text-zinc-400 max-w-2xl mx-auto">
            Because building alone is hard. Building together is powerful.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                {/* Glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/50 to-purple-500/50 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
                
                <div className="relative p-8 rounded-3xl border border-white/10 backdrop-blur-sm bg-black/60 h-full flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h3 className="font-clash text-xl font-bold text-white mb-4">
                    {benefit.title}
                  </h3>
                  
                  <p className="font-satoshi text-zinc-400 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";
import { MapPin, Users, Calendar, ArrowRight, Plus } from "lucide-react";
import { useState } from "react";

const samplePlans = [
  {
    id: 1,
    user: "Alex Chen",
    avatar: "AC",
    location: "Coffee Lab, Downtown",
    activity: "Working on startup pitch deck",
    time: "Tomorrow, 2:00 PM",
    interested: 4,
    gradient: "from-blue-500/10 to-cyan-500/10",
  },
  {
    id: 2,
    user: "Maya Patel",
    avatar: "MP",
    location: "TechHub Co-working",
    activity: "Design sprint session",
    time: "Friday, 10:00 AM",
    interested: 7,
    gradient: "from-purple-500/10 to-pink-500/10",
  },
  {
    id: 3,
    user: "Jordan Lee",
    avatar: "JL",
    location: "Startup Brewery",
    activity: "Founder meetup & networking",
    time: "Saturday, 6:00 PM",
    interested: 12,
    gradient: "from-orange-500/10 to-red-500/10",
  },
  {
    id: 4,
    user: "Sam Rivera",
    avatar: "SR",
    location: "Innovation District",
    activity: "Late-night coding session",
    time: "Tonight, 9:00 PM",
    interested: 5,
    gradient: "from-cyan-500/10 to-blue-500/10",
  },
];

export function SharePlansSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section className="relative py-32 bg-black">
      {/* Background gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-clash text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
              Connect & Build Together
            </span>
          </h2>
          <p className="font-satoshi text-xl text-zinc-400 max-w-3xl mx-auto mb-8">
            Share where you're going, what you're building, and invite the community to join.
            Building is better together.
          </p>

          {/* Create Plan Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full font-satoshi text-lg font-semibold overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-100 group-hover:opacity-90 transition-opacity" />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <Plus className="w-5 h-5 relative z-10" />
            <span className="relative z-10">Share Your Plans</span>
          </motion.button>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {samplePlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredCard(plan.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group relative"
            >
              {/* Glow effect */}
              <div
                className={`absolute -inset-1 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-3xl opacity-0 transition-opacity duration-500 blur-xl ${
                  hoveredCard === plan.id ? "opacity-100" : ""
                }`}
              />

              <div className="relative p-8 rounded-3xl border border-white/10 backdrop-blur-sm bg-black/60 hover:bg-black/80 transition-all duration-300">
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-50 rounded-3xl`} />

                <div className="relative z-10">
                  {/* User info */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center font-clash font-bold text-white">
                      {plan.avatar}
                    </div>
                    <div>
                      <h3 className="font-clash font-bold text-white">
                        {plan.user}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-zinc-400">
                        <Calendar className="w-3.5 h-3.5" />
                        <span className="font-satoshi">{plan.time}</span>
                      </div>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-3 mb-4">
                    <MapPin className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-satoshi text-white font-semibold">
                        {plan.location}
                      </p>
                      <p className="font-satoshi text-zinc-400 mt-1">
                        {plan.activity}
                      </p>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/10">
                    <div className="flex items-center gap-2 text-zinc-400">
                      <Users className="w-4 h-4" />
                      <span className="font-satoshi text-sm">
                        {plan.interested} interested
                      </span>
                    </div>

                    <motion.button
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-2 text-white font-satoshi font-semibold text-sm group/btn"
                    >
                      Join Us
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="font-satoshi text-zinc-400 text-lg">
            Connect with your friends, discover new plans, and build meaningful connections in real life.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

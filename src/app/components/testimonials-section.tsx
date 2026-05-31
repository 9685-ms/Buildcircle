import { motion } from "motion/react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Build Circle helped me find my co-founder. We met at a Friday meetup, started talking about our ideas, and now we're building together.",
    author: "Sarah Chen",
    role: "Founder @ TechFlow",
  },
  {
    quote: "The energy here is different. Everyone's actually building something real. It's not just networking—it's genuine connection.",
    author: "Marcus Rodriguez",
    role: "Designer & Creator",
  },
  {
    quote: "I was stuck building alone for months. Build Circle gave me a community that gets it. The late-night conversations here are pure gold.",
    author: "Alex Kumar",
    role: "Solo Founder",
  },
  {
    quote: "This is where I found my tribe. People who understand the grind, celebrate the wins, and support through the challenges.",
    author: "Jordan Lee",
    role: "Full-stack Developer",
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative py-32 bg-black overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-clash text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
              Voices from the Circle
            </span>
          </h2>
          <p className="font-satoshi text-xl text-zinc-400 max-w-2xl mx-auto">
            Real stories from real builders.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative"
            >
              {/* Subtle glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              
              <div className="relative p-8 rounded-3xl border border-white/10 backdrop-blur-sm bg-black/40">
                <Quote className="w-10 h-10 text-white/20 mb-6" />
                
                <p className="font-satoshi text-lg text-zinc-300 leading-relaxed mb-6">
                  "{testimonial.quote}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500" />
                  <div>
                    <p className="font-clash font-bold text-white">
                      {testimonial.author}
                    </p>
                    <p className="font-satoshi text-sm text-zinc-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

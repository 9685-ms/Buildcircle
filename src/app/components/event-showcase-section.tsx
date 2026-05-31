import { motion } from "motion/react";
import { Calendar, MapPin, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const events = [
  {
    title: "Founder Friday",
    date: "Every Friday, 6PM",
    location: "Downtown Hub",
    attendees: "30+ builders",
    description: "Weekly gathering for startup founders to share wins, challenges, and connect.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGVudHJlcHJlbmV1cnMlMjB3b3JraW5nfGVufDF8fHx8MTc3OTg3OTU0NHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "Creator Nights",
    date: "Monthly, Last Saturday",
    location: "Creative Studio",
    attendees: "50+ creators",
    description: "A night dedicated to designers, developers, and content creators.",
    image: "https://images.unsplash.com/photo-1517456793572-1d8efd6dc135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBnYXRoZXJpbmclMjBuaWdodHxlbnwxfHx8fDE3Nzk4Nzk1NDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "Build Sessions",
    date: "Bi-weekly, Sundays",
    location: "Co-working Space",
    attendees: "15+ developers",
    description: "Focused work sessions where builders collaborate on side projects.",
    image: "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGNvd29ya2luZyUyMHNwYWNlfGVufDF8fHx8MTc3OTg3OTU0M3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export function EventShowcaseSection() {
  return (
    <section className="relative py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-clash text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-white to-zinc-400 bg-clip-text text-transparent">
              Upcoming Events
            </span>
          </h2>
          <p className="font-satoshi text-xl text-zinc-400 max-w-2xl mx-auto">
            Regular touchpoints to keep the community energy flowing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              {/* Glow effect on hover */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-orange-500/0 group-hover:from-blue-500/50 group-hover:via-purple-500/50 group-hover:to-orange-500/50 rounded-3xl opacity-0 group-hover:opacity-100 blur-2xl transition-all duration-500" />
              
              <div className="relative rounded-3xl border border-white/10 backdrop-blur-sm bg-black/40 overflow-hidden">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-clash text-2xl font-bold text-white mb-4">
                    {event.title}
                  </h3>
                  
                  <p className="font-satoshi text-zinc-400 mb-6 leading-relaxed">
                    {event.description}
                  </p>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm text-zinc-400">
                      <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <span className="font-satoshi">{event.date}</span>
                    </div>
                    
                    <div className="flex items-center gap-3 text-sm text-zinc-400">
                      <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <span className="font-satoshi">{event.location}</span>
                    </div>
                    
                    <div className="flex items-center gap-3 text-sm text-zinc-400">
                      <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                        <Users className="w-4 h-4" />
                      </div>
                      <span className="font-satoshi">{event.attendees}</span>
                    </div>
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

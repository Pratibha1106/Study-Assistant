"use client";

import { motion } from "framer-motion";
import { Flame, Layers, Star, Target, Clock, Trophy } from "lucide-react";
import { useEffect, useState } from "react";

const stats = [
  { label: "Study Streak", value: 12, suffix: " Days", icon: Flame, color: "text-amber-500", bg: "bg-amber-500/10" },
  { label: "Cards Generated", value: 1450, suffix: "", icon: Layers, color: "text-blue-500", bg: "bg-blue-500/10" },
  { label: "Quiz Accuracy", value: 92, suffix: "%", icon: Target, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { label: "Today's Goal", value: 45, suffix: " XP", icon: Star, color: "text-purple-500", bg: "bg-purple-500/10" },
];

function CountUp({ end, duration = 2, suffix = "" }: { end: number, duration?: number, suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // Easing function (easeOutQuart)
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeProgress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(updateCount);
      }
    };

    animationFrame = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
}

export function HeroSection() {
  return (
    <section className="mb-8" aria-labelledby="hero-heading">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 id="hero-heading" className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl mb-4">
          Ready for today's <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            study session?
          </span>
        </h1>
        <p className="max-w-2xl text-lg text-gray-400 mb-8">
          Welcome back, Felix. You're on a 12-day streak! Let's keep the momentum going. Turn your notes into interactive flashcards or a quiz in seconds.
        </p>
      </motion.div>

      <motion.div 
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        role="group"
        aria-label="Study Statistics"
      >
        {stats.map((stat, i) => (
          <motion.article
            key={stat.label}
            className="glass rounded-2xl p-5 flex flex-col justify-between hover:glass-hover transition-all group"
            whileHover={{ y: -4 }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + (i * 0.1) }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`} aria-hidden="true">
                <stat.icon className="h-5 w-5" />
              </div>
              <h2 className="text-sm font-medium text-gray-400">{stat.label}</h2>
            </div>
            <p className="text-3xl font-bold text-white font-mono" aria-label={`${stat.value}${stat.suffix} ${stat.label}`}>
              <CountUp end={stat.value} suffix={stat.suffix} />
            </p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import Typewriter from "typewriter-effect";

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Background Particules Simplifiées (Performance) */}
      <div className="absolute inset-0 z-0 opacity-20 dark:opacity-40">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-violet-500 rounded-full blur-xl"
            style={{
              width: Math.random() * 100,
              height: Math.random() * 100,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{ y: [0, -30, 0], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 5 + Math.random() * 5, repeat: Infinity }}
          />
        ))}
      </div>

      <motion.div style={{ y: y1 }} className="relative z-10 text-center">
        <h1 className="text-5xl md:text-8xl font-black mb-6">
          Hello, je suis <span className="text-gradient">Développeur</span>
        </h1>
        <div className="text-2xl md:text-4xl font-medium text-slate-600 dark:text-slate-300">
          <Typewriter
            options={{
              strings: ['Basé à Ouagadougou', 'Expert Next.js 14', 'UI/UX Designer', 'Freelance'],
              autoStart: true,
              loop: true,
            }}
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-10 px-8 py-4 bg-violet-600 text-white rounded-full font-bold shadow-lg shadow-violet-500/30"
        >
          Voir mes projets
        </motion.button>
      </motion.div>
    </section>
  );
}
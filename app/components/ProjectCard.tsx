"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";

export default function ProjectCard({ title, description, link }: { title: string, description: string, link: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17deg", "-17deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17deg", "17deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative h-96 w-full rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 p-1 shadow-2xl"
    >
      <Link href={link}>
        <div 
          style={{ transform: "translateZ(75px)", transformStyle: "preserve-3d" }}
          className="absolute inset-4 grid place-content-center rounded-xl bg-white dark:bg-slate-900 shadow-lg overflow-hidden cursor-pointer"
        >
          <div className="relative z-10 text-center p-4">
             <h3 className="text-2xl font-black text-slate-900 dark:text-slate-50">{title}</h3>
             <p className="text-slate-600 dark:text-slate-400 mt-2">{description}</p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
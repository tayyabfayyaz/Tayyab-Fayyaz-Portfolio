"use client";

import { motion } from "framer-motion";
// import { SparklesCore } from "@/components/ui/sparkles-core";
import { Card, CardContent } from "@/components/ui/card";
import clsx from "clsx";

const timeline = [
  {
    year: "2018",
    title: "First HTML Website",
    description: "Started with a basic HTML/CSS portfolio. It had more passion than pixels.",
  },
  {
    year: "2020",
    title: "Web Design Course",
    description: "Enrolled at Web Planner Institute. Discovered Tailwind and fell in love with UI/UX.",
  },
  {
    year: "2022",
    title: "Next.js + TypeScript Era",
    description: "Built full-stack apps with modern frameworks. Learned state management and performance optimization.",
  },
  {
    year: "2024",
    title: "AI + Code",
    description: "Started building agentic AI demos, NLP tools, and intelligent UI features using Python and LangChain.",
  },
  {
    year: "2025",
    title: "Tayyab Today",
    description: "Combining design, logic, and AI to build the future of web experiences.",
  },
];

export default function AboutPage() {
  return (
    <main className="relative overflow-hidden min-h-screen text-foreground px-6 md:px-20 py-20">

      {/* 🔷 Gradient Background */}
      <div
        className={clsx(
          "absolute inset-0 -z-10 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]",
          "before:content-[''] before:absolute before:inset-0 before:bg-[url('/noise.svg')] before:opacity-10"
        )}
      />

      {/* 📌 Page Title */}
      <div className="relative z-10 mb-12 text-center">
        <motion.h1
          className="text-4xl md:text-6xl font-bold text-white"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Journey Through Code & Creativity
        </motion.h1>
        <motion.p
          className="mt-4 text-lg text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          A timeline from beginner HTML to AI tinkerer.
        </motion.p>
      </div>

      {/* 🧾 Timeline */}
      <div className="relative z-10 space-y-10 border-l border-muted pl-6">
        {timeline.map((item, idx) => (
          <motion.div
            key={idx}
            className="group relative"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
          >
            <span className="absolute -left-[9px] top-2.5 h-4 w-4 rounded-full bg-purple-400 ring-2 ring-background" />
            <Card className="bg-[#ffffff0c] border border-[#ffffff1a] backdrop-blur-md hover:scale-[1.01] transition-transform duration-300">
              <CardContent className="py-5">
                <h3 className="text-xl font-semibold text-white">{item.year} — {item.title}</h3>
                <p className="text-gray-300 mt-2">{item.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </main>
  );
}

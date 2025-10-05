"use client";

import Image from "next/image";
import * as React from "react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="relative h-[700px] w-full overflow-hidden bg-background rounded-lg border p-8 md:p-20 flex items-center justify-center">
      
      {/* Background Animation */}
      <AnimatedGridPattern
        numSquares={30}
        maxOpacity={0.1}
        duration={3}
        repeatDelay={1}
        className={cn(
          "[mask-image:radial-gradient(800px_circle_at_center,white,transparent)]",
          "absolute inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
        )}
      />

      {/* Content */}
      <div className="relative z-10 grid md:grid-cols-2 items-center gap-10 w-full max-w-7xl">
        
        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 text-center md:text-left"
        >
          <p className="text-base text-muted-foreground">👋 Welcome to My Portfolio</p>

          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-foreground">
            <TypingAnimation>I’m Tayyab Fayyaz</TypingAnimation>
          </h1>

          <TypingAnimation className="text-md sm:text-lg text-muted-foreground max-w-xl mx-auto md:mx-0">
            I’m a passionate software engineer crafting full-stack, AI-infused web experiences. Let’s turn ideas into innovation.
          </TypingAnimation>

          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 pt-4">
            <button className="px-6 py-2 rounded-xl border border-gray-700 bg-gray-900 text-white hover:text-gray-700 hover:bg-transparent transition cursor-pointer">
              Download CV
            </button>
            <button className="px-6 py-2 rounded-xl border border-gray-700 text-gray-700 hover:bg-gray-900 hover:text-white transition cursor-pointer">
              Hire Me
            </button>
          </div>
        </motion.div>

        {/* Right Section: Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center"
        >
          <Image
            src="/tayyab.png"
            alt="Tayyab Fayyaz"
            width={400}
            height={400}
            className="rounded-full shadow-2xl transition-transform duration-300 hover:scale-105"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

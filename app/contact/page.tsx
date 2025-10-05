"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
// import { SparklesCore } from "@/components/magicui/sparkles";

export default function ContactPage() {
  const [message, setMessage] = useState("");
  const [moodColor, setMoodColor] = useState("from-[#1f1c2c] to-[#928dab]");

  const detectMood = (text: string) => {
    if (text.includes("thank") || text.includes("love")) {
      return "from-green-600 to-emerald-400";
    } else if (text.includes("help") || text.includes("urgent")) {
      return "from-yellow-600 to-yellow-400";
    } else if (text.includes("angry") || text.includes("bad")) {
      return "from-red-600 to-pink-500";
    } else {
      return "from-[#1f1c2c] to-[#928dab]";
    }
  };

  const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setMessage(value);
    setMoodColor(detectMood(value));
  };

  return (
    <main
      className={`relative z-0 min-h-screen py-24 px-6 md:px-20 bg-gradient-to-br ${moodColor} transition-all duration-700`}
    >
      {/* Sparkles Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* <SparklesCore
          background="transparent"
          minSize={0.4}
          maxSize={1.2}
          particleDensity={60}
          className="w-full h-full"
          particleColor="#ffffff"
        /> */}
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-white space-y-14">
        <motion.h1
          className="text-4xl md:text-6xl font-bold text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Let is Connect
        </motion.h1>
        <motion.p
          className="text-center text-gray-200"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Have a project in mind, a collaboration idea, or just want to chat? Fill the form
          below and I’ll get back to you!
        </motion.p>

        <motion.form
          className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div>
            <label className="text-sm font-medium">Your Name</label>
            <Input placeholder="John Doe" className="mt-2" />
          </div>
          <div>
            <label className="text-sm font-medium">Your Email</label>
            <Input type="email" placeholder="you@example.com" className="mt-2" />
          </div>
          <div>
            <label className="text-sm font-medium">Your Message</label>
            <Textarea
              placeholder="Type your message..."
              rows={5}
              value={message}
              onChange={handleMessageChange}
              className="mt-2"
            />
          </div>
          <Button className="w-full text-lg font-semibold">Send Message 🚀</Button>
        </motion.form>
      </div>
    </main>
  );
}

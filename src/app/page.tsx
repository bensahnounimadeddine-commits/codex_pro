'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sparkles, Github, Figma, Search } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [stars] = useState<Array<{ id: number; top: number; left: number; delay: number; duration: number }>>(() => {
    // generate stars lazily during initial render to avoid calling setState inside an effect
  // Stars are generated lazily in the useState initializer to avoid synchronous setState in an effect
    const generatedStars = [...Array(80)].map((_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      delay: Math.random() * 6,
      duration: 3 + Math.random() * 3,
    }));
    return generatedStars;
  });

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-[#0a0a1a] via-[#0f1a3d] to-[#1a2a6c] text-white">
      {/* Overlay متدرج */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a8a]/30 via-transparent to-[#06b6d4]/30" />
      
      {/* خط الأفق المنحني */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#1e40af]/50 via-transparent to-transparent">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[150%] h-32 bg-gradient-to-r from-[#06b6d4]/60 via-[#3b82f6]/40 to-[#1d4ed8]/60 blur-3xl rounded-full"></div>
      </div>

      {/* النجوم (تُرسم فقط في الكلايانت) */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse opacity-70"
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.duration}s`,
            }}
          />
        ))}
      </div>

      {/* شريط التنقل */}
      <nav className="absolute top-4 left-6 right-6 z-20 flex items-center justify-between text-sm">
        <div className="flex items-center gap-8">
          <h1 className="text-xl font-bold text-[#06b6d4]">Codex Pro</h1>
          <div className="hidden md:flex gap-6 text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Community</a>
            <a href="#" className="hover:text-white transition-colors">Enterprise</a>
            <a href="#" className="hover:text-white transition-colors">Resources <span className="text-xs">▼</span></a>
            <a href="#" className="hover:text-white transition-colors">Careers</a>
            <a href="#" className="hover:text-white transition-colors">Pricing</a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
            <div className="w-5 h-5 bg-gray-600 rounded-full"></div>
          </button>
          <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
            <div className="w-5 h-5 bg-gray-600 rounded-full"></div>
          </button>
          <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
            <div className="w-5 h-5 bg-gray-600 rounded-full"></div>
          </button>
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-white/10 px-4">Sign in</Button>
          <Button className="bg-[#06b6d4] hover:bg-[#0891b2] text-white px-4 py-2 rounded-full text-sm font-medium">
            Get started
          </Button>
        </div>
      </nav>

      {/* Introducing Codex V2 */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="absolute top-20 left-1/2 -translate-x-1/2 z-10 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full text-sm font-medium text-[#06b6d4] flex items-center gap-2"
      >
        <Sparkles className="w-4 h-4" />
        Introducing Codex V2
      </motion.div>

      {/* المحتوى الرئيسي */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 pt-32">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-[#3b82f6] via-[#60a5fa] to-[#06b6d4] bg-clip-text text-transparent drop-shadow-lg">
            What will you build today?
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-300">
            Create stunning apps & websites by chatting with AI.
          </p>
        </motion.div>

        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full max-w-3xl mb-8"
        >
          <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-6 border border-white/20 shadow-2xl">
            <div className="flex items-center gap-4 mb-5">
              <button className="w-10 h-10 bg-[#06b6d4] rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
                <Sparkles className="w-5 h-5 text-white" />
              </button>
              <input
                type="text"
                placeholder="Let's build a data visualization tool..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="flex-1 bg-transparent text-white placeholder:text-gray-300 text-lg outline-none"
              />
            </div>
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                className="text-[#60a5fa] hover:text-[#3b82f6] flex items-center gap-2 px-4 py-2"
              >
                <Search className="w-4 h-4" />
                Plan
              </Button>
              <Button className="bg-[#06b6d4] hover:bg-[#0891b2] text-white px-8 py-2.5 text-sm font-medium rounded-full shadow-lg transition-all flex items-center gap-1">
                Build now
                <span>→</span>
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <p className="text-gray-500 text-sm mb-4">or import from</p>
          <div className="flex justify-center gap-4">
            <Button variant="outline" className="bg-white/5 backdrop-blur border-white/20 text-gray-300 hover:bg-white/10 hover:text-white px-6 py-2.5 rounded-full text-sm">
              <Figma className="w-4 h-4 mr-2" />
              Figma
            </Button>
            <Button variant="outline" className="bg-white/5 backdrop-blur border-white/20 text-gray-300 hover:bg-white/10 hover:text-white px-6 py-2.5 rounded-full text-sm">
              <Github className="w-4 h-4 mr-2" />
              GitHub
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center"
        >
          <p className="text-gray-500 text-xs font-medium tracking-wide">
            THE #1 PROFESSIONAL VIBE CODING TOOL TRUSTED BY
          </p>
        </motion.div>
      </div>
    </div>
  );
}
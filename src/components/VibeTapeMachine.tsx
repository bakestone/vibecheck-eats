'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { VibeType } from '@/types'
import { useAppStore } from '@/store'
import { getVibeEmoji, getVibeLabel, triggerHaptic } from '@/lib/utils'

const vibes = [
  { type: VibeType.CHILL, color: '#6EE7B7', gradient: 'from-emerald-400 to-cyan-500' },
  { type: VibeType.HYPE, color: '#F472B6', gradient: 'from-pink-400 via-rose-500 to-orange-400' },
  { type: VibeType.EMO, color: '#A78BFA', gradient: 'from-violet-400 via-purple-500 to-indigo-500' },
  { type: VibeType.HUNGRY, color: '#FB923C', gradient: 'from-orange-400 via-amber-500 to-red-500' },
]

export default function VibeTapeMachine() {
  const { currentVibe, setCurrentVibe } = useAppStore()
  const currentIndex = vibes.findIndex(v => v.type === currentVibe)

  const handleVibeChange = (vibe: VibeType) => {
    triggerHaptic('medium')
    setCurrentVibe(vibe)
  }

  return (
    <div className="w-full px-4">
      {/* Tape Machine Container */}
      <div className="relative glass-card p-6 overflow-hidden">
        {/* Background Glow */}
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: `radial-gradient(circle at 50% 50%, ${vibes[currentIndex].color}40 0%, transparent 70%)`,
          }}
          transition={{ duration: 0.5 }}
        />

        {/* Tape Machine Body */}
        <div className="relative">
          {/* Top Label */}
          <div className="text-center mb-4">
            <span className="text-xs font-mono text-white/40 tracking-widest">VIBE SELECTOR</span>
          </div>

          {/* Tape Reels */}
          <div className="flex items-center justify-center gap-8 mb-6">
            {/* Left Reel */}
            <motion.div
              className="tape-reel"
              animate={{ rotate: currentIndex * 90 }}
              transition={{ type: 'spring', stiffness: 100 }}
            />

            {/* Display Window */}
            <div className="relative w-32 h-16 rounded-lg bg-black/50 border border-white/10 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentVibe}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 flex flex-col items-center justify-center"
                >
                  <span className="text-2xl">{getVibeEmoji(currentVibe)}</span>
                  <span className="text-xs font-medium text-white/80 mt-1">
                    {getVibeLabel(currentVibe)}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Reel */}
            <motion.div
              className="tape-reel"
              animate={{ rotate: -currentIndex * 90 }}
              transition={{ type: 'spring', stiffness: 100 }}
            />
          </div>

          {/* Vibe Buttons */}
          <div className="flex justify-center gap-3">
            {vibes.map((vibe, index) => (
              <motion.button
                key={vibe.type}
                onClick={() => handleVibeChange(vibe.type)}
                className={`relative w-14 h-14 rounded-2xl transition-all duration-300 ${
                  currentVibe === vibe.type
                    ? `bg-gradient-to-br ${vibe.gradient} shadow-lg`
                    : 'bg-white/5 hover:bg-white/10'
                }`}
                whileTap={{ scale: 0.9 }}
                animate={{
                  boxShadow: currentVibe === vibe.type
                    ? `0 0 30px ${vibe.color}50`
                    : '0 0 0 transparent',
                }}
              >
                <span className="text-xl">{getVibeEmoji(vibe.type)}</span>
                
                {/* Active Indicator */}
                {currentVibe === vibe.type && (
                  <motion.div
                    layoutId="vibeIndicator"
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          {/* Decorative Lines */}
          <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
      </div>
    </div>
  )
}

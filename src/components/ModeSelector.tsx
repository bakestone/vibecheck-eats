'use client'

import { motion } from 'framer-motion'
import { User, Users } from 'lucide-react'

interface ModeSelectorProps {
  onSoloMode: () => void
  onGroupMode: () => void
}

export default function ModeSelector({ onSoloMode, onGroupMode }: ModeSelectorProps) {
  return (
    <div className="w-full px-4">
      <div className="grid grid-cols-2 gap-4">
        {/* Solo Mode */}
        <motion.button
          onClick={onSoloMode}
          className="relative glass-card p-6 flex flex-col items-center text-center overflow-hidden group"
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.02 }}
        >
          {/* Background Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mb-4 shadow-lg">
              <User className="w-8 h-8 text-white" />
            </div>
            
            <h3 className="text-lg font-semibold text-white mb-1 font-display">独自开溜</h3>
            <p className="text-xs text-white/50">一个人的美食探索</p>
          </div>
        </motion.button>

        {/* Group Mode */}
        <motion.button
          onClick={onGroupMode}
          className="relative glass-card p-6 flex flex-col items-center text-center overflow-hidden group"
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.02 }}
        >
          {/* Background Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center mb-4 shadow-lg">
              <Users className="w-8 h-8 text-white" />
            </div>
            
            <h3 className="text-lg font-semibold text-white mb-1 font-display">摇人组队</h3>
            <p className="text-xs text-white/50">和朋友一起决定</p>
          </div>
        </motion.button>
      </div>
    </div>
  )
}

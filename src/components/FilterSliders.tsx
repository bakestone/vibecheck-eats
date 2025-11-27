'use client'

import { motion } from 'framer-motion'
import { useAppStore } from '@/store'
import { MapPin, Wallet } from 'lucide-react'

export default function FilterSliders() {
  const { budgetCap, setBudgetCap, radiusM, setRadiusM } = useAppStore()

  const formatBudget = (value: number) => {
    if (value >= 500) return '¥500+'
    return `¥${value}`
  }

  const formatRadius = (value: number) => {
    if (value >= 5000) return '5km+'
    if (value < 1000) return `${value}m`
    return `${(value / 1000).toFixed(1)}km`
  }

  return (
    <div className="w-full px-4 space-y-6">
      {/* Budget Slider */}
      <div className="glass-card-sm p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
              <Wallet className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-medium text-white/80">预算</span>
          </div>
          <motion.span
            key={budgetCap}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-sm font-mono text-white/60"
          >
            {formatBudget(budgetCap)}
          </motion.span>
        </div>
        
        <div className="relative">
          <input
            type="range"
            min={0}
            max={500}
            step={10}
            value={budgetCap}
            onChange={(e) => setBudgetCap(Number(e.target.value))}
            className="w-full"
          />
          {/* Budget Markers */}
          <div className="flex justify-between mt-2 px-1">
            {['¥0', '¥100', '¥200', '¥300', '¥500+'].map((label, i) => (
              <span key={i} className="text-[10px] text-white/30">{label}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Distance Slider */}
      <div className="glass-card-sm p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-medium text-white/80">距离</span>
          </div>
          <motion.span
            key={radiusM}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-sm font-mono text-white/60"
          >
            {formatRadius(radiusM)}
          </motion.span>
        </div>
        
        <div className="relative">
          <input
            type="range"
            min={500}
            max={5000}
            step={100}
            value={radiusM}
            onChange={(e) => setRadiusM(Number(e.target.value))}
            className="w-full"
          />
          {/* Distance Markers */}
          <div className="flex justify-between mt-2 px-1">
            {['500m', '1km', '2km', '3km', '5km+'].map((label, i) => (
              <span key={i} className="text-[10px] text-white/30">{label}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RestaurantCard } from '@/types'
import { triggerHaptic } from '@/lib/utils'
import { Sparkles } from 'lucide-react'

interface FateCoinProps {
  candidates: RestaurantCard[]
  onResult: (restaurant: RestaurantCard) => void
  onClose: () => void
}

export default function FateCoin({ candidates, onResult, onClose }: FateCoinProps) {
  const [isSpinning, setIsSpinning] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [result, setResult] = useState<RestaurantCard | null>(null)
  const [holdProgress, setHoldProgress] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const holdTimerRef = useRef<NodeJS.Timeout | null>(null)
  const progressRef = useRef<NodeJS.Timeout | null>(null)

  const startHold = useCallback(() => {
    // Start progress animation
    let progress = 0
    progressRef.current = setInterval(() => {
      progress += 2
      setHoldProgress(Math.min(progress, 100))
    }, 20)

    // Start spinning after 1 second hold
    holdTimerRef.current = setTimeout(() => {
      setIsSpinning(true)
      triggerHaptic('heavy')
      
      // Rapid cycling through candidates
      let speed = 50
      const cycle = () => {
        setCurrentIndex(prev => (prev + 1) % candidates.length)
        triggerHaptic('light')
        
        speed += 10 // Gradually slow down
        if (speed < 500) {
          intervalRef.current = setTimeout(cycle, speed)
        } else {
          // Final result
          const finalIndex = Math.floor(Math.random() * candidates.length)
          setCurrentIndex(finalIndex)
          setResult(candidates[finalIndex])
          setIsSpinning(false)
          triggerHaptic('heavy')
        }
      }
      cycle()
    }, 1000)
  }, [candidates])

  const endHold = useCallback(() => {
    // Clear all timers
    if (holdTimerRef.current) clearTimeout(holdTimerRef.current)
    if (progressRef.current) clearInterval(progressRef.current)
    if (intervalRef.current) clearTimeout(intervalRef.current)
    
    setHoldProgress(0)
    
    if (!isSpinning && !result) {
      // Cancelled before spin started
    }
  }, [isSpinning, result])

  const handleConfirm = () => {
    if (result) {
      onResult(result)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex flex-col items-center justify-center p-6"
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white/60 hover:text-white"
      >
        取消
      </button>

      {/* Title */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12"
      >
        <h2 className="text-2xl font-bold text-white mb-2 font-display">命运硬币</h2>
        <p className="text-white/60 text-sm">长按蓄力，让命运决定</p>
      </motion.div>

      {/* Coin Display */}
      <div className="relative mb-12">
        {/* Glow Effect */}
        <motion.div
          className="absolute inset-0 rounded-full"
          animate={{
            boxShadow: isSpinning
              ? ['0 0 60px rgba(167, 139, 250, 0.6)', '0 0 100px rgba(244, 114, 182, 0.6)']
              : '0 0 40px rgba(167, 139, 250, 0.3)',
          }}
          transition={{ duration: 0.3, repeat: isSpinning ? Infinity : 0, repeatType: 'reverse' }}
        />

        {/* Coin */}
        <motion.div
          className="relative w-64 h-64 rounded-full bg-gradient-to-br from-violet-500 via-purple-600 to-pink-500 flex items-center justify-center overflow-hidden"
          animate={{
            scale: isSpinning ? [1, 1.05, 1] : 1,
            rotate: isSpinning ? [0, 10, -10, 0] : 0,
          }}
          transition={{ duration: 0.1, repeat: isSpinning ? Infinity : 0 }}
          onMouseDown={!result ? startHold : undefined}
          onMouseUp={!result ? endHold : undefined}
          onMouseLeave={!result ? endHold : undefined}
          onTouchStart={!result ? startHold : undefined}
          onTouchEnd={!result ? endHold : undefined}
          style={{ cursor: result ? 'default' : 'pointer' }}
        >
          {/* Inner Circle */}
          <div className="absolute inset-4 rounded-full bg-surface-dark/80 backdrop-blur-sm flex items-center justify-center">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key="result"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center p-4"
                >
                  <Sparkles className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                  <p className="text-xl font-bold text-white font-display">{result.name}</p>
                  <p className="text-sm text-white/60 mt-1">命运之选</p>
                </motion.div>
              ) : (
                <motion.div
                  key={currentIndex}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.05 }}
                  className="text-center p-4"
                >
                  <p className="text-lg font-bold text-white font-display">
                    {candidates[currentIndex]?.name || '?'}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Progress Ring */}
          {!result && holdProgress > 0 && (
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle
                cx="128"
                cy="128"
                r="120"
                fill="none"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="8"
                strokeDasharray={`${holdProgress * 7.54} 754`}
              />
            </svg>
          )}
        </motion.div>
      </div>

      {/* Instructions or Result Actions */}
      {result ? (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="space-y-4 w-full max-w-xs"
        >
          {/* Psychology Text */}
          <p className="text-center text-white/60 text-sm italic mb-6">
            "如果你对这个结果感到失望，说明你潜意识里想要另一个"
          </p>

          <motion.button
            onClick={handleConfirm}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-500 to-pink-500 text-white font-semibold"
            whileTap={{ scale: 0.98 }}
          >
            就它了！
          </motion.button>

          <motion.button
            onClick={() => {
              setResult(null)
              setCurrentIndex(0)
            }}
            className="w-full py-3 rounded-xl bg-white/10 text-white/80"
            whileTap={{ scale: 0.98 }}
          >
            再来一次
          </motion.button>
        </motion.div>
      ) : (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-white/40 text-sm"
        >
          {isSpinning ? '命运正在转动...' : '长按硬币开始'}
        </motion.p>
      )}
    </motion.div>
  )
}

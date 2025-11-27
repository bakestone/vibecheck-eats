'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/store'
import Onboarding from '@/components/Onboarding'
import VibeTapeMachine from '@/components/VibeTapeMachine'
import FilterSliders from '@/components/FilterSliders'
import ModeSelector from '@/components/ModeSelector'
import CategoryPicker from '@/components/CategoryPicker'
import SwipeView from '@/components/SwipeView'
import GroupRoom from '@/components/GroupRoom'
import ProfilePage from '@/components/ProfilePage'
import { triggerHaptic } from '@/lib/utils'
import { User, Sparkles, Grid3X3 } from 'lucide-react'

type View = 'home' | 'swipe' | 'group' | 'profile'

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [currentView, setCurrentView] = useState<View>('home')
  const [showCategoryPicker, setShowCategoryPicker] = useState(false)
  
  const { 
    hasCompletedOnboarding, 
    selectedCategory, 
    setSelectedCategory,
    setCards,
    setCurrentCardIndex,
  } = useAppStore()

  useEffect(() => {
    setMounted(true)
  }, [])

  // Don't render until mounted (hydration fix)
  if (!mounted) {
    return (
      <div className="min-h-screen bg-surface-dark flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 rounded-full border-4 border-white/20 border-t-violet-500"
        />
      </div>
    )
  }

  // Show onboarding if not completed
  if (!hasCompletedOnboarding) {
    return <Onboarding />
  }

  // Handle view changes
  const handleStartExplore = () => {
    triggerHaptic('medium')
    // Reset cards for new session
    setCards([])
    setCurrentCardIndex(0)
    setCurrentView('swipe')
  }

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId || null)
  }

  // Render different views
  if (currentView === 'swipe') {
    return <SwipeView onBack={() => setCurrentView('home')} />
  }

  if (currentView === 'group') {
    return (
      <GroupRoom 
        onBack={() => setCurrentView('home')} 
        onStart={() => {
          setCards([])
          setCurrentCardIndex(0)
          setCurrentView('swipe')
        }}
      />
    )
  }

  if (currentView === 'profile') {
    return <ProfilePage onBack={() => setCurrentView('home')} />
  }

  // Home View
  return (
    <div className="min-h-screen bg-surface-dark">
      {/* Header */}
      <header className="flex items-center justify-between p-4 safe-area-top">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <span className="text-2xl">🍜</span>
          <span className="text-lg font-bold text-white font-display">VibeCheck</span>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => setCurrentView('profile')}
          className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"
          whileTap={{ scale: 0.9 }}
        >
          <User className="w-5 h-5 text-white" />
        </motion.button>
      </header>

      {/* Main Content */}
      <main className="px-4 pb-safe">
        {/* Hero Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-8 mt-4"
        >
          <h1 className="text-3xl font-bold text-white mb-2 font-display">
            今天吃什么？
          </h1>
          <p className="text-white/60">
            {selectedCategory 
              ? '已选择品类，开始探索吧'
              : '选择你的 Vibe，让我们来决定'}
          </p>
        </motion.div>

        {/* Vibe Tape Machine or Category Mode */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          {selectedCategory ? (
            <div className="glass-card p-6 text-center">
              <p className="text-white/60 text-sm mb-2">当前模式</p>
              <p className="text-2xl font-bold text-white mb-4">品类决策</p>
              <motion.button
                onClick={() => setSelectedCategory(null)}
                className="text-violet-400 text-sm"
                whileTap={{ scale: 0.95 }}
              >
                切换回 Vibe 模式
              </motion.button>
            </div>
          ) : (
            <VibeTapeMachine />
          )}
        </motion.div>

        {/* Category Switch Button */}
        {!selectedCategory && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            onClick={() => setShowCategoryPicker(true)}
            className="w-full mb-6 py-3 rounded-xl bg-white/5 text-white/60 text-sm flex items-center justify-center gap-2"
            whileTap={{ scale: 0.98 }}
          >
            <Grid3X3 className="w-4 h-4" />
            想吃点别的？切换品类模式
          </motion.button>
        )}

        {/* Filter Sliders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <FilterSliders />
        </motion.div>

        {/* Mode Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <ModeSelector
            onSoloMode={handleStartExplore}
            onGroupMode={() => setCurrentView('group')}
          />
        </motion.div>

        {/* Start Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="px-4"
        >
          <motion.button
            onClick={handleStartExplore}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 text-white font-semibold text-lg flex items-center justify-center gap-2 shadow-lg"
            whileTap={{ scale: 0.98 }}
            whileHover={{ scale: 1.02 }}
            style={{ boxShadow: '0 0 40px rgba(167, 139, 250, 0.3)' }}
          >
            <Sparkles className="w-5 h-5" />
            开始探索
          </motion.button>
        </motion.div>
      </main>

      {/* Category Picker Modal */}
      <CategoryPicker
        isOpen={showCategoryPicker}
        onClose={() => setShowCategoryPicker(false)}
        onSelect={handleCategorySelect}
      />
    </div>
  )
}

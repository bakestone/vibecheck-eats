'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/store'
import { categories } from '@/lib/mock-data'
import { X } from 'lucide-react'

interface CategoryPickerProps {
  isOpen: boolean
  onClose: () => void
  onSelect: (categoryId: string) => void
}

export default function CategoryPicker({ isOpen, onClose, onSelect }: CategoryPickerProps) {
  const { selectedCategory } = useAppStore()

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="absolute bottom-0 left-0 right-0 bg-surface-card rounded-t-3xl p-6 pb-safe"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Handle */}
            <div className="flex justify-center mb-4">
              <div className="w-12 h-1.5 rounded-full bg-white/20" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white font-display">想吃点什么？</h2>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Categories Grid */}
            <div className="grid grid-cols-4 gap-3">
              {categories.map((category, index) => (
                <motion.button
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => {
                    onSelect(category.id)
                    onClose()
                  }}
                  className={`flex flex-col items-center p-4 rounded-2xl transition-all ${
                    selectedCategory === category.id
                      ? 'bg-white/20 ring-2 ring-white/40'
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-3xl mb-2">{category.emoji}</span>
                  <span className="text-sm text-white/80">{category.name}</span>
                </motion.button>
              ))}
            </div>

            {/* Clear Selection */}
            {selectedCategory && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => {
                  onSelect('')
                  onClose()
                }}
                className="w-full mt-4 py-3 rounded-xl bg-white/5 text-white/60 text-sm"
              >
                清除选择，回到 Vibe 模式
              </motion.button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

'use client'

import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/store'
import { RestaurantCard, SwipeAction } from '@/types'
import { getRestaurantsByVibe } from '@/lib/mock-data'
import { triggerHaptic, getVibeEmoji, getVibeLabel } from '@/lib/utils'
import SwipeCard, { SwipeActions } from './SwipeCard'
import RestaurantDetail from './RestaurantDetail'
import FateCoin from './FateCoin'
import { ArrowLeft, Sparkles, Heart } from 'lucide-react'

interface SwipeViewProps {
  onBack: () => void
}

export default function SwipeView({ onBack }: SwipeViewProps) {
  const { 
    currentVibe, 
    cards, 
    setCards, 
    currentCardIndex, 
    setCurrentCardIndex,
    likedCards,
    addLikedCard 
  } = useAppStore()
  
  const [selectedCard, setSelectedCard] = useState<RestaurantCard | null>(null)
  const [showFateCoin, setShowFateCoin] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Load cards on mount
  useEffect(() => {
    if (cards.length === 0) {
      setIsLoading(true)
      // Simulate API call
      const timer = setTimeout(() => {
        const restaurants = getRestaurantsByVibe(currentVibe)
        setCards(restaurants)
        setIsLoading(false)
      }, 800)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleSwipe = useCallback((action: SwipeAction) => {
    const currentCard = cards[currentCardIndex]
    if (!currentCard) return

    if (action === SwipeAction.LIKE) {
      addLikedCard(currentCard)
    }

    // Move to next card
    setCurrentCardIndex(currentCardIndex + 1)
  }, [cards, currentCardIndex, addLikedCard, setCurrentCardIndex])

  const handleCardTap = useCallback(() => {
    const currentCard = cards[currentCardIndex]
    if (currentCard) {
      setSelectedCard(currentCard)
    }
  }, [cards, currentCardIndex])

  const handleFateCoinResult = (restaurant: RestaurantCard) => {
    setShowFateCoin(false)
    setSelectedCard(restaurant)
  }

  const visibleCards = cards.slice(currentCardIndex, currentCardIndex + 3)
  const isFinished = currentCardIndex >= cards.length && cards.length > 0

  return (
    <div className="min-h-screen bg-surface-dark flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 safe-area-top">
        <motion.button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"
          whileTap={{ scale: 0.9 }}
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </motion.button>

        <div className="flex items-center gap-2 glass-card-sm px-4 py-2">
          <span className="text-lg">{getVibeEmoji(currentVibe)}</span>
          <span className="text-sm text-white/80">{getVibeLabel(currentVibe)}</span>
        </div>

        {/* Liked Count */}
        <motion.button
          onClick={() => likedCards.length >= 2 && setShowFateCoin(true)}
          className="relative w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"
          whileTap={{ scale: 0.9 }}
        >
          <Heart className="w-5 h-5 text-pink-400" />
          {likedCards.length > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-pink-500 text-white text-xs flex items-center justify-center">
              {likedCards.length}
            </span>
          )}
        </motion.button>
      </div>

      {/* Card Stack */}
      <div className="flex-1 relative px-4 py-2">
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-12 h-12 rounded-full border-4 border-white/20 border-t-violet-500"
            />
          </div>
        ) : isFinished ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
          >
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center mb-6">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2 font-display">探索完毕！</h2>
            <p className="text-white/60 mb-6">
              {likedCards.length > 0 
                ? `你喜欢了 ${likedCards.length} 家餐厅`
                : '没有找到心仪的？换个 Vibe 试试'}
            </p>
            
            {likedCards.length >= 2 && (
              <motion.button
                onClick={() => setShowFateCoin(true)}
                className="btn-primary flex items-center gap-2"
                whileTap={{ scale: 0.95 }}
              >
                <Sparkles className="w-5 h-5" />
                命运硬币决定
              </motion.button>
            )}
          </motion.div>
        ) : (
          <div className="card-stack h-[calc(100vh-280px)] max-h-[600px]">
            <AnimatePresence>
              {visibleCards.map((card, index) => (
                <SwipeCard
                  key={card.id}
                  card={card}
                  onSwipe={handleSwipe}
                  onTap={handleCardTap}
                  isTop={index === 0}
                  index={index}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      {!isLoading && !isFinished && (
        <SwipeActions
          onDislike={() => handleSwipe(SwipeAction.DISLIKE)}
          onLike={() => handleSwipe(SwipeAction.LIKE)}
        />
      )}

      {/* Progress Indicator */}
      {!isLoading && cards.length > 0 && (
        <div className="px-6 pb-6 safe-area-bottom">
          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-violet-500 to-pink-500"
              initial={{ width: 0 }}
              animate={{ width: `${(currentCardIndex / cards.length) * 100}%` }}
            />
          </div>
          <p className="text-center text-white/40 text-xs mt-2">
            {currentCardIndex} / {cards.length}
          </p>
        </div>
      )}

      {/* Restaurant Detail Modal */}
      <AnimatePresence>
        {selectedCard && (
          <RestaurantDetail
            restaurant={selectedCard}
            onClose={() => setSelectedCard(null)}
          />
        )}
      </AnimatePresence>

      {/* Fate Coin Modal */}
      <AnimatePresence>
        {showFateCoin && likedCards.length >= 2 && (
          <FateCoin
            candidates={likedCards}
            onResult={handleFateCoinResult}
            onClose={() => setShowFateCoin(false)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

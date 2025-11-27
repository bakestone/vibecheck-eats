'use client'

import { useState } from 'react'
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion'
import { RestaurantCard, SwipeAction } from '@/types'
import { formatDistance, formatPrice, triggerHaptic } from '@/lib/utils'
import { Star, MapPin, Clock, Tag, Heart, X } from 'lucide-react'

interface SwipeCardProps {
  card: RestaurantCard
  onSwipe: (action: SwipeAction) => void
  onTap: () => void
  isTop: boolean
  index: number
}

export default function SwipeCard({ card, onSwipe, onTap, isTop, index }: SwipeCardProps) {
  const [exitX, setExitX] = useState(0)
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-200, 200], [-25, 25])
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0.5, 1, 1, 1, 0.5])
  
  // Like/Dislike indicators
  const likeOpacity = useTransform(x, [0, 100], [0, 1])
  const dislikeOpacity = useTransform(x, [-100, 0], [1, 0])

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const threshold = 100
    if (info.offset.x > threshold) {
      setExitX(300)
      triggerHaptic('medium')
      onSwipe(SwipeAction.LIKE)
    } else if (info.offset.x < -threshold) {
      setExitX(-300)
      triggerHaptic('light')
      onSwipe(SwipeAction.DISLIKE)
    }
  }

  const cardVariants = {
    initial: { 
      scale: 1 - index * 0.05, 
      y: index * 10,
      opacity: index > 2 ? 0 : 1 
    },
    animate: { 
      scale: 1 - index * 0.05, 
      y: index * 10,
      opacity: index > 2 ? 0 : 1,
      transition: { duration: 0.3 }
    },
    exit: { 
      x: exitX, 
      opacity: 0, 
      transition: { duration: 0.3 } 
    }
  }

  return (
    <motion.div
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
      style={{ x, rotate, opacity, zIndex: 10 - index }}
      drag={isTop ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
      variants={cardVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      onClick={isTop ? onTap : undefined}
    >
      <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${card.image_url})` }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

        {/* Like Indicator */}
        <motion.div
          className="absolute top-8 right-8 px-6 py-3 rounded-2xl border-4 border-green-400 rotate-12"
          style={{ opacity: likeOpacity }}
        >
          <span className="text-green-400 text-2xl font-bold tracking-wider">LIKE</span>
        </motion.div>

        {/* Dislike Indicator */}
        <motion.div
          className="absolute top-8 left-8 px-6 py-3 rounded-2xl border-4 border-red-400 -rotate-12"
          style={{ opacity: dislikeOpacity }}
        >
          <span className="text-red-400 text-2xl font-bold tracking-wider">NOPE</span>
        </motion.div>

        {/* Match Score Badge */}
        <div className="absolute top-4 left-4">
          <div className="glass-card-sm px-3 py-1.5 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm font-semibold text-white">{card.match_score}% 匹配</span>
          </div>
        </div>

        {/* Deal Badge */}
        {card.has_deal && (
          <div className="absolute top-4 right-4">
            <div className="px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 flex items-center gap-1">
              <Tag className="w-3 h-3 text-white" />
              <span className="text-xs font-semibold text-white">有优惠</span>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          {/* Restaurant Name */}
          <h2 className="text-2xl font-bold text-white mb-2 font-display">
            {card.name}
          </h2>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-3">
            {card.tags.slice(0, 3).map((tag, i) => (
              <span 
                key={i}
                className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-sm text-xs text-white/80"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Stats Row */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="text-sm font-medium text-white">{card.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-white/60" />
              <span className="text-sm text-white/60">{formatDistance(card.distance_m)}</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-sm font-medium text-white/80">{formatPrice(card.price)}</span>
            </div>
            {card.open_status && (
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-white/60" />
                <span className={`text-xs ${
                  card.open_status === 'open' ? 'text-green-400' :
                  card.open_status === 'closing_soon' ? 'text-amber-400' : 'text-red-400'
                }`}>
                  {card.open_status === 'open' ? '营业中' :
                   card.open_status === 'closing_soon' ? '即将打烊' : '已打烊'}
                </span>
              </div>
            )}
          </div>

          {/* Match Reason */}
          <div className="glass-card-sm p-3 rounded-xl">
            <p className="text-sm text-white/80 italic">"{card.match_reason}"</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Action Buttons Component
export function SwipeActions({ 
  onDislike, 
  onLike 
}: { 
  onDislike: () => void
  onLike: () => void 
}) {
  return (
    <div className="flex items-center justify-center gap-8 py-6">
      <motion.button
        onClick={onDislike}
        className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.05, backgroundColor: 'rgba(239, 68, 68, 0.2)' }}
      >
        <X className="w-8 h-8 text-red-400" />
      </motion.button>

      <motion.button
        onClick={onLike}
        className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center shadow-lg"
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.05 }}
        style={{ boxShadow: '0 0 30px rgba(244, 114, 182, 0.4)' }}
      >
        <Heart className="w-10 h-10 text-white fill-white" />
      </motion.button>
    </div>
  )
}

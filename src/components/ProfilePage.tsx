'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/store'
import { RestaurantCard } from '@/types'
import { dietaryOptions, cuisineOptions } from '@/lib/mock-data'
import { formatDistance, formatPrice, triggerHaptic } from '@/lib/utils'
import RestaurantDetail from './RestaurantDetail'
import { ArrowLeft, Heart, Settings, Star, MapPin, Trash2, Check } from 'lucide-react'

interface ProfilePageProps {
  onBack: () => void
}

type Tab = 'favorites' | 'settings'

export default function ProfilePage({ onBack }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<Tab>('favorites')
  const [selectedCard, setSelectedCard] = useState<RestaurantCard | null>(null)
  const [editingDietary, setEditingDietary] = useState(false)
  
  const { 
    userProfile, 
    likedCards, 
    removeLikedCard,
    updateDietaryRestrictions,
    updateSpiceLevel,
    updateSweetLevel,
  } = useAppStore()

  const handleRemoveFavorite = (id: string) => {
    triggerHaptic('light')
    removeLikedCard(id)
  }

  const toggleDietary = (id: string) => {
    if (!userProfile) return
    triggerHaptic('light')
    const current = userProfile.dietary_restrictions
    const updated = current.includes(id)
      ? current.filter(d => d !== id)
      : [...current, id]
    updateDietaryRestrictions(updated)
  }

  return (
    <div className="min-h-screen bg-surface-dark">
      {/* Header */}
      <div className="flex items-center gap-4 p-4 safe-area-top">
        <motion.button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"
          whileTap={{ scale: 0.9 }}
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </motion.button>
        <h1 className="text-xl font-bold text-white font-display">个人中心</h1>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 px-4 mb-6">
        <motion.button
          onClick={() => setActiveTab('favorites')}
          className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
            activeTab === 'favorites'
              ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white'
              : 'bg-white/5 text-white/60'
          }`}
          whileTap={{ scale: 0.98 }}
        >
          <Heart className="w-4 h-4" />
          收藏
        </motion.button>
        <motion.button
          onClick={() => setActiveTab('settings')}
          className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
            activeTab === 'settings'
              ? 'bg-gradient-to-r from-violet-500 to-purple-500 text-white'
              : 'bg-white/5 text-white/60'
          }`}
          whileTap={{ scale: 0.98 }}
        >
          <Settings className="w-4 h-4" />
          偏好设置
        </motion.button>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'favorites' ? (
          <motion.div
            key="favorites"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="px-4 pb-safe"
          >
            {likedCards.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-white/20" />
                </div>
                <p className="text-white/40">还没有收藏的餐厅</p>
                <p className="text-white/20 text-sm mt-1">右滑喜欢的餐厅会出现在这里</p>
              </div>
            ) : (
              <div className="space-y-3">
                {likedCards.map((card, index) => (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="glass-card p-4 flex gap-4"
                    onClick={() => setSelectedCard(card)}
                  >
                    {/* Image */}
                    <div 
                      className="w-20 h-20 rounded-xl bg-cover bg-center flex-shrink-0"
                      style={{ backgroundImage: `url(${card.image_url})` }}
                    />
                    
                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-semibold truncate">{card.name}</h3>
                      <div className="flex items-center gap-3 mt-1 text-sm">
                        <span className="flex items-center gap-1 text-amber-400">
                          <Star className="w-3 h-3 fill-amber-400" />
                          {card.rating}
                        </span>
                        <span className="text-white/50">{formatPrice(card.price)}</span>
                        <span className="text-white/50 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {formatDistance(card.distance_m)}
                        </span>
                      </div>
                      <div className="flex gap-1 mt-2">
                        {card.tags.slice(0, 2).map((tag, i) => (
                          <span key={i} className="px-2 py-0.5 rounded-full bg-white/10 text-xs text-white/60">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Delete Button */}
                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleRemoveFavorite(card.id)
                      }}
                      className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center self-center"
                      whileTap={{ scale: 0.9 }}
                    >
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="settings"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="px-4 pb-safe space-y-6"
          >
            {/* Dietary Restrictions */}
            <div className="glass-card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold">忌口设置</h3>
                <motion.button
                  onClick={() => setEditingDietary(!editingDietary)}
                  className="text-sm text-violet-400"
                  whileTap={{ scale: 0.95 }}
                >
                  {editingDietary ? '完成' : '编辑'}
                </motion.button>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {dietaryOptions.map((option) => {
                  const isSelected = userProfile?.dietary_restrictions.includes(option.id)
                  return (
                    <motion.button
                      key={option.id}
                      onClick={() => editingDietary && toggleDietary(option.id)}
                      className={`px-3 py-1.5 rounded-full text-sm flex items-center gap-1.5 transition-all ${
                        isSelected
                          ? 'bg-red-500/20 border border-red-500/50 text-red-300'
                          : 'bg-white/5 text-white/60'
                      } ${editingDietary ? 'cursor-pointer' : 'cursor-default'}`}
                      whileTap={editingDietary ? { scale: 0.95 } : {}}
                    >
                      <span>{option.emoji}</span>
                      <span>{option.name}</span>
                      {isSelected && <Check className="w-3 h-3" />}
                    </motion.button>
                  )
                })}
              </div>
            </div>

            {/* Taste Preferences */}
            <div className="glass-card p-4 space-y-6">
              <h3 className="text-white font-semibold">口味偏好</h3>
              
              {/* Spice Level */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white/80 text-sm">辣度承受力</span>
                  <span className="text-lg">
                    {['😇', '😊', '😋', '🥵', '🔥', '💀'][userProfile?.spice_level || 0]}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={5}
                  value={userProfile?.spice_level || 0}
                  onChange={(e) => updateSpiceLevel(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              {/* Sweet Level */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white/80 text-sm">甜度偏好</span>
                  <span className="text-lg">
                    {['🍋', '🥤', '🍰', '🍭', '🍯', '🎂'][userProfile?.sweet_level || 0]}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={5}
                  value={userProfile?.sweet_level || 0}
                  onChange={(e) => updateSweetLevel(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            {/* Cuisine Preferences */}
            <div className="glass-card p-4">
              <h3 className="text-white font-semibold mb-4">菜系偏好</h3>
              
              {userProfile?.favorite_cuisines && userProfile.favorite_cuisines.length > 0 && (
                <div className="mb-4">
                  <p className="text-xs text-green-400 mb-2">❤️ 最爱</p>
                  <div className="flex flex-wrap gap-2">
                    {userProfile.favorite_cuisines.map((id) => {
                      const cuisine = cuisineOptions.find(c => c.id === id)
                      return cuisine ? (
                        <span key={id} className="px-3 py-1 rounded-full bg-green-500/20 text-green-300 text-sm">
                          {cuisine.emoji} {cuisine.name}
                        </span>
                      ) : null
                    })}
                  </div>
                </div>
              )}

              {userProfile?.disliked_cuisines && userProfile.disliked_cuisines.length > 0 && (
                <div>
                  <p className="text-xs text-red-400 mb-2">💔 不爱</p>
                  <div className="flex flex-wrap gap-2">
                    {userProfile.disliked_cuisines.map((id) => {
                      const cuisine = cuisineOptions.find(c => c.id === id)
                      return cuisine ? (
                        <span key={id} className="px-3 py-1 rounded-full bg-red-500/20 text-red-300 text-sm">
                          {cuisine.emoji} {cuisine.name}
                        </span>
                      ) : null
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Restaurant Detail Modal */}
      <AnimatePresence>
        {selectedCard && (
          <RestaurantDetail
            restaurant={selectedCard}
            onClose={() => setSelectedCard(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

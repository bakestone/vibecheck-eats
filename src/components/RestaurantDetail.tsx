'use client'

import { motion } from 'framer-motion'
import { RestaurantCard } from '@/types'
import { formatDistance, formatPrice, getMapUrl, getDeliveryUrl, getTaxiUrl } from '@/lib/utils'
import { Star, MapPin, Phone, Clock, Tag, X, Navigation, ShoppingBag, Car } from 'lucide-react'

interface RestaurantDetailProps {
  restaurant: RestaurantCard
  onClose: () => void
}

export default function RestaurantDetail({ restaurant, onClose }: RestaurantDetailProps) {
  const handleAction = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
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
        className="absolute bottom-0 left-0 right-0 max-h-[90vh] bg-surface-card rounded-t-3xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Handle Bar */}
        <div className="flex justify-center py-3">
          <div className="w-12 h-1.5 rounded-full bg-white/20" />
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center z-10"
        >
          <X className="w-5 h-5 text-white" />
        </button>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-60px)] pb-safe">
          {/* Hero Image */}
          <div className="relative h-56">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${restaurant.image_url})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-card via-transparent to-transparent" />
            
            {/* Match Score */}
            <div className="absolute bottom-4 left-4">
              <div className="glass-card-sm px-4 py-2 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                <span className="text-lg font-bold text-white">{restaurant.match_score}% 匹配</span>
              </div>
            </div>
          </div>

          {/* Info Section */}
          <div className="px-6 py-4">
            {/* Name & Tags */}
            <h1 className="text-2xl font-bold text-white mb-2 font-display">
              {restaurant.name}
            </h1>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {restaurant.tags.map((tag, i) => (
                <span 
                  key={i}
                  className="px-3 py-1 rounded-full bg-white/10 text-sm text-white/80"
                >
                  {tag}
                </span>
              ))}
              {restaurant.has_deal && (
                <span className="px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-sm text-white flex items-center gap-1">
                  <Tag className="w-3 h-3" />
                  有优惠
                </span>
              )}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="glass-card-sm p-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                  <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                </div>
                <div>
                  <p className="text-lg font-bold text-white">{restaurant.rating}</p>
                  <p className="text-xs text-white/50">评分</p>
                </div>
              </div>
              
              <div className="glass-card-sm p-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <p className="text-lg font-bold text-white">{formatDistance(restaurant.distance_m)}</p>
                  <p className="text-xs text-white/50">距离</p>
                </div>
              </div>
              
              <div className="glass-card-sm p-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <span className="text-green-400 font-bold">¥</span>
                </div>
                <div>
                  <p className="text-lg font-bold text-white">{restaurant.price}</p>
                  <p className="text-xs text-white/50">人均</p>
                </div>
              </div>
              
              <div className="glass-card-sm p-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className={`text-lg font-bold ${
                    restaurant.open_status === 'open' ? 'text-green-400' :
                    restaurant.open_status === 'closing_soon' ? 'text-amber-400' : 'text-red-400'
                  }`}>
                    {restaurant.open_status === 'open' ? '营业中' :
                     restaurant.open_status === 'closing_soon' ? '即将打烊' : '已打烊'}
                  </p>
                  <p className="text-xs text-white/50">状态</p>
                </div>
              </div>
            </div>

            {/* Match Reason */}
            <div className="glass-card p-4 mb-6">
              <p className="text-sm text-white/60 mb-1">为什么推荐给你</p>
              <p className="text-white italic">"{restaurant.match_reason}"</p>
            </div>

            {/* Reviews */}
            {restaurant.review_summary && restaurant.review_summary.length > 0 && (
              <div className="mb-6">
                <p className="text-sm text-white/60 mb-3">用户评价</p>
                <div className="flex flex-wrap gap-2">
                  {restaurant.review_summary.map((review, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-white/80"
                    >
                      {review}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Address & Phone */}
            <div className="space-y-3 mb-8">
              {restaurant.address && (
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-white/40 mt-0.5" />
                  <p className="text-sm text-white/70">{restaurant.address}</p>
                </div>
              )}
              {restaurant.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-white/40" />
                  <a href={`tel:${restaurant.phone}`} className="text-sm text-white/70 hover:text-white">
                    {restaurant.phone}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="px-6 pb-8 space-y-3">
            <motion.button
              onClick={() => handleAction(getMapUrl(restaurant.name, restaurant.location.lat, restaurant.location.lng))}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold flex items-center justify-center gap-2"
              whileTap={{ scale: 0.98 }}
            >
              <Navigation className="w-5 h-5" />
              就去这家
            </motion.button>

            <div className="grid grid-cols-2 gap-3">
              <motion.button
                onClick={() => handleAction(getDeliveryUrl(restaurant.name, restaurant.location.lat, restaurant.location.lng))}
                className="py-3 rounded-xl bg-white/10 text-white font-medium flex items-center justify-center gap-2"
                whileTap={{ scale: 0.98 }}
              >
                <ShoppingBag className="w-4 h-4" />
                点外卖
              </motion.button>

              <motion.button
                onClick={() => handleAction(getTaxiUrl(restaurant.location.lat, restaurant.location.lng, restaurant.name))}
                className="py-3 rounded-xl bg-white/10 text-white font-medium flex items-center justify-center gap-2"
                whileTap={{ scale: 0.98 }}
              >
                <Car className="w-4 h-4" />
                打车去
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

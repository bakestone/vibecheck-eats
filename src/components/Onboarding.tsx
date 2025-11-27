'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/store'
import { UserProfile } from '@/types'
import { dietaryOptions, cuisineOptions } from '@/lib/mock-data'
import { triggerHaptic } from '@/lib/utils'
import { ChevronRight, MapPin, Check, Sparkles } from 'lucide-react'

const steps = ['welcome', 'dietary', 'taste', 'cuisines', 'location', 'complete']

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0)
  const [dietary, setDietary] = useState<string[]>([])
  const [spiceLevel, setSpiceLevel] = useState(2)
  const [sweetLevel, setSweetLevel] = useState(2)
  const [favoriteCuisines, setFavoriteCuisines] = useState<string[]>([])
  const [dislikedCuisines, setDislikedCuisines] = useState<string[]>([])
  const [locationGranted, setLocationGranted] = useState(false)
  
  const { setOnboardingComplete, setUserProfile, setUserLocation, setLocationDenied } = useAppStore()

  const nextStep = () => {
    triggerHaptic('light')
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const toggleDietary = (id: string) => {
    triggerHaptic('light')
    setDietary(prev => 
      prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
    )
  }

  const toggleCuisine = (id: string, type: 'favorite' | 'disliked') => {
    triggerHaptic('light')
    if (type === 'favorite') {
      if (dislikedCuisines.includes(id)) {
        setDislikedCuisines(prev => prev.filter(c => c !== id))
      }
      setFavoriteCuisines(prev =>
        prev.includes(id) ? prev.filter(c => c !== id) : [...prev.slice(-2), id]
      )
    } else {
      if (favoriteCuisines.includes(id)) {
        setFavoriteCuisines(prev => prev.filter(c => c !== id))
      }
      setDislikedCuisines(prev =>
        prev.includes(id) ? prev.filter(c => c !== id) : [...prev.slice(-2), id]
      )
    }
  }

  const requestLocation = async () => {
    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
        })
      })
      setUserLocation({
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      })
      setLocationGranted(true)
      setLocationDenied(false)
      triggerHaptic('medium')
      nextStep()
    } catch {
      setLocationDenied(true)
      nextStep()
    }
  }

  const completeOnboarding = () => {
    const profile: UserProfile = {
      id: `user_${Date.now()}`,
      dietary_restrictions: dietary,
      spice_level: spiceLevel,
      sweet_level: sweetLevel,
      favorite_cuisines: favoriteCuisines,
      disliked_cuisines: dislikedCuisines,
      swipe_count: 0,
      blacklist: [],
    }
    setUserProfile(profile)
    setOnboardingComplete()
    triggerHaptic('heavy')
  }

  const renderStep = () => {
    switch (steps[currentStep]) {
      case 'welcome':
        return (
          <motion.div
            key="welcome"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="w-32 h-32 rounded-full bg-gradient-to-br from-violet-500 via-purple-600 to-pink-500 flex items-center justify-center mb-8"
            >
              <span className="text-6xl">🍜</span>
            </motion.div>
            
            <h1 className="text-3xl font-bold text-white mb-4 font-display">
              VibeCheck Eats
            </h1>
            <p className="text-white/60 mb-8 max-w-xs">
              用 Vibe 决定今天吃什么<br/>
              告别选择困难，让氛围带你找到完美的一餐
            </p>
            
            <motion.button
              onClick={nextStep}
              className="btn-primary flex items-center gap-2"
              whileTap={{ scale: 0.95 }}
            >
              开始设置
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        )

      case 'dietary':
        return (
          <motion.div
            key="dietary"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="px-6 py-8"
          >
            <h2 className="text-2xl font-bold text-white mb-2 font-display">忌口设置</h2>
            <p className="text-white/60 mb-8">选择你不能吃的食物，我们会帮你过滤</p>
            
            <div className="grid grid-cols-2 gap-3 mb-8">
              {dietaryOptions.map((option) => (
                <motion.button
                  key={option.id}
                  onClick={() => toggleDietary(option.id)}
                  className={`p-4 rounded-2xl flex items-center gap-3 transition-all ${
                    dietary.includes(option.id)
                      ? 'bg-red-500/20 border-2 border-red-500/50'
                      : 'bg-white/5 border-2 border-transparent'
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-2xl">{option.emoji}</span>
                  <span className="text-white">{option.name}</span>
                  {dietary.includes(option.id) && (
                    <Check className="w-5 h-5 text-red-400 ml-auto" />
                  )}
                </motion.button>
              ))}
            </div>

            <motion.button
              onClick={nextStep}
              className="w-full btn-primary"
              whileTap={{ scale: 0.95 }}
            >
              {dietary.length > 0 ? '继续' : '我什么都吃'}
            </motion.button>
          </motion.div>
        )

      case 'taste':
        return (
          <motion.div
            key="taste"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="px-6 py-8"
          >
            <h2 className="text-2xl font-bold text-white mb-2 font-display">口味偏好</h2>
            <p className="text-white/60 mb-8">告诉我们你的口味，推荐更精准</p>
            
            {/* Spice Level */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-white">辣度承受力</span>
                <span className="text-2xl">
                  {['😇', '😊', '😋', '🥵', '🔥', '💀'][spiceLevel]}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={5}
                value={spiceLevel}
                onChange={(e) => setSpiceLevel(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between mt-2">
                <span className="text-xs text-white/40">不吃辣</span>
                <span className="text-xs text-white/40">变态辣</span>
              </div>
            </div>

            {/* Sweet Level */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-white">甜度偏好</span>
                <span className="text-2xl">
                  {['🍋', '🥤', '🍰', '🍭', '🍯', '🎂'][sweetLevel]}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={5}
                value={sweetLevel}
                onChange={(e) => setSweetLevel(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between mt-2">
                <span className="text-xs text-white/40">不爱甜</span>
                <span className="text-xs text-white/40">甜食控</span>
              </div>
            </div>

            <motion.button
              onClick={nextStep}
              className="w-full btn-primary"
              whileTap={{ scale: 0.95 }}
            >
              继续
            </motion.button>
          </motion.div>
        )

      case 'cuisines':
        return (
          <motion.div
            key="cuisines"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="px-6 py-8"
          >
            <h2 className="text-2xl font-bold text-white mb-2 font-display">菜系偏好</h2>
            <p className="text-white/60 mb-6">选择最爱和最不爱的菜系（各1-3个）</p>
            
            <div className="space-y-6 mb-8">
              {/* Favorites */}
              <div>
                <p className="text-sm text-green-400 mb-3 flex items-center gap-2">
                  <span>❤️</span> 最爱 ({favoriteCuisines.length}/3)
                </p>
                <div className="flex flex-wrap gap-2">
                  {cuisineOptions.map((cuisine) => (
                    <motion.button
                      key={`fav-${cuisine.id}`}
                      onClick={() => toggleCuisine(cuisine.id, 'favorite')}
                      className={`px-4 py-2 rounded-full text-sm transition-all ${
                        favoriteCuisines.includes(cuisine.id)
                          ? 'bg-green-500/30 border border-green-500/50 text-green-300'
                          : dislikedCuisines.includes(cuisine.id)
                          ? 'bg-white/5 text-white/30'
                          : 'bg-white/10 text-white/80'
                      }`}
                      whileTap={{ scale: 0.95 }}
                      disabled={dislikedCuisines.includes(cuisine.id)}
                    >
                      {cuisine.emoji} {cuisine.name}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Dislikes */}
              <div>
                <p className="text-sm text-red-400 mb-3 flex items-center gap-2">
                  <span>💔</span> 最不爱 ({dislikedCuisines.length}/3)
                </p>
                <div className="flex flex-wrap gap-2">
                  {cuisineOptions.map((cuisine) => (
                    <motion.button
                      key={`dis-${cuisine.id}`}
                      onClick={() => toggleCuisine(cuisine.id, 'disliked')}
                      className={`px-4 py-2 rounded-full text-sm transition-all ${
                        dislikedCuisines.includes(cuisine.id)
                          ? 'bg-red-500/30 border border-red-500/50 text-red-300'
                          : favoriteCuisines.includes(cuisine.id)
                          ? 'bg-white/5 text-white/30'
                          : 'bg-white/10 text-white/80'
                      }`}
                      whileTap={{ scale: 0.95 }}
                      disabled={favoriteCuisines.includes(cuisine.id)}
                    >
                      {cuisine.emoji} {cuisine.name}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            <motion.button
              onClick={nextStep}
              className="w-full btn-primary"
              whileTap={{ scale: 0.95 }}
            >
              继续
            </motion.button>
          </motion.div>
        )

      case 'location':
        return (
          <motion.div
            key="location"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center mb-8"
            >
              <MapPin className="w-12 h-12 text-white" />
            </motion.div>
            
            <h2 className="text-2xl font-bold text-white mb-4 font-display">开启位置服务</h2>
            <p className="text-white/60 mb-8 max-w-xs">
              我们需要你的位置来推荐附近的美食，你的位置信息不会被存储
            </p>
            
            <motion.button
              onClick={requestLocation}
              className="btn-primary flex items-center gap-2 mb-4"
              whileTap={{ scale: 0.95 }}
            >
              <MapPin className="w-5 h-5" />
              允许访问位置
            </motion.button>

            <button
              onClick={nextStep}
              className="text-white/40 text-sm hover:text-white/60"
            >
              稍后再说
            </button>
          </motion.div>
        )

      case 'complete':
        return (
          <motion.div
            key="complete"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mb-8"
            >
              <Sparkles className="w-12 h-12 text-white" />
            </motion.div>
            
            <h2 className="text-2xl font-bold text-white mb-4 font-display">准备就绪！</h2>
            <p className="text-white/60 mb-8 max-w-xs">
              {locationGranted 
                ? '太棒了！现在开始探索附近的美食吧'
                : '你可以稍后在设置中开启位置服务'}
            </p>
            
            <motion.button
              onClick={completeOnboarding}
              className="btn-primary flex items-center gap-2"
              whileTap={{ scale: 0.95 }}
            >
              开始探索
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-surface-dark">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-white/10 z-50">
        <motion.div
          className="h-full bg-gradient-to-r from-violet-500 to-pink-500"
          initial={{ width: 0 }}
          animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {renderStep()}
      </AnimatePresence>
    </div>
  )
}

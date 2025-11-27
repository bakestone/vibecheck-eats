'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Save, RefreshCw, AlertCircle, Check } from 'lucide-react'

interface WeightConfig {
  W_base: number
  W_context: number
  W_mood: number
  W_perso: number
}

export default function WeightsPage() {
  const [weights, setWeights] = useState<WeightConfig>({
    W_base: 0.30,
    W_context: 0.25,
    W_mood: 0.25,
    W_perso: 0.20,
  })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const total = Object.values(weights).reduce((a, b) => a + b, 0)
  const isValid = Math.abs(total - 1.0) < 0.001

  const handleWeightChange = (key: keyof WeightConfig, value: number) => {
    setWeights(prev => ({ ...prev, [key]: value }))
    setSaved(false)
  }

  const handleSave = async () => {
    if (!isValid) return
    
    setSaving(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setSaving(false)
    setSaved(true)
  }

  const handleReset = () => {
    setWeights({
      W_base: 0.25,
      W_context: 0.25,
      W_mood: 0.25,
      W_perso: 0.25,
    })
    setSaved(false)
  }

  const weightLabels: Record<keyof WeightConfig, { label: string; desc: string; color: string }> = {
    W_base: { 
      label: '基础分 (S_base)', 
      desc: '评分、距离、价格等客观因素',
      color: 'from-blue-500 to-cyan-500'
    },
    W_context: { 
      label: '情境分 (S_context)', 
      desc: '天气、时段等环境因素',
      color: 'from-emerald-500 to-green-500'
    },
    W_mood: { 
      label: '氛围分 (S_mood)', 
      desc: 'Vibe 模式匹配度',
      color: 'from-violet-500 to-purple-500'
    },
    W_perso: { 
      label: '个性化分 (S_perso)', 
      desc: '用户历史偏好学习',
      color: 'from-pink-500 to-rose-500'
    },
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-white font-display">算法权重管理</h1>
        <p className="text-white/60 mt-1">调整推荐算法各项得分的权重配比</p>
      </div>

      {/* Formula Display */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-4">算法公式</h3>
        <div className="p-4 bg-black/30 rounded-xl font-mono text-sm text-white/80 overflow-x-auto">
          S<sub>total</sub> = (S<sub>base</sub> × <span className="text-blue-400">{weights.W_base.toFixed(2)}</span>) + 
          (S<sub>context</sub> × <span className="text-emerald-400">{weights.W_context.toFixed(2)}</span>) + 
          (S<sub>mood</sub> × <span className="text-violet-400">{weights.W_mood.toFixed(2)}</span>) + 
          (S<sub>perso</sub> × <span className="text-pink-400">{weights.W_perso.toFixed(2)}</span>)
        </div>
      </motion.div>

      {/* Weight Sliders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-6 space-y-6"
      >
        <h3 className="text-lg font-semibold text-white">权重配置</h3>

        {(Object.keys(weights) as Array<keyof WeightConfig>).map((key) => {
          const config = weightLabels[key]
          return (
            <div key={key}>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-white font-medium">{config.label}</p>
                  <p className="text-white/50 text-xs">{config.desc}</p>
                </div>
                <span className="text-white font-mono text-lg">
                  {(weights[key] * 100).toFixed(0)}%
                </span>
              </div>
              <div className="relative">
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full bg-gradient-to-r ${config.color} rounded-full`}
                    animate={{ width: `${weights[key] * 100}%` }}
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={weights[key] * 100}
                  onChange={(e) => handleWeightChange(key, Number(e.target.value) / 100)}
                  className="absolute inset-0 w-full opacity-0 cursor-pointer"
                />
              </div>
            </div>
          )
        })}

        {/* Total Validation */}
        <div className={`p-4 rounded-xl flex items-center gap-3 ${
          isValid ? 'bg-green-500/10 border border-green-500/30' : 'bg-red-500/10 border border-red-500/30'
        }`}>
          {isValid ? (
            <Check className="w-5 h-5 text-green-400" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-400" />
          )}
          <div>
            <p className={`font-medium ${isValid ? 'text-green-400' : 'text-red-400'}`}>
              权重总和: {(total * 100).toFixed(0)}%
            </p>
            <p className="text-white/50 text-xs">
              {isValid ? '权重配置有效' : '权重总和必须等于 100%'}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex gap-4"
      >
        <motion.button
          onClick={handleReset}
          className="flex-1 py-3 rounded-xl bg-white/10 text-white font-medium flex items-center justify-center gap-2"
          whileTap={{ scale: 0.98 }}
        >
          <RefreshCw className="w-4 h-4" />
          重置默认
        </motion.button>

        <motion.button
          onClick={handleSave}
          disabled={!isValid || saving}
          className={`flex-1 py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all ${
            isValid
              ? 'bg-gradient-to-r from-violet-500 to-purple-600 text-white'
              : 'bg-white/5 text-white/30 cursor-not-allowed'
          }`}
          whileTap={isValid ? { scale: 0.98 } : {}}
        >
          {saving ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            >
              <RefreshCw className="w-4 h-4" />
            </motion.div>
          ) : saved ? (
            <Check className="w-4 h-4" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          {saving ? '保存中...' : saved ? '已保存' : '保存配置'}
        </motion.button>
      </motion.div>

      {/* Info Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30"
      >
        <p className="text-amber-400 text-sm">
          💡 提示：修改权重后会立即生效，无需重启服务。建议在低峰期进行调整，并观察用户反馈。
        </p>
      </motion.div>
    </div>
  )
}

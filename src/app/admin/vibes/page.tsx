'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, X, Save, Thermometer, Clock, Cloud } from 'lucide-react'

interface VibeMapping {
  vibe: string
  tags: string[]
  emoji: string
  color: string
}

interface ContextRule {
  id: string
  condition: string
  tag: string
  score: number
}

const initialVibes: VibeMapping[] = [
  { vibe: 'chill', tags: ['咖啡', '下午茶', '氛围感', '治愈', '西餐'], emoji: '😌', color: '#6EE7B7' },
  { vibe: 'hype', tags: ['烧烤', '居酒屋', '火锅', '深夜食堂', '小酒馆'], emoji: '🔥', color: '#F472B6' },
  { vibe: 'emo', tags: ['深夜', '治愈', '小酒馆', '日料', '咖啡'], emoji: '🌙', color: '#A78BFA' },
  { vibe: 'hungry', tags: ['火锅', '川菜', '麻辣', '海鲜', '家常菜'], emoji: '🤤', color: '#FB923C' },
]

const initialRules: ContextRule[] = [
  { id: '1', condition: 'Temp < 10°C', tag: '火锅', score: 100 },
  { id: '2', condition: 'Temp > 30°C', tag: '冷饮', score: 80 },
  { id: '3', condition: 'Weather = Rainy', tag: '火锅', score: 90 },
  { id: '4', condition: 'Time = 22:00-04:00', tag: '深夜食堂', score: 100 },
  { id: '5', condition: 'Time = 14:00-17:00', tag: '下午茶', score: 85 },
]

export default function VibesPage() {
  const [vibes, setVibes] = useState(initialVibes)
  const [rules, setRules] = useState(initialRules)
  const [editingVibe, setEditingVibe] = useState<string | null>(null)
  const [newTag, setNewTag] = useState('')

  const addTag = (vibeType: string) => {
    if (!newTag.trim()) return
    setVibes(prev => prev.map(v => 
      v.vibe === vibeType 
        ? { ...v, tags: [...v.tags, newTag.trim()] }
        : v
    ))
    setNewTag('')
  }

  const removeTag = (vibeType: string, tag: string) => {
    setVibes(prev => prev.map(v =>
      v.vibe === vibeType
        ? { ...v, tags: v.tags.filter(t => t !== tag) }
        : v
    ))
  }

  const removeRule = (id: string) => {
    setRules(prev => prev.filter(r => r.id !== id))
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-white font-display">Vibe 与规则配置</h1>
        <p className="text-white/60 mt-1">管理 Vibe 类型与 Tag 的映射关系，以及环境规则</p>
      </div>

      {/* Vibe Mappings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Vibe 映射配置</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {vibes.map((vibe) => (
            <motion.div
              key={vibe.vibe}
              className="p-4 rounded-xl bg-white/5 border border-white/10"
              layout
            >
              <div className="flex items-center gap-3 mb-3">
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{ backgroundColor: `${vibe.color}30` }}
                >
                  {vibe.emoji}
                </div>
                <div>
                  <p className="text-white font-semibold capitalize">{vibe.vibe}</p>
                  <p className="text-white/50 text-xs">{vibe.tags.length} 个标签</p>
                </div>
                <button
                  onClick={() => setEditingVibe(editingVibe === vibe.vibe ? null : vibe.vibe)}
                  className="ml-auto text-violet-400 text-sm"
                >
                  {editingVibe === vibe.vibe ? '完成' : '编辑'}
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                <AnimatePresence>
                  {vibe.tags.map((tag) => (
                    <motion.span
                      key={tag}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="px-3 py-1 rounded-full text-sm flex items-center gap-1"
                      style={{ 
                        backgroundColor: `${vibe.color}20`,
                        color: vibe.color 
                      }}
                    >
                      {tag}
                      {editingVibe === vibe.vibe && (
                        <button
                          onClick={() => removeTag(vibe.vibe, tag)}
                          className="ml-1 hover:opacity-70"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>

              {editingVibe === vibe.vibe && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-3 flex gap-2"
                >
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    placeholder="添加新标签"
                    className="flex-1 px-3 py-2 rounded-lg bg-white/10 text-white text-sm border border-white/10 focus:border-violet-500 outline-none"
                    onKeyDown={(e) => e.key === 'Enter' && addTag(vibe.vibe)}
                  />
                  <button
                    onClick={() => addTag(vibe.vibe)}
                    className="px-3 py-2 rounded-lg bg-violet-500 text-white"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Context Rules */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">环境规则配置</h3>
          <button className="px-4 py-2 rounded-lg bg-violet-500/20 text-violet-400 text-sm flex items-center gap-2">
            <Plus className="w-4 h-4" />
            添加规则
          </button>
        </div>

        <div className="space-y-3">
          {rules.map((rule) => (
            <motion.div
              key={rule.id}
              className="p-4 rounded-xl bg-white/5 flex items-center gap-4"
              layout
            >
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                {rule.condition.includes('Temp') ? (
                  <Thermometer className="w-5 h-5 text-orange-400" />
                ) : rule.condition.includes('Weather') ? (
                  <Cloud className="w-5 h-5 text-blue-400" />
                ) : (
                  <Clock className="w-5 h-5 text-violet-400" />
                )}
              </div>
              
              <div className="flex-1">
                <p className="text-white font-medium">{rule.condition}</p>
                <p className="text-white/50 text-sm">
                  关联标签: <span className="text-violet-400">{rule.tag}</span>
                </p>
              </div>

              <div className="text-right">
                <p className="text-white font-mono">+{rule.score}</p>
                <p className="text-white/50 text-xs">得分</p>
              </div>

              <button
                onClick={() => removeRule(rule.id)}
                className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400 hover:bg-red-500/20"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Save Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full py-4 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold flex items-center justify-center gap-2"
        whileTap={{ scale: 0.98 }}
      >
        <Save className="w-5 h-5" />
        保存所有配置
      </motion.button>
    </div>
  )
}

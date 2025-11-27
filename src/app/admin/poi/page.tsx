'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, MapPin, Star, Tag, Ban, Check, Edit2, X } from 'lucide-react'

interface POI {
  id: string
  name: string
  address: string
  rating: number
  tags: string[]
  customTags: string[]
  isBlacklisted: boolean
}

const mockPOIs: POI[] = [
  {
    id: 'poi_001',
    name: '老北京涮羊肉',
    address: '朝阳区三里屯路19号',
    rating: 4.7,
    tags: ['火锅', '北京菜', '老字号'],
    customTags: ['氛围感', '适合聚餐'],
    isBlacklisted: false,
  },
  {
    id: 'poi_002',
    name: 'COMMUNE 公社咖啡',
    address: '朝阳区工体北路8号',
    rating: 4.5,
    tags: ['咖啡', '西餐', '下午茶'],
    customTags: ['网红店'],
    isBlacklisted: false,
  },
  {
    id: 'poi_003',
    name: '某某黑店',
    address: '朝阳区某某路',
    rating: 2.1,
    tags: ['快餐'],
    customTags: [],
    isBlacklisted: true,
  },
]

export default function POIPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [pois, setPois] = useState(mockPOIs)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [newTag, setNewTag] = useState('')

  const filteredPOIs = pois.filter(poi => 
    poi.name.includes(searchQuery) || poi.id.includes(searchQuery)
  )

  const toggleBlacklist = (id: string) => {
    setPois(prev => prev.map(poi =>
      poi.id === id ? { ...poi, isBlacklisted: !poi.isBlacklisted } : poi
    ))
  }

  const addCustomTag = (id: string) => {
    if (!newTag.trim()) return
    setPois(prev => prev.map(poi =>
      poi.id === id ? { ...poi, customTags: [...poi.customTags, newTag.trim()] } : poi
    ))
    setNewTag('')
  }

  const removeCustomTag = (id: string, tag: string) => {
    setPois(prev => prev.map(poi =>
      poi.id === id ? { ...poi, customTags: poi.customTags.filter(t => t !== tag) } : poi
    ))
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-white font-display">POI 数据管理</h1>
        <p className="text-white/60 mt-1">管理餐厅数据、自定义标签和黑名单</p>
      </div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="搜索 POI ID 或名称..."
          className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:border-violet-500 outline-none"
        />
      </motion.div>

      {/* POI List */}
      <div className="space-y-4">
        {filteredPOIs.map((poi, index) => (
          <motion.div
            key={poi.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`glass-card p-6 ${poi.isBlacklisted ? 'opacity-60' : ''}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  poi.isBlacklisted ? 'bg-red-500/20' : 'bg-violet-500/20'
                }`}>
                  {poi.isBlacklisted ? (
                    <Ban className="w-6 h-6 text-red-400" />
                  ) : (
                    <MapPin className="w-6 h-6 text-violet-400" />
                  )}
                </div>
                <div>
                  <h3 className="text-white font-semibold">{poi.name}</h3>
                  <p className="text-white/50 text-sm">{poi.address}</p>
                  <p className="text-white/30 text-xs font-mono mt-1">{poi.id}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-amber-400">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span className="font-medium">{poi.rating}</span>
                </div>
              </div>
            </div>

            {/* Original Tags */}
            <div className="mb-3">
              <p className="text-white/50 text-xs mb-2">地图原始标签</p>
              <div className="flex flex-wrap gap-2">
                {poi.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-white/10 text-white/70 text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Custom Tags */}
            <div className="mb-4">
              <p className="text-white/50 text-xs mb-2 flex items-center gap-1">
                <Tag className="w-3 h-3" />
                运营自定义标签
              </p>
              <div className="flex flex-wrap gap-2">
                {poi.customTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-sm flex items-center gap-1"
                  >
                    {tag}
                    {editingId === poi.id && (
                      <button
                        onClick={() => removeCustomTag(poi.id, tag)}
                        className="hover:text-red-400"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </span>
                ))}
                {editingId === poi.id ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      placeholder="新标签"
                      className="px-3 py-1 rounded-full bg-white/10 text-white text-sm border border-white/20 focus:border-violet-500 outline-none w-24"
                      onKeyDown={(e) => e.key === 'Enter' && addCustomTag(poi.id)}
                    />
                    <button
                      onClick={() => addCustomTag(poi.id)}
                      className="px-3 py-1 rounded-full bg-violet-500 text-white text-sm"
                    >
                      添加
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setEditingId(poi.id)}
                    className="px-3 py-1 rounded-full border border-dashed border-white/20 text-white/40 text-sm hover:border-violet-500 hover:text-violet-400"
                  >
                    + 添加标签
                  </button>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-4 border-t border-white/10">
              <button
                onClick={() => setEditingId(editingId === poi.id ? null : poi.id)}
                className="px-4 py-2 rounded-lg bg-white/5 text-white/70 text-sm flex items-center gap-2 hover:bg-white/10"
              >
                {editingId === poi.id ? (
                  <>
                    <Check className="w-4 h-4" />
                    完成编辑
                  </>
                ) : (
                  <>
                    <Edit2 className="w-4 h-4" />
                    编辑标签
                  </>
                )}
              </button>

              <button
                onClick={() => toggleBlacklist(poi.id)}
                className={`px-4 py-2 rounded-lg text-sm flex items-center gap-2 ${
                  poi.isBlacklisted
                    ? 'bg-green-500/10 text-green-400 hover:bg-green-500/20'
                    : 'bg-red-500/10 text-red-400 hover:bg-red-500/20'
                }`}
              >
                {poi.isBlacklisted ? (
                  <>
                    <Check className="w-4 h-4" />
                    移出黑名单
                  </>
                ) : (
                  <>
                    <Ban className="w-4 h-4" />
                    加入黑名单
                  </>
                )}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredPOIs.length === 0 && (
        <div className="text-center py-12">
          <MapPin className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <p className="text-white/40">未找到匹配的 POI</p>
        </div>
      )}
    </div>
  )
}

'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Key, Gauge, Brain, Save, Eye, EyeOff, AlertTriangle } from 'lucide-react'

interface SystemConfig {
  amap_api_key: string
  baidu_api_key: string
  map_api_qps: number
  llm_api_key: string
  llm_prompt: string
}

export default function SettingsPage() {
  const [config, setConfig] = useState<SystemConfig>({
    amap_api_key: 'amap_xxxx_xxxx_xxxx',
    baidu_api_key: 'baidu_xxxx_xxxx_xxxx',
    map_api_qps: 100,
    llm_api_key: 'sk-xxxx_xxxx_xxxx',
    llm_prompt: '你是一个美食推荐助手，请根据用户的 Vibe 和偏好生成推荐理由...',
  })
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({})
  const [saving, setSaving] = useState(false)

  const toggleKeyVisibility = (key: string) => {
    setShowKeys(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const handleSave = async () => {
    setSaving(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setSaving(false)
  }

  const maskKey = (key: string) => {
    if (key.length <= 8) return '••••••••'
    return key.slice(0, 4) + '••••••••' + key.slice(-4)
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-white font-display">系统设置</h1>
        <p className="text-white/60 mt-1">管理 API 密钥和系统配置（仅限开发者）</p>
      </div>

      {/* Warning */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3"
      >
        <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-amber-400 font-medium">敏感配置区域</p>
          <p className="text-amber-400/70 text-sm mt-1">
            此页面包含敏感的 API 密钥信息，请确保只有授权的开发者可以访问。
          </p>
        </div>
      </motion.div>

      {/* Map API Keys */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
            <Key className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">地图 API 配置</h3>
            <p className="text-white/50 text-sm">高德/百度地图 Web 服务 API</p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Amap Key */}
          <div>
            <label className="text-white/70 text-sm mb-2 block">高德地图 API Key</label>
            <div className="relative">
              <input
                type={showKeys.amap ? 'text' : 'password'}
                value={config.amap_api_key}
                onChange={(e) => setConfig(prev => ({ ...prev, amap_api_key: e.target.value }))}
                className="w-full px-4 py-3 pr-12 rounded-xl bg-white/5 border border-white/10 text-white font-mono text-sm focus:border-violet-500 outline-none"
              />
              <button
                onClick={() => toggleKeyVisibility('amap')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
              >
                {showKeys.amap ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Baidu Key */}
          <div>
            <label className="text-white/70 text-sm mb-2 block">百度地图 API Key</label>
            <div className="relative">
              <input
                type={showKeys.baidu ? 'text' : 'password'}
                value={config.baidu_api_key}
                onChange={(e) => setConfig(prev => ({ ...prev, baidu_api_key: e.target.value }))}
                className="w-full px-4 py-3 pr-12 rounded-xl bg-white/5 border border-white/10 text-white font-mono text-sm focus:border-violet-500 outline-none"
              />
              <button
                onClick={() => toggleKeyVisibility('baidu')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
              >
                {showKeys.baidu ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Rate Limiting */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center">
            <Gauge className="w-5 h-5 text-orange-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">限流配置</h3>
            <p className="text-white/50 text-sm">API 调用频率限制</p>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-white/70 text-sm">地图 API QPS 限制</label>
            <span className="text-white font-mono">{config.map_api_qps} QPS</span>
          </div>
          <input
            type="range"
            min={10}
            max={500}
            step={10}
            value={config.map_api_qps}
            onChange={(e) => setConfig(prev => ({ ...prev, map_api_qps: Number(e.target.value) }))}
            className="w-full"
          />
          <div className="flex justify-between mt-1">
            <span className="text-white/30 text-xs">10 QPS</span>
            <span className="text-white/30 text-xs">500 QPS</span>
          </div>
        </div>
      </motion.div>

      {/* LLM Config (P2) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center">
            <Brain className="w-5 h-5 text-violet-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">LLM 配置 (P2)</h3>
            <p className="text-white/50 text-sm">大语言模型 API 配置</p>
          </div>
          <span className="ml-auto px-2 py-1 rounded-full bg-violet-500/20 text-violet-400 text-xs">
            P2 功能
          </span>
        </div>

        <div className="space-y-4">
          {/* LLM API Key */}
          <div>
            <label className="text-white/70 text-sm mb-2 block">LLM API Key</label>
            <div className="relative">
              <input
                type={showKeys.llm ? 'text' : 'password'}
                value={config.llm_api_key}
                onChange={(e) => setConfig(prev => ({ ...prev, llm_api_key: e.target.value }))}
                className="w-full px-4 py-3 pr-12 rounded-xl bg-white/5 border border-white/10 text-white font-mono text-sm focus:border-violet-500 outline-none"
              />
              <button
                onClick={() => toggleKeyVisibility('llm')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
              >
                {showKeys.llm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* LLM Prompt */}
          <div>
            <label className="text-white/70 text-sm mb-2 block">系统 Prompt</label>
            <textarea
              value={config.llm_prompt}
              onChange={(e) => setConfig(prev => ({ ...prev, llm_prompt: e.target.value }))}
              rows={4}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-violet-500 outline-none resize-none"
            />
          </div>
        </div>
      </motion.div>

      {/* Save Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={handleSave}
        disabled={saving}
        className="w-full py-4 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold flex items-center justify-center gap-2"
        whileTap={{ scale: 0.98 }}
      >
        <Save className="w-5 h-5" />
        {saving ? '保存中...' : '保存配置'}
      </motion.button>
    </div>
  )
}

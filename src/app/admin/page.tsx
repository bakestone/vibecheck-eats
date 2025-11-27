'use client'

import { motion } from 'framer-motion'
import { 
  Users, 
  Utensils, 
  TrendingUp, 
  Activity,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'

// Mock dashboard data
const stats = [
  { 
    label: 'DAU', 
    value: '12,847', 
    change: '+12.5%', 
    trend: 'up',
    icon: Users,
    color: 'from-violet-500 to-purple-600'
  },
  { 
    label: 'MAU', 
    value: '89,234', 
    change: '+8.2%', 
    trend: 'up',
    icon: TrendingUp,
    color: 'from-pink-500 to-rose-600'
  },
  { 
    label: 'Bingo 成功率', 
    value: '67.3%', 
    change: '+3.1%', 
    trend: 'up',
    icon: Utensils,
    color: 'from-emerald-500 to-green-600'
  },
  { 
    label: 'API 调用量', 
    value: '1.2M', 
    change: '-2.4%', 
    trend: 'down',
    icon: Activity,
    color: 'from-amber-500 to-orange-600'
  },
]

const recentActivity = [
  { time: '2分钟前', action: '新用户注册', detail: 'user_38291' },
  { time: '5分钟前', action: 'Bingo 匹配成功', detail: '房间 #4521' },
  { time: '8分钟前', action: 'POI 数据更新', detail: '新增 23 家餐厅' },
  { time: '15分钟前', action: '算法权重调整', detail: 'W_mood: 0.25 → 0.30' },
  { time: '1小时前', action: 'API 限流触发', detail: '高德地图 API' },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-white font-display">仪表盘</h1>
        <p className="text-white/60 mt-1">VibeCheck Eats 运营数据概览</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className={`flex items-center gap-1 text-sm ${
                  stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
                }`}>
                  {stat.trend === 'up' ? (
                    <ArrowUpRight className="w-4 h-4" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4" />
                  )}
                  {stat.change}
                </div>
              </div>
              <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-white/60 text-sm">{stat.label}</p>
            </motion.div>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* API Usage Chart Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">API 调用趋势</h3>
          <div className="h-64 flex items-center justify-center border border-dashed border-white/20 rounded-xl">
            <p className="text-white/40">图表区域 - 集成 Chart.js 或 Recharts</p>
          </div>
        </motion.div>

        {/* Vibe Distribution Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">Vibe 分布</h3>
          <div className="space-y-4">
            {[
              { vibe: 'Chill', percent: 35, color: 'bg-emerald-500' },
              { vibe: 'Hype', percent: 28, color: 'bg-pink-500' },
              { vibe: 'Emo', percent: 22, color: 'bg-violet-500' },
              { vibe: 'Hungry', percent: 15, color: 'bg-orange-500' },
            ].map((item) => (
              <div key={item.vibe}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-white/80">{item.vibe}</span>
                  <span className="text-white/60">{item.percent}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.percent}%` }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className={`h-full ${item.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-card p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-4">最近活动</h3>
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div 
              key={index}
              className="flex items-center gap-4 p-3 rounded-xl bg-white/5"
            >
              <div className="w-2 h-2 rounded-full bg-violet-500" />
              <div className="flex-1">
                <p className="text-white text-sm">{activity.action}</p>
                <p className="text-white/50 text-xs">{activity.detail}</p>
              </div>
              <span className="text-white/40 text-xs">{activity.time}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

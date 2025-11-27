'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, User, Ban, RefreshCw, Eye, MoreVertical } from 'lucide-react'

interface UserData {
  id: string
  created_at: string
  swipe_count: number
  dietary_restrictions: string[]
  spice_level: number
  sweet_level: number
  favorite_cuisines: string[]
  status: 'active' | 'banned'
}

const mockUsers: UserData[] = [
  {
    id: 'user_38291',
    created_at: '2024-01-15',
    swipe_count: 156,
    dietary_restrictions: ['香菜', '花生'],
    spice_level: 4,
    sweet_level: 2,
    favorite_cuisines: ['川菜', '火锅'],
    status: 'active',
  },
  {
    id: 'user_29384',
    created_at: '2024-02-20',
    swipe_count: 89,
    dietary_restrictions: [],
    spice_level: 2,
    sweet_level: 4,
    favorite_cuisines: ['日料', '西餐'],
    status: 'active',
  },
  {
    id: 'user_10293',
    created_at: '2024-03-01',
    swipe_count: 12,
    dietary_restrictions: ['海鲜'],
    spice_level: 0,
    sweet_level: 3,
    favorite_cuisines: ['粤菜'],
    status: 'banned',
  },
]

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [users, setUsers] = useState(mockUsers)
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null)

  const filteredUsers = users.filter(user =>
    user.id.includes(searchQuery)
  )

  const toggleBan = (id: string) => {
    setUsers(prev => prev.map(user =>
      user.id === id
        ? { ...user, status: user.status === 'active' ? 'banned' : 'active' }
        : user
    ))
  }

  const resetProfile = (id: string) => {
    setUsers(prev => prev.map(user =>
      user.id === id
        ? {
            ...user,
            swipe_count: 0,
            dietary_restrictions: [],
            spice_level: 2,
            sweet_level: 2,
            favorite_cuisines: [],
          }
        : user
    ))
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-white font-display">用户管理</h1>
        <p className="text-white/60 mt-1">查看和管理用户画像数据</p>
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
          placeholder="搜索用户 ID..."
          className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:border-violet-500 outline-none"
        />
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card-sm p-4 text-center"
        >
          <p className="text-2xl font-bold text-white">{users.length}</p>
          <p className="text-white/50 text-sm">总用户数</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card-sm p-4 text-center"
        >
          <p className="text-2xl font-bold text-green-400">
            {users.filter(u => u.status === 'active').length}
          </p>
          <p className="text-white/50 text-sm">活跃用户</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card-sm p-4 text-center"
        >
          <p className="text-2xl font-bold text-red-400">
            {users.filter(u => u.status === 'banned').length}
          </p>
          <p className="text-white/50 text-sm">已封禁</p>
        </motion.div>
      </div>

      {/* User List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card overflow-hidden"
      >
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left p-4 text-white/60 font-medium">用户</th>
              <th className="text-left p-4 text-white/60 font-medium hidden sm:table-cell">注册时间</th>
              <th className="text-left p-4 text-white/60 font-medium hidden md:table-cell">滑动次数</th>
              <th className="text-left p-4 text-white/60 font-medium">状态</th>
              <th className="text-right p-4 text-white/60 font-medium">操作</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-white font-mono text-sm">{user.id}</span>
                  </div>
                </td>
                <td className="p-4 text-white/60 text-sm hidden sm:table-cell">{user.created_at}</td>
                <td className="p-4 text-white/60 text-sm hidden md:table-cell">{user.swipe_count}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    user.status === 'active'
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-red-500/20 text-red-400'
                  }`}>
                    {user.status === 'active' ? '活跃' : '已封禁'}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => setSelectedUser(user)}
                      className="p-2 rounded-lg bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
                      title="查看详情"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => resetProfile(user.id)}
                      className="p-2 rounded-lg bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
                      title="重置画像"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => toggleBan(user.id)}
                      className={`p-2 rounded-lg ${
                        user.status === 'active'
                          ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20'
                          : 'bg-green-500/10 text-green-400 hover:bg-green-500/20'
                      }`}
                      title={user.status === 'active' ? '封禁' : '解封'}
                    >
                      <Ban className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* User Detail Modal */}
      {selectedUser && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedUser(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-card p-6 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-white mb-4">用户画像</h3>
            
            <div className="space-y-4">
              <div>
                <p className="text-white/50 text-xs mb-1">用户 ID</p>
                <p className="text-white font-mono">{selectedUser.id}</p>
              </div>

              <div>
                <p className="text-white/50 text-xs mb-1">忌口</p>
                <div className="flex flex-wrap gap-2">
                  {selectedUser.dietary_restrictions.length > 0 ? (
                    selectedUser.dietary_restrictions.map((d) => (
                      <span key={d} className="px-2 py-1 rounded-full bg-red-500/20 text-red-300 text-sm">
                        {d}
                      </span>
                    ))
                  ) : (
                    <span className="text-white/40 text-sm">无</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-white/50 text-xs mb-1">辣度承受</p>
                  <p className="text-white">{selectedUser.spice_level}/5</p>
                </div>
                <div>
                  <p className="text-white/50 text-xs mb-1">甜度偏好</p>
                  <p className="text-white">{selectedUser.sweet_level}/5</p>
                </div>
              </div>

              <div>
                <p className="text-white/50 text-xs mb-1">喜爱菜系</p>
                <div className="flex flex-wrap gap-2">
                  {selectedUser.favorite_cuisines.length > 0 ? (
                    selectedUser.favorite_cuisines.map((c) => (
                      <span key={c} className="px-2 py-1 rounded-full bg-green-500/20 text-green-300 text-sm">
                        {c}
                      </span>
                    ))
                  ) : (
                    <span className="text-white/40 text-sm">无</span>
                  )}
                </div>
              </div>

              <div>
                <p className="text-white/50 text-xs mb-1">滑动次数</p>
                <p className="text-white">{selectedUser.swipe_count}</p>
              </div>
            </div>

            <button
              onClick={() => setSelectedUser(null)}
              className="w-full mt-6 py-3 rounded-xl bg-white/10 text-white"
            >
              关闭
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

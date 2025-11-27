'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/store'
import { generateRoomCode, triggerHaptic } from '@/lib/utils'
import { Copy, Check, Users, MapPin, Play, ArrowLeft } from 'lucide-react'

interface GroupRoomProps {
  onBack: () => void
  onStart: () => void
}

type RoomStep = 'create' | 'waiting' | 'join'

export default function GroupRoom({ onBack, onStart }: GroupRoomProps) {
  const [step, setStep] = useState<RoomStep>('create')
  const [roomCode, setRoomCode] = useState('')
  const [joinCode, setJoinCode] = useState('')
  const [copied, setCopied] = useState(false)
  const [users, setUsers] = useState<string[]>(['你'])
  const [meetingPointType, setMeetingPointType] = useState<'USER_LOCATION' | 'CUSTOM_LOCATION'>('USER_LOCATION')
  
  const { userLocation, setRoomState } = useAppStore()

  const createRoom = () => {
    const code = generateRoomCode()
    setRoomCode(code)
    setStep('waiting')
    triggerHaptic('medium')
    
    // Mock: Set room state
    setRoomState({
      room_code: code,
      session_id: `ws_${Date.now()}`,
      users: ['你'],
      meeting_point: {
        type: meetingPointType,
        location: userLocation ? `${userLocation.lat},${userLocation.lng}` : '',
      },
      status: 'waiting',
    })

    // Mock: Simulate users joining
    setTimeout(() => {
      setUsers(prev => [...prev, '小明'])
      triggerHaptic('light')
    }, 2000)
    
    setTimeout(() => {
      setUsers(prev => [...prev, '小红'])
      triggerHaptic('light')
    }, 4000)
  }

  const copyCode = async () => {
    await navigator.clipboard.writeText(roomCode)
    setCopied(true)
    triggerHaptic('light')
    setTimeout(() => setCopied(false), 2000)
  }

  const joinRoom = () => {
    if (joinCode.length === 4) {
      setRoomCode(joinCode)
      setStep('waiting')
      setUsers(['房主', '你'])
      triggerHaptic('medium')
    }
  }

  const handleStart = () => {
    triggerHaptic('heavy')
    onStart()
  }

  return (
    <div className="min-h-screen bg-surface-dark p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <motion.button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"
          whileTap={{ scale: 0.9 }}
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </motion.button>
        <h1 className="text-xl font-bold text-white font-display">多人模式</h1>
      </div>

      <AnimatePresence mode="wait">
        {step === 'create' && (
          <motion.div
            key="create"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Meeting Point Selection */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-cyan-400" />
                聚餐地点
              </h3>
              
              <div className="space-y-3">
                <motion.button
                  onClick={() => setMeetingPointType('USER_LOCATION')}
                  className={`w-full p-4 rounded-xl flex items-center gap-3 transition-all ${
                    meetingPointType === 'USER_LOCATION'
                      ? 'bg-cyan-500/20 border-2 border-cyan-500/50'
                      : 'bg-white/5 border-2 border-transparent'
                  }`}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div className="text-left">
                    <p className="text-white font-medium">我的位置</p>
                    <p className="text-xs text-white/50">以你当前位置为中心搜索</p>
                  </div>
                </motion.button>

                <motion.button
                  onClick={() => setMeetingPointType('CUSTOM_LOCATION')}
                  className={`w-full p-4 rounded-xl flex items-center gap-3 transition-all ${
                    meetingPointType === 'CUSTOM_LOCATION'
                      ? 'bg-purple-500/20 border-2 border-purple-500/50'
                      : 'bg-white/5 border-2 border-transparent'
                  }`}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <span className="text-lg">📍</span>
                  </div>
                  <div className="text-left">
                    <p className="text-white font-medium">自定义地点</p>
                    <p className="text-xs text-white/50">选择一个大家都方便的地点</p>
                  </div>
                </motion.button>
              </div>
            </div>

            {/* Action Buttons */}
            <motion.button
              onClick={createRoom}
              className="w-full btn-primary py-4"
              whileTap={{ scale: 0.98 }}
            >
              创建房间
            </motion.button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center">
                <span className="px-4 bg-surface-dark text-white/40 text-sm">或者</span>
              </div>
            </div>

            <motion.button
              onClick={() => setStep('join')}
              className="w-full btn-glass py-4"
              whileTap={{ scale: 0.98 }}
            >
              加入房间
            </motion.button>
          </motion.div>
        )}

        {step === 'join' && (
          <motion.div
            key="join"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="glass-card p-6 text-center">
              <h3 className="text-lg font-semibold text-white mb-6">输入房间码</h3>
              
              {/* Code Input */}
              <div className="flex justify-center gap-3 mb-6">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`w-14 h-16 rounded-xl flex items-center justify-center text-2xl font-mono font-bold ${
                      joinCode[i] ? 'bg-white/20 text-white' : 'bg-white/5 text-white/30'
                    }`}
                  >
                    {joinCode[i] || '·'}
                  </div>
                ))}
              </div>

              {/* Number Pad */}
              <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, null, 0, 'del'].map((num, i) => (
                  <motion.button
                    key={i}
                    onClick={() => {
                      if (num === 'del') {
                        setJoinCode(prev => prev.slice(0, -1))
                      } else if (num !== null && joinCode.length < 4) {
                        setJoinCode(prev => prev + num)
                      }
                      triggerHaptic('light')
                    }}
                    className={`h-14 rounded-xl font-mono text-xl ${
                      num === null ? 'invisible' : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                    whileTap={{ scale: 0.95 }}
                    disabled={num === null}
                  >
                    {num === 'del' ? '⌫' : num}
                  </motion.button>
                ))}
              </div>
            </div>

            <motion.button
              onClick={joinRoom}
              className="w-full btn-primary py-4"
              whileTap={{ scale: 0.98 }}
              disabled={joinCode.length !== 4}
              style={{ opacity: joinCode.length === 4 ? 1 : 0.5 }}
            >
              加入房间
            </motion.button>
          </motion.div>
        )}

        {step === 'waiting' && (
          <motion.div
            key="waiting"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Room Code Display */}
            <div className="glass-card p-6 text-center">
              <p className="text-white/60 text-sm mb-2">房间码</p>
              <div className="flex items-center justify-center gap-4 mb-4">
                <span className="text-4xl font-mono font-bold text-white tracking-widest">
                  {roomCode}
                </span>
                <motion.button
                  onClick={copyCode}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"
                  whileTap={{ scale: 0.9 }}
                >
                  {copied ? (
                    <Check className="w-5 h-5 text-green-400" />
                  ) : (
                    <Copy className="w-5 h-5 text-white" />
                  )}
                </motion.button>
              </div>
              <p className="text-white/40 text-xs">分享给朋友加入房间</p>
            </div>

            {/* Users List */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-pink-400" />
                <span className="text-white font-medium">已加入 ({users.length})</span>
              </div>
              
              <div className="space-y-3">
                <AnimatePresence>
                  {users.map((user, i) => (
                    <motion.div
                      key={user}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/5"
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white font-bold">
                        {user[0]}
                      </div>
                      <span className="text-white">{user}</span>
                      {i === 0 && (
                        <span className="ml-auto text-xs text-amber-400 bg-amber-400/20 px-2 py-1 rounded-full">
                          房主
                        </span>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Start Button */}
            <motion.button
              onClick={handleStart}
              className="w-full btn-primary py-4 flex items-center justify-center gap-2"
              whileTap={{ scale: 0.98 }}
              disabled={users.length < 2}
              style={{ opacity: users.length >= 2 ? 1 : 0.5 }}
            >
              <Play className="w-5 h-5" />
              开始匹配 ({users.length}人)
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

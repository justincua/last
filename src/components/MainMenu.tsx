import { motion } from 'framer-motion'
import { getRandomCards } from '../data/cards'
import type { Card } from '../types/card'

interface MainMenuProps {
  onStartBattle: () => void
  onOpenCollection: () => void
  onOpenPack: (cards: Card[]) => void
}

export function MainMenu({ onStartBattle, onOpenCollection, onOpenPack }: MainMenuProps) {
  const handleOpenBasicPack = () => {
    const cards = getRandomCards(5, 0)
    onOpenPack(cards)
  }

  const handleOpenPremiumPack = () => {
    const cards = getRandomCards(10, 20)
    onOpenPack(cards)
  }

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900" />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-900/30 via-transparent to-transparent"
      />

      {/* Logo */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center mb-12"
      >
        <motion.h1
          animate={{
            textShadow: [
              '0 0 20px rgba(255, 215, 0, 0.5)',
              '0 0 40px rgba(255, 215, 0, 0.8)',
              '0 0 20px rgba(255, 215, 0, 0.5)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-6xl font-bold text-yellow-400 mb-2"
        >
          MEME WARS
        </motion.h1>
        <p className="text-xl text-gray-400">Last Degen Standing</p>
        <div className="mt-4 flex items-center justify-center gap-2">
          <span className="text-yellow-400 font-bold">💰 1,250 $MWAR</span>
          <span className="text-gray-500">|</span>
          <span className="text-blue-400 font-bold">⚡ Level 5</span>
        </div>
      </motion.div>

      {/* Menu Buttons */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 w-full max-w-md space-y-4"
      >
        {/* Play Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStartBattle}
          className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-6 rounded-2xl font-bold text-2xl shadow-lg hover:shadow-red-500/50 transition-shadow"
        >
          ⚔️ BATTLE
        </motion.button>

        {/* Pack Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOpenBasicPack}
            className="bg-gradient-to-br from-blue-500 to-blue-600 text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-blue-500/50 transition-shadow"
          >
            <div className="text-3xl mb-1">📦</div>
            <div>Basic Pack</div>
            <div className="text-sm opacity-80">100 $MWAR</div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOpenPremiumPack}
            className="bg-gradient-to-br from-purple-500 to-purple-600 text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-purple-500/50 transition-shadow"
          >
            <div className="text-3xl mb-1">🎁</div>
            <div>Premium Pack</div>
            <div className="text-sm opacity-80">500 $MWAR</div>
          </motion.button>
        </div>

        {/* Collection Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenCollection}
          className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-black py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-yellow-500/50 transition-shadow"
        >
          📚 MY COLLECTION
        </motion.button>

        {/* Secondary Buttons */}
        <div className="grid grid-cols-3 gap-2">
          <button className="bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg font-bold text-sm transition-colors">
            🏆 Ranked
          </button>
          <button className="bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg font-bold text-sm transition-colors">
            👥 Guild
          </button>
          <button className="bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg font-bold text-sm transition-colors">
            ⚙️ Settings
          </button>
        </div>
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="relative z-10 mt-12 text-center text-gray-500 text-sm"
      >
        <p>🔥 2026 Edition • Powered by TON</p>
        <p className="mt-1">Where Memes Become Legends</p>
      </motion.div>

      {/* Floating Cards Animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: '100vh', x: Math.random() * window.innerWidth, rotate: 0 }}
            animate={{
              y: '-100vh',
              rotate: 360,
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: i * 2,
            }}
            className="absolute text-4xl opacity-20"
          >
            {['🐕', '🐸', '😭', '💪', '🚀'][i]}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

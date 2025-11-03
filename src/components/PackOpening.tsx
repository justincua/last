import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import Confetti from 'react-confetti'
import { Card } from './Card'
import type { Card as CardType } from '../types/card'

interface PackOpeningProps {
  cards: CardType[]
  onComplete: () => void
}

const rarityColors = {
  COMMON: '#9CA3AF',
  RARE: '#3B82F6',
  EPIC: '#A855F7',
  LEGENDARY: '#F59E0B',
  MYTHICAL: '#EF4444'
}

export function PackOpening({ cards, onComplete }: PackOpeningProps) {
  const [currentCard, setCurrentCard] = useState(0)
  const [isRevealed, setIsRevealed] = useState(false)

  const card = cards[currentCard]
  const isLegendaryPlus = ['LEGENDARY', 'MYTHICAL'].includes(card.rarity)

  const handleReveal = () => {
    if (isRevealed) return

    setIsRevealed(true)
    setTimeout(() => {
      if (currentCard < cards.length - 1) {
        setCurrentCard(currentCard + 1)
        setIsRevealed(false)
      } else {
        setTimeout(onComplete, 2000)
      }
    }, 2500)
  }

  return (
    <div className="relative min-h-screen bg-gray-900 flex items-center justify-center overflow-hidden">
      {/* Background gradient based on rarity */}
      <motion.div
        key={`bg-${currentCard}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: isRevealed ? 0.3 : 0 }}
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at center, ${rarityColors[card.rarity]}40, transparent 70%)`
        }}
      />

      {/* Confetti for legendary+ cards */}
      {isLegendaryPlus && isRevealed && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          numberOfPieces={200}
          recycle={false}
          colors={[rarityColors[card.rarity]]}
        />
      )}

      {/* Card Display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentCard}
          initial={{ rotateY: 0, scale: 0.8 }}
          animate={{
            rotateY: isRevealed ? 180 : 0,
            scale: isRevealed ? 1.1 : 1
          }}
          transition={{ duration: 0.6, type: 'spring' }}
          className="relative w-64 h-96"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Card Back */}
          <motion.div
            className="absolute w-full h-full bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 rounded-2xl flex items-center justify-center shadow-2xl"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="text-center">
              <div className="text-8xl mb-4">🎴</div>
              <div className="text-2xl font-bold text-white">?</div>
            </div>
          </motion.div>

          {/* Card Front */}
          <motion.div
            className="absolute w-full h-full rounded-2xl shadow-2xl"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <Card card={card} />
            
            {/* Rarity shine effect */}
            {isRevealed && (
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '200%' }}
                transition={{ duration: 1, delay: 0.3 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                style={{ transform: 'skewX(-20deg)' }}
              />
            )}
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Reveal Button */}
      <motion.button
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        onClick={handleReveal}
        disabled={isRevealed}
        className="absolute bottom-20 bg-yellow-400 text-black px-12 py-4 rounded-full font-bold text-xl disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:bg-yellow-300 transition-colors"
      >
        {isRevealed ? 'REVEALING...' : 'TAP TO REVEAL'}
      </motion.button>

      {/* Progress Indicator */}
      <div className="absolute top-8 right-8 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-full">
        <span className="text-white font-bold">
          {currentCard + 1} / {cards.length}
        </span>
      </div>

      {/* Rarity Announcement */}
      <AnimatePresence>
        {isRevealed && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <motion.div
              animate={isLegendaryPlus ? {
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0]
              } : {}}
              transition={{ duration: 0.5, repeat: isLegendaryPlus ? Infinity : 0 }}
              className="text-center"
            >
              <div
                className="text-4xl font-bold mb-2"
                style={{ color: rarityColors[card.rarity] }}
              >
                {card.rarity}
              </div>
              <div className="text-2xl text-white font-bold">
                {card.name}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip Button */}
      {currentCard < cards.length - 1 && (
        <button
          onClick={() => {
            setCurrentCard(cards.length - 1)
            setIsRevealed(false)
          }}
          className="absolute top-8 left-8 text-gray-400 hover:text-white transition-colors text-sm"
        >
          Skip All →
        </button>
      )}
    </div>
  )
}

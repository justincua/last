import { motion } from 'framer-motion'
import type { Card as CardType, BattleCard } from '../types/card'
import clsx from 'clsx'

interface CardProps {
  card: CardType | BattleCard
  onClick?: () => void
  isDraggable?: boolean
  showHealth?: boolean
  className?: string
}

const rarityColors = {
  COMMON: 'from-gray-400 to-gray-600',
  RARE: 'from-blue-400 to-blue-600',
  EPIC: 'from-purple-400 to-purple-600',
  LEGENDARY: 'from-yellow-400 to-yellow-600',
  MYTHICAL: 'from-red-400 to-red-600',
}

const rarityGlow = {
  COMMON: 'card-glow-common',
  RARE: 'card-glow-rare',
  EPIC: 'card-glow-epic',
  LEGENDARY: 'card-glow-legendary',
  MYTHICAL: 'card-glow-mythical',
}

const typeEmoji = {
  TANK: '🛡️',
  ASSASSIN: '🗡️',
  SUPPORT: '💚',
  LEGENDARY: '⚡',
  VIRAL: '🔥',
  UTILITY: '🔧',
}

export function Card({ card, onClick, isDraggable = false, showHealth = false, className }: CardProps) {
  const isBattleCard = 'currentHealth' in card
  const currentHealth = isBattleCard ? card.currentHealth : card.health
  const isAlive = isBattleCard ? card.isAlive : true

  return (
    <motion.div
      whileHover={isDraggable ? { scale: 1.05, y: -5 } : {}}
      whileTap={isDraggable ? { scale: 0.95 } : {}}
      onClick={onClick}
      drag={isDraggable}
      dragSnapToOrigin={isDraggable}
      className={clsx(
        'relative w-full h-full rounded-xl overflow-hidden cursor-pointer select-none',
        'bg-gradient-to-br',
        rarityColors[card.rarity],
        rarityGlow[card.rarity],
        !isAlive && 'opacity-50 grayscale',
        className
      )}
    >
      {/* Card Header */}
      <div className="absolute top-0 left-0 right-0 bg-black/60 backdrop-blur-sm p-2 z-10">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white truncate">{card.name}</span>
          <span className="text-lg">{typeEmoji[card.type]}</span>
        </div>
      </div>

      {/* Card Image Placeholder */}
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
        <div className="text-6xl opacity-50">{typeEmoji[card.type]}</div>
      </div>

      {/* Stats */}
      <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm p-2">
        <div className="flex items-center justify-between">
          {/* Attack */}
          <div className="flex items-center gap-1">
            <span className="text-red-400 font-bold text-sm">⚔️</span>
            <span className="text-white font-bold text-sm">{card.attack}</span>
          </div>

          {/* Health */}
          <div className="flex items-center gap-1">
            <span className="text-green-400 font-bold text-sm">❤️</span>
            <span className="text-white font-bold text-sm">
              {showHealth && isBattleCard ? `${currentHealth}/${card.maxHealth}` : card.health}
            </span>
          </div>

          {/* Rarity */}
          <div className="text-xs text-white/70">
            {'★'.repeat(
              card.rarity === 'MYTHICAL' ? 6 :
              card.rarity === 'LEGENDARY' ? 5 :
              card.rarity === 'EPIC' ? 4 :
              card.rarity === 'RARE' ? 3 : 2
            )}
          </div>
        </div>

        {/* Abilities */}
        {card.abilities.length > 0 && (
          <div className="mt-1 text-xs text-yellow-300 truncate">
            {card.abilities[0].name}
          </div>
        )}
      </div>

      {/* Rarity Badge */}
      <div className="absolute top-2 right-2 bg-black/70 px-2 py-1 rounded text-xs font-bold text-white">
        {card.rarity[0]}
      </div>
    </motion.div>
  )
}

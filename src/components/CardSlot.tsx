import { motion } from 'framer-motion'
import type { BattleCard } from '../types/card'
import { Card } from './Card'
import clsx from 'clsx'

interface CardSlotProps {
  position: number
  card?: BattleCard
  isEnemy?: boolean
  canDrop?: boolean
  onDrop?: (position: number) => void
  onClick?: () => void
}

export function CardSlot({ position, card, isEnemy = false, canDrop = false, onDrop, onClick }: CardSlotProps) {
  const handleClick = () => {
    if (canDrop && !card && onDrop) {
      onDrop(position)
    } else if (onClick) {
      onClick()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: position * 0.05 }}
      onClick={handleClick}
      className={clsx(
        'relative aspect-[2/3] rounded-xl border-2 transition-all',
        card ? 'border-transparent' : 'border-dashed',
        canDrop && !card ? 'border-yellow-400 bg-yellow-400/10 hover:bg-yellow-400/20 cursor-pointer' : 'border-gray-600 bg-gray-800/30',
        isEnemy && 'rotate-180'
      )}
    >
      {card ? (
        <Card card={card} showHealth={true} />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <span className="text-gray-500 text-2xl font-bold">{position + 1}</span>
        </div>
      )}

      {/* Position indicator */}
      {!card && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-xs text-gray-600 font-mono">
            {position < 3 ? 'FRONT' : position < 6 ? 'MID' : 'BACK'}
          </div>
        </div>
      )}
    </motion.div>
  )
}

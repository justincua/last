import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useBattleStore } from '../stores/battleStore'
import { CardSlot } from './CardSlot'
import { Card } from './Card'
import { getRandomCards } from '../data/cards'
import type { Card as CardType } from '../types/card'

interface BattleArenaProps {
  onExit: () => void
}

export function BattleArena({ onExit }: BattleArenaProps) {
  const {
    playerCards,
    enemyCards,
    playerDeck,
    phase,
    winner,
    battleLog,
    currentTurn,
    isProcessing,
    initBattle,
    deployCard,
    removeCardFromPosition,
    startBattle,
    reset,
  } = useBattleStore()

  const [selectedCard, setSelectedCard] = useState<CardType | null>(null)

  useEffect(() => {
    // Initialize battle with random decks
    const playerDeckCards = getRandomCards(8, 0)
    const enemyDeckCards = getRandomCards(5, 10)
    initBattle(playerDeckCards, enemyDeckCards)

    return () => reset()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleSlotClick = (position: number) => {
    if (phase !== 'deployment') return
    
    const existingCard = playerCards.find(c => c.position === position)
    
    if (existingCard) {
      // Remove card from position
      removeCardFromPosition(position)
      setSelectedCard(null)
    } else if (selectedCard) {
      // Deploy selected card
      deployCard(selectedCard, position)
      setSelectedCard(null)
    }
  }

  const handleCardSelect = (card: CardType) => {
    if (phase !== 'deployment') return
    setSelectedCard(selectedCard?.id === card.id ? null : card)
  }

  const handleExit = () => {
    reset()
    onExit()
  }

  const gridPositions = [0, 1, 2, 3, 4, 5, 6, 7, 8]

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-900/20 via-transparent to-transparent" />

      {/* Header */}
      <div className="relative z-10 p-4 flex items-center justify-between bg-black/40 backdrop-blur-sm">
        <button
          onClick={handleExit}
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white font-bold transition-colors"
        >
          ← Exit
        </button>
        
        <div className="text-center">
          <div className="text-yellow-400 font-bold text-xl">Turn {currentTurn}</div>
          <div className="text-gray-400 text-sm capitalize">{phase} Phase</div>
        </div>

        <div className="text-right">
          <div className="text-white font-bold">Cards: {playerCards.length}/9</div>
          <div className="text-gray-400 text-sm">Deck: {playerDeck.length}</div>
        </div>
      </div>

      {/* Enemy Grid */}
      <div className="relative z-10 p-4">
        <div className="mb-2 text-center">
          <span className="text-red-400 font-bold text-lg">🔴 ENEMY</span>
        </div>
        <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
          {gridPositions.map(pos => (
            <CardSlot
              key={`enemy-${pos}`}
              position={pos}
              card={enemyCards.find(c => c.position === pos)}
              isEnemy
            />
          ))}
        </div>
      </div>

      {/* VS Divider */}
      <div className="relative z-10 text-center py-4">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="inline-block"
        >
          <span className="text-5xl font-bold text-yellow-400 drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]">
            VS
          </span>
        </motion.div>
      </div>

      {/* Player Grid */}
      <div className="relative z-10 p-4">
        <div className="mb-2 text-center">
          <span className="text-green-400 font-bold text-lg">🟢 YOU</span>
        </div>
        <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
          {gridPositions.map(pos => (
            <CardSlot
              key={`player-${pos}`}
              position={pos}
              card={playerCards.find(c => c.position === pos)}
              canDrop={phase === 'deployment'}
              onDrop={handleSlotClick}
              onClick={() => handleSlotClick(pos)}
            />
          ))}
        </div>
      </div>

      {/* Player Hand */}
      {phase === 'deployment' && playerDeck.length > 0 && (
        <div className="relative z-10 p-4">
          <div className="mb-2 text-center text-gray-400 text-sm">
            Tap a card, then tap a slot to deploy
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 max-w-md mx-auto">
            {playerDeck.slice(0, 5).map((card) => (
              <motion.div
                key={card.id}
                className="flex-shrink-0 w-24 h-36"
                whileHover={{ y: -10 }}
              >
                <div
                  onClick={() => handleCardSelect(card)}
                  className={`w-full h-full ${
                    selectedCard?.id === card.id ? 'ring-4 ring-yellow-400 rounded-xl' : ''
                  }`}
                >
                  <Card card={card} isDraggable />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Battle Log */}
      <div className="fixed bottom-20 left-0 right-0 h-32 bg-black/80 backdrop-blur-sm overflow-y-auto p-3 z-20">
        <div className="max-w-md mx-auto space-y-1">
          <AnimatePresence>
            {battleLog.slice(-5).map((log, i) => (
              <motion.div
                key={`${log}-${i}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="text-sm text-yellow-400 font-mono"
              >
                {log}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Action Button */}
      <div className="fixed bottom-4 left-0 right-0 z-30 flex justify-center">
        {phase === 'deployment' && (
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={startBattle}
            disabled={playerCards.length < 3}
            className="bg-gradient-to-r from-red-500 to-red-600 text-white px-12 py-4 rounded-full font-bold text-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {playerCards.length < 3 ? `Deploy ${3 - playerCards.length} More` : 'START BATTLE!'}
          </motion.button>
        )}

        {phase === 'ended' && winner && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-center"
          >
            <div className={`text-4xl font-bold mb-4 ${
              winner === 'player' ? 'text-green-400' : winner === 'enemy' ? 'text-red-400' : 'text-yellow-400'
            }`}>
              {winner === 'player' ? '🎉 VICTORY!' : winner === 'enemy' ? '💀 DEFEAT!' : '🤝 DRAW!'}
            </div>
            <button
              onClick={handleExit}
              className="bg-yellow-400 text-black px-8 py-3 rounded-full font-bold text-lg hover:bg-yellow-300 transition-colors"
            >
              Return to Menu
            </button>
          </motion.div>
        )}

        {isProcessing && phase !== 'deployment' && phase !== 'ended' && (
          <div className="bg-black/80 px-6 py-3 rounded-full">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse" />
              <span className="text-white font-bold">Processing...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

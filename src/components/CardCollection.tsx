import { useState } from 'react'
import { motion } from 'framer-motion'
import { CARD_DATABASE } from '../data/cards'
import { Card } from './Card'
import type { Card as CardType, Rarity } from '../types/card'

interface CardCollectionProps {
  onBack: () => void
}

export function CardCollection({ onBack }: CardCollectionProps) {
  const [selectedRarity, setSelectedRarity] = useState<Rarity | 'ALL'>('ALL')
  const [selectedCard, setSelectedCard] = useState<CardType | null>(null)

  const rarities: (Rarity | 'ALL')[] = ['ALL', 'COMMON', 'RARE', 'EPIC', 'LEGENDARY', 'MYTHICAL']

  const filteredCards = selectedRarity === 'ALL'
    ? CARD_DATABASE
    : CARD_DATABASE.filter(card => card.rarity === selectedRarity)

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-black/60 backdrop-blur-sm p-4">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <button
            onClick={onBack}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white font-bold transition-colors"
          >
            ← Back
          </button>
          
          <h1 className="text-2xl font-bold text-yellow-400">My Collection</h1>
          
          <div className="text-right">
            <div className="text-white font-bold">{CARD_DATABASE.length} Cards</div>
            <div className="text-gray-400 text-sm">100% Complete</div>
          </div>
        </div>
      </div>

      {/* Rarity Filter */}
      <div className="sticky top-16 z-10 bg-gray-800/80 backdrop-blur-sm p-4 overflow-x-auto">
        <div className="flex gap-2 max-w-6xl mx-auto">
          {rarities.map((rarity) => (
            <button
              key={rarity}
              onClick={() => setSelectedRarity(rarity)}
              className={`px-4 py-2 rounded-lg font-bold text-sm whitespace-nowrap transition-all ${
                selectedRarity === rarity
                  ? 'bg-yellow-400 text-black'
                  : 'bg-gray-700 text-white hover:bg-gray-600'
              }`}
            >
              {rarity}
            </button>
          ))}
        </div>
      </div>

      {/* Card Grid */}
      <div className="p-4 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredCards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="aspect-[2/3]"
              onClick={() => setSelectedCard(card)}
            >
              <Card card={card} isDraggable={false} />
            </motion.div>
          ))}
        </div>

        {filteredCards.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📭</div>
            <p className="text-gray-400 text-lg">No cards found</p>
          </div>
        )}
      </div>

      {/* Card Detail Modal */}
      {selectedCard && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedCard(null)}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-gray-800 rounded-2xl p-6 max-w-md w-full"
          >
            <div className="aspect-[2/3] mb-4">
              <Card card={selectedCard} />
            </div>

            <h2 className="text-2xl font-bold text-white mb-2">{selectedCard.name}</h2>
            <p className="text-gray-400 mb-4">{selectedCard.description}</p>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Type:</span>
                <span className="text-white font-bold">{selectedCard.type}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Rarity:</span>
                <span className="text-white font-bold">{selectedCard.rarity}</span>
              </div>
              {selectedCard.faction && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Faction:</span>
                  <span className="text-white font-bold">{selectedCard.faction}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Attack:</span>
                <span className="text-red-400 font-bold">⚔️ {selectedCard.attack}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Health:</span>
                <span className="text-green-400 font-bold">❤️ {selectedCard.health}</span>
              </div>
            </div>

            {selectedCard.abilities.length > 0 && (
              <div className="mb-4">
                <h3 className="text-yellow-400 font-bold mb-2">Abilities:</h3>
                {selectedCard.abilities.map((ability) => (
                  <div key={ability.id} className="bg-gray-700 rounded-lg p-3 mb-2">
                    <div className="text-white font-bold text-sm">{ability.name}</div>
                    <div className="text-gray-400 text-xs">{ability.description}</div>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => setSelectedCard(null)}
              className="w-full bg-yellow-400 text-black py-3 rounded-lg font-bold hover:bg-yellow-300 transition-colors"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

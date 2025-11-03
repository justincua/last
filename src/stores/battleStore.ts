import { create } from 'zustand'
import type { BattleCard, Card } from '../types/card'

type BattlePhase = 'deployment' | 'ability' | 'attack' | 'ended'

interface BattleState {
  // State
  playerCards: BattleCard[]
  enemyCards: BattleCard[]
  playerDeck: Card[]
  currentTurn: number
  phase: BattlePhase
  winner: 'player' | 'enemy' | 'draw' | null
  battleLog: string[]
  isProcessing: boolean

  // Actions
  initBattle: (playerDeck: Card[], enemyDeck: Card[]) => void
  deployCard: (card: Card, position: number) => void
  removeCardFromPosition: (position: number) => void
  startBattle: () => void
  executeAbilityPhase: () => void
  executeAttackPhase: () => void
  endBattle: (winner: 'player' | 'enemy' | 'draw') => void
  addLog: (message: string) => void
  reset: () => void
}

const cardToBattleCard = (card: Card, position: number): BattleCard => ({
  ...card,
  position,
  currentHealth: card.health,
  isAlive: true,
  hasAttacked: false,
})

export const useBattleStore = create<BattleState>((set, get) => ({
  // Initial state
  playerCards: [],
  enemyCards: [],
  playerDeck: [],
  currentTurn: 1,
  phase: 'deployment',
  winner: null,
  battleLog: [],
  isProcessing: false,

  initBattle: (playerDeck, enemyDeck) => {
    // Auto-deploy enemy cards
    const enemyBattleCards = enemyDeck.slice(0, 5).map((card, idx) => 
      cardToBattleCard(card, idx)
    )

    set({
      playerCards: [],
      enemyCards: enemyBattleCards,
      playerDeck,
      currentTurn: 1,
      phase: 'deployment',
      winner: null,
      battleLog: ['⚔️ Battle started! Deploy your cards.'],
      isProcessing: false,
    })
  },

  deployCard: (card, position) => {
    const { playerCards, playerDeck } = get()

    // Validate position is empty
    if (playerCards.some(c => c.position === position)) {
      console.error('Position already occupied')
      return
    }

    // Check if card is in deck
    if (!playerDeck.find(c => c.id === card.id)) {
      console.error('Card not in deck')
      return
    }

    const battleCard = cardToBattleCard(card, position)
    set({ 
      playerCards: [...playerCards, battleCard],
      playerDeck: playerDeck.filter(c => c.id !== card.id)
    })
    get().addLog(`Deployed ${card.name} to position ${position + 1}`)
  },

  removeCardFromPosition: (position) => {
    const { playerCards, playerDeck } = get()
    const card = playerCards.find(c => c.position === position)
    
    if (card) {
      set({
        playerCards: playerCards.filter(c => c.position !== position),
        playerDeck: [...playerDeck, card]
      })
    }
  },

  startBattle: () => {
    const { playerCards } = get()
    
    if (playerCards.length < 3) {
      get().addLog('❌ Deploy at least 3 cards to start!')
      return
    }

    set({ phase: 'ability', isProcessing: true })
    get().addLog('🎯 Battle begins!')
    
    setTimeout(() => {
      get().executeAbilityPhase()
    }, 1000)
  },

  executeAbilityPhase: () => {
    const { playerCards, enemyCards } = get()
    let updatedPlayerCards = [...playerCards]
    let updatedEnemyCards = [...enemyCards]

    get().addLog('✨ Ability Phase')

    // Sort all cards by speed
    const allCards = [
      ...updatedPlayerCards.map(c => ({ ...c, isPlayer: true })),
      ...updatedEnemyCards.map(c => ({ ...c, isPlayer: false }))
    ].sort((a, b) => (b.speed || 5) - (a.speed || 5))

    // Execute abilities
    allCards.forEach(card => {
      if (!card.isAlive) return

      card.abilities.forEach(ability => {
        switch (ability.effect.type) {
          case 'heal': {
            const healValue = ability.effect.value || 3
            if (card.isPlayer) {
              updatedPlayerCards = updatedPlayerCards.map(c => ({
                ...c,
                currentHealth: Math.min(c.currentHealth + healValue, c.maxHealth)
              }))
              get().addLog(`💚 ${card.name} healed allies for ${healValue} HP`)
            } else {
              updatedEnemyCards = updatedEnemyCards.map(c => ({
                ...c,
                currentHealth: Math.min(c.currentHealth + healValue, c.maxHealth)
              }))
            }
            break
          }

          case 'damage': {
            const damageValue = ability.effect.value || 3
            if (card.isPlayer && updatedEnemyCards.length > 0) {
              const targetIdx = Math.floor(Math.random() * updatedEnemyCards.length)
              updatedEnemyCards[targetIdx].currentHealth -= damageValue
              get().addLog(`⚡ ${card.name} dealt ${damageValue} damage`)
            } else if (!card.isPlayer && updatedPlayerCards.length > 0) {
              const targetIdx = Math.floor(Math.random() * updatedPlayerCards.length)
              updatedPlayerCards[targetIdx].currentHealth -= damageValue
            }
            break
          }

          case 'buff': {
            const buffValue = ability.effect.value || 1
            if (card.isPlayer) {
              const idx = updatedPlayerCards.findIndex(c => c.id === card.id)
              if (idx !== -1) {
                updatedPlayerCards[idx].attack += buffValue
                get().addLog(`💪 ${card.name} gained +${buffValue} ATK`)
              }
            }
            break
          }

          case 'viral': {
            const viralDamage = ability.effect.value || 2
            if (card.isPlayer) {
              updatedEnemyCards = updatedEnemyCards.map(c => ({
                ...c,
                currentHealth: c.currentHealth - viralDamage
              }))
              get().addLog(`🔥 ${card.name} spread ${viralDamage} damage to all enemies`)
            }
            break
          }
        }
      })
    })

    // Update alive status
    updatedPlayerCards = updatedPlayerCards.map(c => ({
      ...c,
      isAlive: c.currentHealth > 0
    }))
    updatedEnemyCards = updatedEnemyCards.map(c => ({
      ...c,
      isAlive: c.currentHealth > 0
    }))

    set({
      playerCards: updatedPlayerCards,
      enemyCards: updatedEnemyCards,
      phase: 'attack'
    })

    setTimeout(() => {
      get().executeAttackPhase()
    }, 2000)
  },

  executeAttackPhase: () => {
    const { playerCards, enemyCards, currentTurn } = get()
    
    get().addLog(`⚔️ Attack Phase - Turn ${currentTurn}`)

    let updatedPlayerCards = playerCards.filter(c => c.isAlive)
    let updatedEnemyCards = enemyCards.filter(c => c.isAlive)

    // Check win condition before attacks
    if (updatedPlayerCards.length === 0) {
      get().endBattle('enemy')
      return
    }
    if (updatedEnemyCards.length === 0) {
      get().endBattle('player')
      return
    }

    // Player cards attack
    updatedPlayerCards.forEach(card => {
      if (updatedEnemyCards.length === 0) return

      // Find target (prioritize front row)
      const frontRow = updatedEnemyCards.filter(c => c.position < 3 && c.isAlive)
      const target = frontRow.length > 0 
        ? frontRow[0] 
        : updatedEnemyCards.find(c => c.isAlive)

      if (target) {
        const damage = card.attack
        const targetIdx = updatedEnemyCards.findIndex(c => c.id === target.id)
        updatedEnemyCards[targetIdx].currentHealth -= damage
        updatedEnemyCards[targetIdx].isAlive = updatedEnemyCards[targetIdx].currentHealth > 0
        
        get().addLog(`🗡️ ${card.name} attacked for ${damage} damage`)
        
        if (!updatedEnemyCards[targetIdx].isAlive) {
          get().addLog(`💀 ${target.name} was defeated!`)
        }
      }
    })

    // Remove dead enemy cards
    updatedEnemyCards = updatedEnemyCards.filter(c => c.isAlive)

    // Check win condition after player attacks
    if (updatedEnemyCards.length === 0) {
      set({ playerCards: updatedPlayerCards, enemyCards: updatedEnemyCards })
      get().endBattle('player')
      return
    }

    // Enemy cards attack
    updatedEnemyCards.forEach(card => {
      if (updatedPlayerCards.length === 0) return

      const target = updatedPlayerCards[Math.floor(Math.random() * updatedPlayerCards.length)]
      if (target) {
        const damage = card.attack
        const targetIdx = updatedPlayerCards.findIndex(c => c.id === target.id)
        updatedPlayerCards[targetIdx].currentHealth -= damage
        updatedPlayerCards[targetIdx].isAlive = updatedPlayerCards[targetIdx].currentHealth > 0
        
        get().addLog(`🔴 ${card.name} attacked ${target.name} for ${damage} damage`)
        
        if (!updatedPlayerCards[targetIdx].isAlive) {
          get().addLog(`💀 ${target.name} was defeated!`)
        }
      }
    })

    // Remove dead player cards
    updatedPlayerCards = updatedPlayerCards.filter(c => c.isAlive)

    // Update state
    set({
      playerCards: updatedPlayerCards,
      enemyCards: updatedEnemyCards,
      currentTurn: currentTurn + 1,
      isProcessing: false
    })

    // Check win conditions
    if (updatedPlayerCards.length === 0) {
      get().endBattle('enemy')
      return
    }
    if (updatedEnemyCards.length === 0) {
      get().endBattle('player')
      return
    }

    // Check max turns (draw condition)
    if (currentTurn >= 10) {
      get().endBattle('draw')
      return
    }

    // Continue to next turn
    setTimeout(() => {
      set({ phase: 'ability', isProcessing: true })
      get().executeAbilityPhase()
    }, 3000)
  },

  endBattle: (winner) => {
    set({ phase: 'ended', winner, isProcessing: false })

    if (winner === 'player') {
      get().addLog('🎉 VICTORY! You won the battle!')
      get().addLog('💰 Earned: +50 $MWAR')
    } else if (winner === 'enemy') {
      get().addLog('💀 DEFEAT! Better luck next time!')
    } else {
      get().addLog('🤝 DRAW! The battle ended in a stalemate.')
    }
  },

  addLog: (message) => {
    set(state => ({ 
      battleLog: [...state.battleLog, message].slice(-20) // Keep last 20 messages
    }))
  },

  reset: () => {
    set({
      playerCards: [],
      enemyCards: [],
      playerDeck: [],
      currentTurn: 1,
      phase: 'deployment',
      winner: null,
      battleLog: [],
      isProcessing: false,
    })
  }
}))

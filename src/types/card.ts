export type CardType = 'TANK' | 'ASSASSIN' | 'SUPPORT' | 'LEGENDARY' | 'VIRAL' | 'UTILITY'
export type Rarity = 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY' | 'MYTHICAL'
export type Faction = 'DOGE' | 'PEPE' | 'WOJAK' | 'CHAD' | 'SHIBA' | 'MEME'

export interface Ability {
  id: string
  name: string
  description: string
  effect: {
    type: 'damage' | 'heal' | 'buff' | 'debuff' | 'taunt' | 'first_strike' | 'shield' | 'viral'
    value?: number
    target: 'self' | 'ally' | 'enemy' | 'all_allies' | 'all_enemies' | 'adjacent'
  }
}

export interface Card {
  id: string
  name: string
  type: CardType
  rarity: Rarity
  attack: number
  health: number
  maxHealth: number
  abilities: Ability[]
  faction?: Faction
  imageUrl: string
  description: string
  speed?: number
  position?: number
}

export interface BattleCard extends Card {
  position: number
  currentHealth: number
  isAlive: boolean
  hasAttacked: boolean
}

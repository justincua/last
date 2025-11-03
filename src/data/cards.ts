import type { Card } from '../types/card'

export const CARD_DATABASE: Card[] = [
  {
    id: '001',
    name: 'Doge Tank',
    type: 'TANK',
    rarity: 'COMMON',
    attack: 3,
    health: 15,
    maxHealth: 15,
    faction: 'DOGE',
    speed: 3,
    abilities: [
      {
        id: 'taunt-1',
        name: 'Taunt',
        description: 'Enemies must attack this card first',
        effect: { type: 'taunt', target: 'self' }
      }
    ],
    imageUrl: '/cards/doge-tank.png',
    description: 'Much defense. Very tank. Wow.'
  },
  {
    id: '002',
    name: 'Pepe Assassin',
    type: 'ASSASSIN',
    rarity: 'RARE',
    attack: 10,
    health: 5,
    maxHealth: 5,
    faction: 'PEPE',
    speed: 8,
    abilities: [
      {
        id: 'first-strike-1',
        name: 'First Strike',
        description: 'Attacks before enemy counterattack',
        effect: { type: 'first_strike', target: 'self' }
      }
    ],
    imageUrl: '/cards/pepe-assassin.png',
    description: 'Feels good to strike first, man.'
  },
  {
    id: '003',
    name: 'Wojak HODL',
    type: 'TANK',
    rarity: 'EPIC',
    attack: 4,
    health: 20,
    maxHealth: 20,
    faction: 'WOJAK',
    speed: 2,
    abilities: [
      {
        id: 'diamond-hands-1',
        name: 'Diamond Hands',
        description: '+1 ATK per turn survived',
        effect: { type: 'buff', value: 1, target: 'self' }
      }
    ],
    imageUrl: '/cards/wojak-hodl.png',
    description: 'Never selling. Diamond hands forever.'
  },
  {
    id: '004',
    name: 'Nurse Pepe',
    type: 'SUPPORT',
    rarity: 'RARE',
    attack: 4,
    health: 8,
    maxHealth: 8,
    faction: 'PEPE',
    speed: 5,
    abilities: [
      {
        id: 'heal-1',
        name: 'Healing Touch',
        description: 'Restore 3 HP to all allies',
        effect: { type: 'heal', value: 3, target: 'all_allies' }
      }
    ],
    imageUrl: '/cards/nurse-pepe.png',
    description: 'Healing the wounded degens.'
  },
  {
    id: '005',
    name: 'Elon Doge',
    type: 'LEGENDARY',
    rarity: 'LEGENDARY',
    attack: 12,
    health: 10,
    maxHealth: 10,
    faction: 'DOGE',
    speed: 7,
    abilities: [
      {
        id: 'moon-shot-1',
        name: 'Moon Shot',
        description: '50% chance to deal double damage',
        effect: { type: 'damage', value: 12, target: 'enemy' }
      }
    ],
    imageUrl: '/cards/elon-doge.png',
    description: 'To the moon! 🚀'
  },
  {
    id: '006',
    name: 'Bogdanoff Twins',
    type: 'LEGENDARY',
    rarity: 'MYTHICAL',
    attack: 8,
    health: 12,
    maxHealth: 12,
    faction: 'MEME',
    speed: 6,
    abilities: [
      {
        id: 'dump-it-1',
        name: 'Dump It',
        description: 'Swap positions of 2 enemy cards',
        effect: { type: 'debuff', target: 'all_enemies' }
      }
    ],
    imageUrl: '/cards/bogdanoff.png',
    description: 'He bought? Dump it.'
  },
  {
    id: '007',
    name: 'Shiba Moon',
    type: 'VIRAL',
    rarity: 'COMMON',
    attack: 6,
    health: 6,
    maxHealth: 6,
    faction: 'SHIBA',
    speed: 5,
    abilities: [
      {
        id: 'viral-1',
        name: 'Viral Spread',
        description: 'Deal 2 damage to adjacent enemies',
        effect: { type: 'viral', value: 2, target: 'adjacent' }
      }
    ],
    imageUrl: '/cards/shiba-moon.png',
    description: 'Spreading like wildfire.'
  },
  {
    id: '008',
    name: 'Stonks Guy',
    type: 'UTILITY',
    rarity: 'RARE',
    attack: 3,
    health: 5,
    maxHealth: 5,
    faction: 'MEME',
    speed: 4,
    abilities: [
      {
        id: 'gains-1',
        name: 'Stonks',
        description: 'Earn +20% $MWAR from this battle',
        effect: { type: 'buff', value: 20, target: 'self' }
      }
    ],
    imageUrl: '/cards/stonks-guy.png',
    description: 'Stonks only go up! 📈'
  },
  {
    id: '009',
    name: 'Gigachad',
    type: 'ASSASSIN',
    rarity: 'EPIC',
    attack: 11,
    health: 7,
    maxHealth: 7,
    faction: 'CHAD',
    speed: 7,
    abilities: [
      {
        id: 'chad-strike-1',
        name: 'Chad Strike',
        description: 'Ignore enemy shields',
        effect: { type: 'damage', value: 11, target: 'enemy' }
      }
    ],
    imageUrl: '/cards/gigachad.png',
    description: 'Average enjoyer of winning.'
  },
  {
    id: '010',
    name: 'Distracted Boyfriend',
    type: 'VIRAL',
    rarity: 'RARE',
    attack: 5,
    health: 5,
    maxHealth: 5,
    faction: 'MEME',
    speed: 6,
    abilities: [
      {
        id: 'distract-1',
        name: 'Distraction',
        description: 'Enemy attacks random card',
        effect: { type: 'debuff', target: 'enemy' }
      }
    ],
    imageUrl: '/cards/distracted-bf.png',
    description: 'Looking at other cards...'
  },
  {
    id: '011',
    name: 'Smol Doge',
    type: 'UTILITY',
    rarity: 'COMMON',
    attack: 2,
    health: 4,
    maxHealth: 4,
    faction: 'DOGE',
    speed: 7,
    abilities: [],
    imageUrl: '/cards/smol-doge.png',
    description: 'Smol but mighty.'
  },
  {
    id: '012',
    name: 'Angry Pepe',
    type: 'ASSASSIN',
    rarity: 'COMMON',
    attack: 7,
    health: 4,
    maxHealth: 4,
    faction: 'PEPE',
    speed: 6,
    abilities: [],
    imageUrl: '/cards/angry-pepe.png',
    description: 'REEEEEEE!'
  },
  {
    id: '013',
    name: 'Crying Wojak',
    type: 'SUPPORT',
    rarity: 'COMMON',
    attack: 2,
    health: 6,
    maxHealth: 6,
    faction: 'WOJAK',
    speed: 3,
    abilities: [
      {
        id: 'sympathy-1',
        name: 'Sympathy',
        description: 'Heal 2 HP to lowest health ally',
        effect: { type: 'heal', value: 2, target: 'ally' }
      }
    ],
    imageUrl: '/cards/crying-wojak.png',
    description: 'Why did I buy the top?'
  },
  {
    id: '014',
    name: 'Based Chad',
    type: 'TANK',
    rarity: 'RARE',
    attack: 5,
    health: 12,
    maxHealth: 12,
    faction: 'CHAD',
    speed: 4,
    abilities: [
      {
        id: 'based-1',
        name: 'Based',
        description: 'Reduce incoming damage by 1',
        effect: { type: 'shield', value: 1, target: 'self' }
      }
    ],
    imageUrl: '/cards/based-chad.png',
    description: 'Absolutely based.'
  },
  {
    id: '015',
    name: 'Rocket Shiba',
    type: 'VIRAL',
    rarity: 'EPIC',
    attack: 8,
    health: 6,
    maxHealth: 6,
    faction: 'SHIBA',
    speed: 8,
    abilities: [
      {
        id: 'rocket-1',
        name: 'To The Moon',
        description: 'Deal 3 damage to all enemies',
        effect: { type: 'damage', value: 3, target: 'all_enemies' }
      }
    ],
    imageUrl: '/cards/rocket-shiba.png',
    description: '🚀🌙'
  }
]

export function getRandomCards(count: number, rarityBoost: number = 0): Card[] {
  const cards: Card[] = []
  
  for (let i = 0; i < count; i++) {
    const roll = Math.random() * 100 + rarityBoost
    let rarity: Card['rarity']
    
    if (roll >= 99) rarity = 'MYTHICAL'
    else if (roll >= 95) rarity = 'LEGENDARY'
    else if (roll >= 85) rarity = 'EPIC'
    else if (roll >= 60) rarity = 'RARE'
    else rarity = 'COMMON'
    
    const availableCards = CARD_DATABASE.filter(c => c.rarity === rarity)
    if (availableCards.length > 0) {
      const randomCard = availableCards[Math.floor(Math.random() * availableCards.length)]
      cards.push({ ...randomCard, id: `${randomCard.id}-${Date.now()}-${i}` })
    }
  }
  
  return cards
}

export function getCardById(id: string): Card | undefined {
  return CARD_DATABASE.find(card => card.id === id)
}

export function getCardsByRarity(rarity: Card['rarity']): Card[] {
  return CARD_DATABASE.filter(card => card.rarity === rarity)
}

export function getCardsByType(type: Card['type']): Card[] {
  return CARD_DATABASE.filter(card => card.type === type)
}

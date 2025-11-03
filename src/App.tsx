import { useState } from 'react'
import { BattleArena } from './components/BattleArena'
import { MainMenu } from './components/MainMenu'
import { PackOpening } from './components/PackOpening'
import { CardCollection } from './components/CardCollection'
import type { Card } from './types/card'

type GameScreen = 'menu' | 'battle' | 'collection' | 'pack-opening'

function App() {
  const [currentScreen, setCurrentScreen] = useState<GameScreen>('menu')
  const [openedCards, setOpenedCards] = useState<Card[]>([])

  const handlePackOpen = (cards: Card[]) => {
    setOpenedCards(cards)
    setCurrentScreen('pack-opening')
  }

  const handlePackOpeningComplete = () => {
    setCurrentScreen('collection')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      {currentScreen === 'menu' && (
        <MainMenu
          onStartBattle={() => setCurrentScreen('battle')}
          onOpenCollection={() => setCurrentScreen('collection')}
          onOpenPack={handlePackOpen}
        />
      )}

      {currentScreen === 'battle' && (
        <BattleArena onExit={() => setCurrentScreen('menu')} />
      )}

      {currentScreen === 'collection' && (
        <CardCollection onBack={() => setCurrentScreen('menu')} />
      )}

      {currentScreen === 'pack-opening' && openedCards.length > 0 && (
        <PackOpening
          cards={openedCards}
          onComplete={handlePackOpeningComplete}
        />
      )}
    </div>
  )
}

export default App

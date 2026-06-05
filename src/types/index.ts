export type CardStatus = 'unknown' | 'known' | 'skipped'

export interface Deck {
  id: string
  name: string
  description?: string
  coverColor: string
  createdAt: number
  updatedAt: number
  cardIds: string[]
}

export interface Card {
  id: string
  deckId: string
  question: string
  answer: string
  createdAt: number
  updatedAt: number
}

export interface StudyRecord {
  cardId: string
  deckId: string
  lastStudiedAt: number
  status: CardStatus
  reviewCount: number
}

export interface StudySession {
  deckId: string
  deckName: string
  cardQueue: string[]
  currentIndex: number
  initialCount: number
  results: Record<string, CardStatus>
  startedAt: number
}

export interface AppSettings {
  autoNext: boolean
  mustFlipBeforeAnswer: boolean
}

export interface DeckStats {
  total: number
  known: number
  unknown: number
}

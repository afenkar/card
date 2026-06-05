import type { AppSettings, Card, Deck, StudyRecord } from '@/types'

const KEYS = {
  decks: 'card_app_decks',
  cards: 'card_app_cards',
  studyRecords: 'card_app_study_records',
  settings: 'card_app_settings',
} as const

const DEFAULT_SETTINGS: AppSettings = {
  autoNext: true,
  mustFlipBeforeAnswer: true,
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = uni.getStorageSync(key)
    if (raw === '' || raw === undefined || raw === null) {
      return fallback
    }
    return raw as T
  } catch {
    return fallback
  }
}

function write<T>(key: string, value: T): void {
  uni.setStorageSync(key, value)
}

export function loadDecks(): Deck[] {
  return read<Deck[]>(KEYS.decks, [])
}

export function saveDecks(decks: Deck[]): void {
  write(KEYS.decks, decks)
}

export function loadCards(): Card[] {
  return read<Card[]>(KEYS.cards, [])
}

export function saveCards(cards: Card[]): void {
  write(KEYS.cards, cards)
}

export function loadStudyRecords(): StudyRecord[] {
  return read<StudyRecord[]>(KEYS.studyRecords, [])
}

export function saveStudyRecords(records: StudyRecord[]): void {
  write(KEYS.studyRecords, records)
}

export function loadSettings(): AppSettings {
  return { ...DEFAULT_SETTINGS, ...read<Partial<AppSettings>>(KEYS.settings, {}) }
}

export function saveSettings(settings: AppSettings): void {
  write(KEYS.settings, settings)
}

export const DECK_COLORS = [
  '#6366f1',
  '#8b5cf6',
  '#ec4899',
  '#f43f5e',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#14b8a6',
  '#0ea5e9',
  '#64748b',
]

import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { Deck, DeckStats } from '@/types'
import { createId } from '@/utils/id'
import { DECK_COLORS, loadCards, loadDecks, saveCards, saveDecks } from '@/utils/storage'

export const useDeckStore = defineStore('deck', () => {
  const decks = ref<Deck[]>([])

  function load() {
    decks.value = loadDecks()
  }

  function persist() {
    saveDecks(decks.value)
  }

  function getDeckById(id: string) {
    return decks.value.find((deck) => deck.id === id)
  }

  function createDeck(payload: { name: string; description?: string; coverColor?: string }) {
    const now = Date.now()
    const deck: Deck = {
      id: createId(),
      name: payload.name.trim(),
      description: payload.description?.trim() || '',
      coverColor: payload.coverColor || DECK_COLORS[decks.value.length % DECK_COLORS.length],
      createdAt: now,
      updatedAt: now,
      cardIds: [],
    }
    decks.value.unshift(deck)
    persist()
    return deck
  }

  function updateDeck(id: string, payload: { name?: string; description?: string; coverColor?: string }) {
    const deck = getDeckById(id)
    if (!deck) return
    if (payload.name !== undefined) deck.name = payload.name.trim()
    if (payload.description !== undefined) deck.description = payload.description.trim()
    if (payload.coverColor !== undefined) deck.coverColor = payload.coverColor
    deck.updatedAt = Date.now()
    persist()
  }

  function deleteDeck(id: string) {
    const cards = loadCards().filter((card) => card.deckId !== id)
    saveCards(cards)
    decks.value = decks.value.filter((deck) => deck.id !== id)
    persist()
  }

  function addCardToDeck(deckId: string, cardId: string) {
    const deck = getDeckById(deckId)
    if (!deck) return
    if (!deck.cardIds.includes(cardId)) {
      deck.cardIds.push(cardId)
      deck.updatedAt = Date.now()
      persist()
    }
  }

  function removeCardFromDeck(deckId: string, cardId: string) {
    const deck = getDeckById(deckId)
    if (!deck) return
    deck.cardIds = deck.cardIds.filter((id) => id !== cardId)
    deck.updatedAt = Date.now()
    persist()
  }

  function getDeckStats(deckId: string, records: { cardId: string; status: string }[]): DeckStats {
    const deck = getDeckById(deckId)
    const total = deck?.cardIds.length ?? 0
    const deckRecords = records.filter((record) => deck?.cardIds.includes(record.cardId))
    const known = deckRecords.filter((record) => record.status === 'known').length
    const unknown = deckRecords.filter((record) => record.status === 'unknown').length
    return { total, known, unknown }
  }

  const sortedDecks = computed(() =>
    [...decks.value].sort((a, b) => b.updatedAt - a.updatedAt),
  )

  return {
    decks,
    sortedDecks,
    load,
    getDeckById,
    createDeck,
    updateDeck,
    deleteDeck,
    addCardToDeck,
    removeCardFromDeck,
    getDeckStats,
  }
})

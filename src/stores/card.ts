import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Card } from '@/types'
import { createId } from '@/utils/id'
import { loadCards, saveCards } from '@/utils/storage'
import { useDeckStore } from './deck'

export const useCardStore = defineStore('card', () => {
  const cards = ref<Card[]>([])

  function load() {
    cards.value = loadCards()
  }

  function persist() {
    saveCards(cards.value)
  }

  function getCardById(id: string) {
    return cards.value.find((card) => card.id === id)
  }

  function getCardsByDeckId(deckId: string) {
    const deckStore = useDeckStore()
    const deck = deckStore.getDeckById(deckId)
    if (!deck) return []
    return deck.cardIds
      .map((id) => getCardById(id))
      .filter((card): card is Card => !!card)
  }

  function createCard(payload: { deckId: string; question: string; answer: string }) {
    const now = Date.now()
    const card: Card = {
      id: createId(),
      deckId: payload.deckId,
      question: payload.question.trim(),
      answer: payload.answer.trim(),
      createdAt: now,
      updatedAt: now,
    }
    cards.value.push(card)
    persist()
    useDeckStore().addCardToDeck(payload.deckId, card.id)
    return card
  }

  function updateCard(id: string, payload: { question?: string; answer?: string }) {
    const card = getCardById(id)
    if (!card) return
    if (payload.question !== undefined) card.question = payload.question.trim()
    if (payload.answer !== undefined) card.answer = payload.answer.trim()
    card.updatedAt = Date.now()
    persist()
  }

  function deleteCard(id: string) {
    const card = getCardById(id)
    if (!card) return
    useDeckStore().removeCardFromDeck(card.deckId, id)
    cards.value = cards.value.filter((item) => item.id !== id)
    persist()
  }

  function deleteCardsByDeckId(deckId: string) {
    cards.value = cards.value.filter((card) => card.deckId !== deckId)
    persist()
  }

  return {
    cards,
    load,
    getCardById,
    getCardsByDeckId,
    createCard,
    updateCard,
    deleteCard,
    deleteCardsByDeckId,
  }
})

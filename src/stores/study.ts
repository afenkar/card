import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { CardStatus, StudyRecord, StudySession } from '@/types'
import { loadStudyRecords, saveStudyRecords } from '@/utils/storage'
import { useCardStore } from './card'
import { useDeckStore } from './deck'

export const useStudyStore = defineStore('study', () => {
  const records = ref<StudyRecord[]>([])
  const session = ref<StudySession | null>(null)
  const flipped = ref(false)

  function load() {
    records.value = loadStudyRecords()
  }

  function persistRecords() {
    saveStudyRecords(records.value)
  }

  function getLatestRecord(cardId: string) {
    return records.value
      .filter((record) => record.cardId === cardId)
      .sort((a, b) => b.lastStudiedAt - a.lastStudiedAt)[0]
  }

  function getLastStudiedDeckId() {
    const latest = [...records.value].sort((a, b) => b.lastStudiedAt - a.lastStudiedAt)[0]
    return latest?.deckId ?? ''
  }

  const currentCard = computed(() => {
    if (!session.value) return null
    const cardId = session.value.cardQueue[session.value.currentIndex]
    if (!cardId) return null
    return useCardStore().getCardById(cardId) ?? null
  })

  const isFinished = computed(() => {
    if (!session.value) return false
    return session.value.currentIndex >= session.value.cardQueue.length
  })

  const progressText = computed(() => {
    if (!session.value) return '0 / 0'
    const current = Math.min(session.value.currentIndex + 1, session.value.cardQueue.length)
    return `${current} / ${session.value.cardQueue.length}`
  })

  const sessionStats = computed(() => {
    if (!session.value) {
      return { known: 0, unknown: 0, skipped: 0, total: 0 }
    }
    const values = Object.values(session.value.results)
    return {
      known: values.filter((item) => item === 'known').length,
      unknown: values.filter((item) => item === 'unknown').length,
      skipped: values.filter((item) => item === 'skipped').length,
      total: session.value.initialCount,
    }
  })

  function startSession(deckId: string) {
    const deckStore = useDeckStore()
    const deck = deckStore.getDeckById(deckId)
    if (!deck || deck.cardIds.length === 0) {
      return false
    }

    session.value = {
      deckId,
      deckName: deck.name,
      cardQueue: [...deck.cardIds],
      currentIndex: 0,
      initialCount: deck.cardIds.length,
      results: {},
      startedAt: Date.now(),
    }
    flipped.value = false
    return true
  }

  function setFlipped(value: boolean) {
    flipped.value = value
  }

  function saveRecord(cardId: string, deckId: string, status: CardStatus) {
    const now = Date.now()
    const existing = records.value.find((record) => record.cardId === cardId && record.deckId === deckId)
    if (existing) {
      existing.lastStudiedAt = now
      existing.status = status
      existing.reviewCount += 1
    } else {
      records.value.push({
        cardId,
        deckId,
        lastStudiedAt: now,
        status,
        reviewCount: 1,
      })
    }
    persistRecords()
  }

  function answer(status: CardStatus) {
    if (!session.value || isFinished.value) return

    const cardId = session.value.cardQueue[session.value.currentIndex]
    if (!cardId) return

    session.value.results[cardId] = status
    saveRecord(cardId, session.value.deckId, status)

    if (status === 'unknown') {
      session.value.cardQueue.push(cardId)
    }

    session.value.currentIndex += 1
    flipped.value = false
  }

  function resetSession() {
    session.value = null
    flipped.value = false
  }

  return {
    records,
    session,
    flipped,
    currentCard,
    isFinished,
    progressText,
    sessionStats,
    load,
    getLatestRecord,
    getLastStudiedDeckId,
    startSession,
    setFlipped,
    answer,
    resetSession,
  }
})

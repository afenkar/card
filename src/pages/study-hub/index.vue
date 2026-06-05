<template>
  <view class="page">
    <view v-if="deckStore.sortedDecks.length" class="list">
      <view
        v-for="deck in deckStore.sortedDecks"
        :key="deck.id"
        class="study-item"
      >
        <view class="study-info">
          <view class="color-dot" :style="{ background: deck.coverColor }" />
          <view class="study-text">
            <text class="study-name">{{ deck.name }}</text>
            <text class="study-meta">{{ deck.cardIds.length }} 张卡片</text>
          </view>
        </view>
        <button
          class="start-btn"
          :disabled="deck.cardIds.length === 0"
          @click="startStudy(deck.id)"
        >
          开始学习
        </button>
      </view>
    </view>
    <EmptyState
      v-else
      icon="🎯"
      title="暂无可学习的卡组"
      description="请先在「卡组」页创建一个卡组并添加卡片"
      button-text="去创建卡组"
      @action="goDecks"
    />

    <view v-if="lastDeck" class="recent-card" @click="startStudy(lastDeck.id)">
      <text class="recent-label">继续上次学习</text>
      <text class="recent-name">{{ lastDeck.name }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import EmptyState from '@/components/EmptyState/EmptyState.vue'
import { useCardStore } from '@/stores/card'
import { useDeckStore } from '@/stores/deck'
import { useStudyStore } from '@/stores/study'

const deckStore = useDeckStore()
const cardStore = useCardStore()
const studyStore = useStudyStore()

onShow(() => {
  deckStore.load()
  cardStore.load()
  studyStore.load()
})

const lastDeck = computed(() => {
  const deckId = studyStore.getLastStudiedDeckId()
  if (!deckId) return null
  const deck = deckStore.getDeckById(deckId)
  if (!deck || deck.cardIds.length === 0) return null
  return deck
})

function startStudy(deckId: string) {
  const ok = studyStore.startSession(deckId)
  if (!ok) {
    uni.showToast({ title: '该卡组暂无卡片', icon: 'none' })
    return
  }
  uni.navigateTo({ url: `/pages/study/index?deckId=${deckId}` })
}

function goDecks() {
  uni.switchTab({ url: '/pages/decks/index' })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f3f4f6;
  padding: 24rpx;
  box-sizing: border-box;
}

.list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.study-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border-radius: 24rpx;
  padding: 28rpx;
  box-shadow: 0 8rpx 24rpx rgba(15, 23, 42, 0.06);
}

.study-info {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
}

.color-dot {
  width: 16rpx;
  height: 16rpx;
  border-radius: 50%;
  margin-right: 20rpx;
  flex-shrink: 0;
}

.study-text {
  min-width: 0;
}

.study-name {
  display: block;
  font-size: 30rpx;
  color: #111827;
  font-weight: 600;
  margin-bottom: 6rpx;
}

.study-meta {
  font-size: 24rpx;
  color: #9ca3af;
}

.start-btn {
  margin: 0;
  padding: 0 28rpx;
  height: 64rpx;
  line-height: 64rpx;
  background: #6366f1;
  color: #fff;
  font-size: 26rpx;
  border-radius: 999rpx;
  flex-shrink: 0;
}

.start-btn::after {
  border: none;
}

.start-btn[disabled] {
  background: #e5e7eb;
  color: #9ca3af;
}

.recent-card {
  margin-top: 32rpx;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border-radius: 24rpx;
  padding: 32rpx;
  color: #fff;
}

.recent-label {
  display: block;
  font-size: 24rpx;
  opacity: 0.85;
  margin-bottom: 8rpx;
}

.recent-name {
  font-size: 34rpx;
  font-weight: 600;
}
</style>

<template>
  <view class="page">
    <view v-if="deckStore.sortedDecks.length" class="list">
      <DeckCard
        v-for="deck in deckStore.sortedDecks"
        :key="deck.id"
        :deck="deck"
        :card-count="deck.cardIds.length"
        :known-count="getKnownCount(deck.id)"
        @click="goDetail(deck.id)"
      />
    </view>
    <EmptyState
      v-else
      icon="📚"
      title="还没有卡组"
      description="创建第一个卡组，开始你的问答练习吧"
      button-text="新建卡组"
      @action="goCreate"
    />

    <view class="fab" @click="goCreate">
      <text class="fab-text">+</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onShow } from '@dcloudio/uni-app'
import DeckCard from '@/components/DeckCard/DeckCard.vue'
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

function getKnownCount(deckId: string) {
  const deck = deckStore.getDeckById(deckId)
  if (!deck) return 0
  return deck.cardIds.filter((cardId) => {
    const record = studyStore.getLatestRecord(cardId)
    return record?.status === 'known'
  }).length
}

function goDetail(deckId: string) {
  uni.navigateTo({ url: `/pages/deck-detail/index?deckId=${deckId}` })
}

function goCreate() {
  uni.navigateTo({ url: '/pages/deck-edit/index' })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f3f4f6;
  padding: 24rpx 24rpx 160rpx;
  box-sizing: border-box;
}

.list {
  padding-top: 8rpx;
}

.fab {
  position: fixed;
  right: 40rpx;
  bottom: calc(120rpx + env(safe-area-inset-bottom));
  width: 104rpx;
  height: 104rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 12rpx 32rpx rgba(99, 102, 241, 0.35);
}

.fab-text {
  color: #fff;
  font-size: 56rpx;
  line-height: 1;
  margin-top: -4rpx;
}
</style>

<template>
  <view class="page">
    <view v-if="deck" class="header">
      <view class="header-top">
        <view class="title-wrap">
          <view class="color-bar" :style="{ background: deck.coverColor }" />
          <view>
            <text class="title">{{ deck.name }}</text>
            <text v-if="deck.description" class="desc">{{ deck.description }}</text>
          </view>
        </view>
        <text class="edit-link" @click="goEditDeck">编辑</text>
      </view>
      <view class="header-actions">
        <button class="primary-btn" :disabled="cards.length === 0" @click="startStudy">
          开始学习
        </button>
        <button class="ghost-btn" @click="goAddCard">添加卡片</button>
      </view>
    </view>

    <view v-if="cards.length" class="card-list">
      <view
        v-for="(card, index) in cards"
        :key="card.id"
        class="card-item"
        @click="goEditCard(card.id)"
      >
        <text class="card-index">{{ index + 1 }}</text>
        <view class="card-content">
          <text class="card-question">{{ card.question }}</text>
          <text class="card-answer">{{ card.answer }}</text>
        </view>
        <text class="card-delete" @click.stop="removeCard(card.id)">删除</text>
      </view>
    </view>

    <EmptyState
      v-else
      icon="🃏"
      title="还没有卡片"
      description="添加问答卡片后即可开始学习"
      button-text="添加第一张卡片"
      @action="goAddCard"
    />
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import EmptyState from '@/components/EmptyState/EmptyState.vue'
import { useCardStore } from '@/stores/card'
import { useDeckStore } from '@/stores/deck'
import { useStudyStore } from '@/stores/study'

const deckStore = useDeckStore()
const cardStore = useCardStore()
const studyStore = useStudyStore()

const deckId = ref('')

onLoad((query) => {
  deckId.value = String(query?.deckId || '')
})

onShow(() => {
  deckStore.load()
  cardStore.load()
})

const deck = computed(() => deckStore.getDeckById(deckId.value))
const cards = computed(() => cardStore.getCardsByDeckId(deckId.value))

function goEditDeck() {
  uni.navigateTo({ url: `/pages/deck-edit/index?deckId=${deckId.value}` })
}

function goAddCard() {
  uni.navigateTo({ url: `/pages/card-edit/index?deckId=${deckId.value}` })
}

function goEditCard(cardId: string) {
  uni.navigateTo({ url: `/pages/card-edit/index?deckId=${deckId.value}&cardId=${cardId}` })
}

function startStudy() {
  const ok = studyStore.startSession(deckId.value)
  if (!ok) {
    uni.showToast({ title: '暂无卡片', icon: 'none' })
    return
  }
  uni.navigateTo({ url: `/pages/study/index?deckId=${deckId.value}` })
}

function removeCard(cardId: string) {
  uni.showModal({
    title: '确认删除',
    content: '删除后无法恢复',
    success: (res) => {
      if (res.confirm) {
        cardStore.deleteCard(cardId)
        uni.showToast({ title: '已删除', icon: 'none' })
      }
    },
  })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f3f4f6;
  padding-bottom: 40rpx;
}

.header {
  background: #fff;
  padding: 32rpx 28rpx;
  margin-bottom: 24rpx;
}

.header-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 28rpx;
}

.title-wrap {
  display: flex;
  align-items: flex-start;
  flex: 1;
}

.color-bar {
  width: 8rpx;
  height: 72rpx;
  border-radius: 999rpx;
  margin-right: 20rpx;
  margin-top: 6rpx;
}

.title {
  display: block;
  font-size: 40rpx;
  color: #111827;
  font-weight: 700;
  margin-bottom: 8rpx;
}

.desc {
  font-size: 26rpx;
  color: #6b7280;
}

.edit-link {
  font-size: 28rpx;
  color: #6366f1;
  padding: 8rpx;
}

.header-actions {
  display: flex;
  gap: 16rpx;
}

.primary-btn,
.ghost-btn {
  flex: 1;
  height: 80rpx;
  line-height: 80rpx;
  border-radius: 20rpx;
  font-size: 28rpx;
  margin: 0;
}

.primary-btn {
  background: #6366f1;
  color: #fff;
}

.ghost-btn {
  background: #f3f4f6;
  color: #374151;
}

.primary-btn::after,
.ghost-btn::after {
  border: none;
}

.primary-btn[disabled] {
  background: #e5e7eb;
  color: #9ca3af;
}

.card-list {
  padding: 0 24rpx;
}

.card-item {
  display: flex;
  align-items: flex-start;
  background: #fff;
  border-radius: 20rpx;
  padding: 24rpx;
  margin-bottom: 16rpx;
}

.card-index {
  width: 48rpx;
  height: 48rpx;
  line-height: 48rpx;
  text-align: center;
  background: #eef2ff;
  color: #6366f1;
  border-radius: 12rpx;
  font-size: 24rpx;
  margin-right: 20rpx;
  flex-shrink: 0;
}

.card-content {
  flex: 1;
  min-width: 0;
}

.card-question {
  display: block;
  font-size: 28rpx;
  color: #111827;
  font-weight: 600;
  margin-bottom: 8rpx;
}

.card-answer {
  display: block;
  font-size: 26rpx;
  color: #6b7280;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card-delete {
  font-size: 24rpx;
  color: #ef4444;
  padding: 8rpx;
  flex-shrink: 0;
}
</style>

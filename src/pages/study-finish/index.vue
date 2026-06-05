<template>
  <view class="page">
    <view class="hero">
      <text class="hero-icon">🎉</text>
      <text class="hero-title">本轮学习完成</text>
      <text class="hero-subtitle">{{ deckName }}</text>
    </view>

    <view class="stats-card">
      <view class="stat-row">
        <text class="stat-label">会了</text>
        <text class="stat-value known">{{ stats.known }}</text>
      </view>
      <view class="stat-row">
        <text class="stat-label">不会</text>
        <text class="stat-value unknown">{{ stats.unknown }}</text>
      </view>
      <view class="stat-row">
        <text class="stat-label">跳过</text>
        <text class="stat-value skipped">{{ stats.skipped }}</text>
      </view>
      <view class="stat-row">
        <text class="stat-label">初始题量</text>
        <text class="stat-value">{{ stats.total }}</text>
      </view>
    </view>

    <view class="actions">
      <button class="primary-btn" @click="restart">再学一遍</button>
      <button class="ghost-btn" @click="goDecks">返回卡组</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useDeckStore } from '@/stores/deck'
import { useStudyStore } from '@/stores/study'

const deckStore = useDeckStore()
const studyStore = useStudyStore()

const deckId = ref('')

onLoad((query) => {
  deckStore.load()
  deckId.value = String(query?.deckId || '')
})

const deckName = computed(() => {
  return studyStore.session?.deckName || deckStore.getDeckById(deckId.value)?.name || '卡组'
})

const stats = computed(() => studyStore.sessionStats)

function restart() {
  studyStore.startSession(deckId.value)
  uni.redirectTo({ url: `/pages/study/index?deckId=${deckId.value}` })
}

function goDecks() {
  studyStore.resetSession()
  uni.switchTab({ url: '/pages/decks/index' })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f3f4f6;
  padding: 48rpx 32rpx;
  box-sizing: border-box;
}

.hero {
  text-align: center;
  margin-bottom: 48rpx;
  padding-top: 40rpx;
}

.hero-icon {
  display: block;
  font-size: 96rpx;
  margin-bottom: 24rpx;
}

.hero-title {
  display: block;
  font-size: 44rpx;
  color: #111827;
  font-weight: 700;
  margin-bottom: 12rpx;
}

.hero-subtitle {
  font-size: 28rpx;
  color: #6b7280;
}

.stats-card {
  background: #fff;
  border-radius: 24rpx;
  padding: 12rpx 28rpx;
  margin-bottom: 48rpx;
}

.stat-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 28rpx 0;
  border-bottom: 1rpx solid #f3f4f6;
}

.stat-row:last-child {
  border-bottom: none;
}

.stat-label {
  font-size: 28rpx;
  color: #6b7280;
}

.stat-value {
  font-size: 36rpx;
  color: #111827;
  font-weight: 700;
}

.stat-value.known {
  color: #10b981;
}

.stat-value.unknown {
  color: #ef4444;
}

.stat-value.skipped {
  color: #9ca3af;
}

.actions {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.primary-btn,
.ghost-btn {
  height: 88rpx;
  line-height: 88rpx;
  border-radius: 20rpx;
  font-size: 30rpx;
  margin: 0;
}

.primary-btn {
  background: #6366f1;
  color: #fff;
}

.ghost-btn {
  background: #fff;
  color: #374151;
}

.primary-btn::after,
.ghost-btn::after {
  border: none;
}
</style>

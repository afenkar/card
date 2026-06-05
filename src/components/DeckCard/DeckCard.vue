<template>
  <view class="deck-card" @click="$emit('click')">
    <view class="deck-color" :style="{ background: deck.coverColor }" />
    <view class="deck-body">
      <text class="deck-name">{{ deck.name }}</text>
      <text v-if="deck.description" class="deck-desc">{{ deck.description }}</text>
      <view class="deck-meta">
        <text class="deck-count">{{ cardCount }} 张卡片</text>
        <text v-if="cardCount > 0" class="deck-progress">掌握 {{ knownCount }}/{{ cardCount }}</text>
      </view>
    </view>
    <text class="deck-arrow">›</text>
  </view>
</template>

<script setup lang="ts">
import type { Deck } from '@/types'

defineProps<{
  deck: Deck
  cardCount: number
  knownCount: number
}>()

defineEmits<{
  click: []
}>()
</script>

<style scoped>
.deck-card {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 24rpx;
  padding: 28rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 8rpx 24rpx rgba(15, 23, 42, 0.06);
}

.deck-color {
  width: 12rpx;
  height: 88rpx;
  border-radius: 999rpx;
  margin-right: 24rpx;
  flex-shrink: 0;
}

.deck-body {
  flex: 1;
  min-width: 0;
}

.deck-name {
  display: block;
  font-size: 32rpx;
  color: #111827;
  font-weight: 600;
  margin-bottom: 8rpx;
}

.deck-desc {
  display: block;
  font-size: 24rpx;
  color: #6b7280;
  margin-bottom: 12rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.deck-meta {
  display: flex;
  gap: 16rpx;
  flex-wrap: wrap;
}

.deck-count,
.deck-progress {
  font-size: 22rpx;
  color: #9ca3af;
}

.deck-arrow {
  font-size: 40rpx;
  color: #d1d5db;
  margin-left: 12rpx;
}
</style>

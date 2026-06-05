<template>
  <view class="action-bar">
    <button
      class="action-btn unknown"
      :class="{ disabled: !enabled }"
      :disabled="!enabled"
      @click="handleClick('unknown')"
    >
      不会
    </button>
    <button
      class="action-btn skip"
      :class="{ disabled: !enabled }"
      :disabled="!enabled"
      @click="handleClick('skipped')"
    >
      跳过
    </button>
    <button
      class="action-btn known"
      :class="{ disabled: !enabled }"
      :disabled="!enabled"
      @click="handleClick('known')"
    >
      会了
    </button>
  </view>
</template>

<script setup lang="ts">
import type { CardStatus } from '@/types'

defineProps<{
  enabled: boolean
}>()

const emit = defineEmits<{
  answer: [status: CardStatus]
}>()

function handleClick(status: CardStatus) {
  emit('answer', status)
}
</script>

<style scoped>
.action-bar {
  display: flex;
  gap: 16rpx;
  padding: 24rpx 32rpx calc(24rpx + env(safe-area-inset-bottom));
  background: #fff;
  box-shadow: 0 -4rpx 20rpx rgba(15, 23, 42, 0.06);
}

.action-btn {
  flex: 1;
  height: 88rpx;
  line-height: 88rpx;
  border-radius: 20rpx;
  font-size: 28rpx;
  font-weight: 600;
  border: none;
}

.action-btn::after {
  border: none;
}

.action-btn.unknown {
  background: #fef2f2;
  color: #ef4444;
}

.action-btn.skip {
  background: #f3f4f6;
  color: #6b7280;
}

.action-btn.known {
  background: #ecfdf5;
  color: #10b981;
}

.action-btn.disabled {
  opacity: 0.45;
}
</style>

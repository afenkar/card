<template>
  <view class="flip-card" @click="handleFlip">
    <view class="flip-inner" :class="{ flipped: modelValue }">
      <view class="flip-face front">
        <text class="face-label">问题</text>
        <text class="face-content">{{ question }}</text>
        <text class="face-hint">点击翻转查看答案</text>
      </view>
      <view class="flip-face back">
        <text class="face-label">答案</text>
        <text class="face-content">{{ answer }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
const props = defineProps<{
  question: string
  answer: string
  modelValue: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  flip: []
}>()

function handleFlip() {
  const next = !props.modelValue
  emit('update:modelValue', next)
  if (next) {
    emit('flip')
  }
}
</script>

<style scoped>
.flip-card {
  width: 100%;
  height: 680rpx;
  perspective: 1200rpx;
}

.flip-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  -webkit-transform-style: preserve-3d;
  transition: transform 0.45s cubic-bezier(0.4, 0, 0.2, 1);
  -webkit-transition: -webkit-transform 0.45s cubic-bezier(0.4, 0, 0.2, 1);
}

.flip-inner.flipped {
  transform: rotateY(180deg);
  -webkit-transform: rotateY(180deg);
}

.flip-face {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48rpx;
  border-radius: 32rpx;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  box-shadow: 0 16rpx 48rpx rgba(99, 102, 241, 0.12);
}

.flip-face.front {
  background: #fff;
  border: 2rpx solid #eef2ff;
}

.flip-face.back {
  background: linear-gradient(145deg, #eef2ff, #f5f3ff);
  transform: rotateY(180deg);
  -webkit-transform: rotateY(180deg);
}

.face-label {
  font-size: 24rpx;
  color: #6366f1;
  font-weight: 600;
  margin-bottom: 32rpx;
}

.face-content {
  font-size: 34rpx;
  color: #111827;
  line-height: 1.7;
  text-align: center;
  word-break: break-word;
  white-space: pre-wrap;
}

.face-hint {
  position: absolute;
  bottom: 40rpx;
  font-size: 24rpx;
  color: #9ca3af;
}
</style>

<template>
  <view class="page">
    <view class="section">
      <text class="section-title">学习偏好</text>
      <view class="setting-item">
        <view class="setting-text">
          <text class="setting-name">自动下一张</text>
          <text class="setting-desc">标记会了/不会后自动切换</text>
        </view>
        <switch
          :checked="settingsStore.settings.autoNext"
          color="#6366f1"
          @change="onAutoNextChange"
        />
      </view>
      <view class="setting-item">
        <view class="setting-text">
          <text class="setting-name">翻转后才能作答</text>
          <text class="setting-desc">需先看答案才能标记掌握情况</text>
        </view>
        <switch
          :checked="settingsStore.settings.mustFlipBeforeAnswer"
          color="#6366f1"
          @change="onFlipChange"
        />
      </view>
    </view>

    <view class="section">
      <text class="section-title">数据统计</text>
      <view class="stats-grid">
        <view class="stat-item">
          <text class="stat-value">{{ deckCount }}</text>
          <text class="stat-label">卡组</text>
        </view>
        <view class="stat-item">
          <text class="stat-value">{{ cardCount }}</text>
          <text class="stat-label">卡片</text>
        </view>
        <view class="stat-item">
          <text class="stat-value">{{ studyCount }}</text>
          <text class="stat-label">学习记录</text>
        </view>
      </view>
    </view>

    <view class="section">
      <text class="section-title">关于</text>
      <view class="about-box">
        <text class="about-name">问答卡片</text>
        <text class="about-version">v1.0.0</text>
        <text class="about-desc">纯本地存储，翻转卡片，轻松记忆</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { useCardStore } from '@/stores/card'
import { useDeckStore } from '@/stores/deck'
import { useSettingsStore } from '@/stores/settings'
import { useStudyStore } from '@/stores/study'

const settingsStore = useSettingsStore()
const deckStore = useDeckStore()
const cardStore = useCardStore()
const studyStore = useStudyStore()

onShow(() => {
  deckStore.load()
  cardStore.load()
  studyStore.load()
})

const deckCount = computed(() => deckStore.decks.length)
const cardCount = computed(() => cardStore.cards.length)
const studyCount = computed(() => studyStore.records.length)

function onAutoNextChange(event: { detail: { value: boolean } }) {
  settingsStore.setAutoNext(event.detail.value)
}

function onFlipChange(event: { detail: { value: boolean } }) {
  settingsStore.setMustFlipBeforeAnswer(event.detail.value)
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f3f4f6;
  padding: 24rpx;
  box-sizing: border-box;
}

.section {
  background: #fff;
  border-radius: 24rpx;
  padding: 28rpx;
  margin-bottom: 24rpx;
}

.section-title {
  display: block;
  font-size: 28rpx;
  color: #6b7280;
  margin-bottom: 20rpx;
}

.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f3f4f6;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-name {
  display: block;
  font-size: 30rpx;
  color: #111827;
  margin-bottom: 6rpx;
}

.setting-desc {
  font-size: 24rpx;
  color: #9ca3af;
}

.stats-grid {
  display: flex;
  gap: 16rpx;
}

.stat-item {
  flex: 1;
  background: #f9fafb;
  border-radius: 16rpx;
  padding: 24rpx 0;
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 40rpx;
  color: #6366f1;
  font-weight: 700;
  margin-bottom: 8rpx;
}

.stat-label {
  font-size: 24rpx;
  color: #6b7280;
}

.about-box {
  text-align: center;
  padding: 16rpx 0;
}

.about-name {
  display: block;
  font-size: 32rpx;
  color: #111827;
  font-weight: 600;
}

.about-version {
  display: block;
  font-size: 24rpx;
  color: #9ca3af;
  margin: 8rpx 0 16rpx;
}

.about-desc {
  font-size: 26rpx;
  color: #6b7280;
}
</style>

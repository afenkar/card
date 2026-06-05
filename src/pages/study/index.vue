<template>
  <view class="page">
    <view class="top-bar">
      <StudyProgress
        :current="currentIndex"
        :total="totalCount"
        :text="studyStore.progressText"
      />
    </view>

    <view class="card-area">
      <FlipCard
        v-if="currentCard"
        v-model="flipped"
        :question="currentCard.question"
        :answer="currentCard.answer"
        @flip="onFlip"
      />
    </view>

    <ActionBar :enabled="canAnswer" @answer="handleAnswer" />
  </view>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { onLoad, onUnload } from '@dcloudio/uni-app'
import ActionBar from '@/components/ActionBar/ActionBar.vue'
import FlipCard from '@/components/FlipCard/FlipCard.vue'
import StudyProgress from '@/components/StudyProgress/StudyProgress.vue'
import type { CardStatus } from '@/types'
import { useCardStore } from '@/stores/card'
import { useDeckStore } from '@/stores/deck'
import { useSettingsStore } from '@/stores/settings'
import { useStudyStore } from '@/stores/study'

const deckStore = useDeckStore()
const cardStore = useCardStore()
const studyStore = useStudyStore()
const settingsStore = useSettingsStore()

const deckId = ref('')
const flipped = ref(false)

onLoad((query) => {
  deckStore.load()
  cardStore.load()
  studyStore.load()

  deckId.value = String(query?.deckId || '')
  if (!studyStore.session || studyStore.session.deckId !== deckId.value) {
    const ok = studyStore.startSession(deckId.value)
    if (!ok) {
      uni.showToast({ title: '无法开始学习', icon: 'none' })
      setTimeout(() => uni.navigateBack(), 800)
    }
  }
  flipped.value = studyStore.flipped
})

onUnload(() => {
  studyStore.setFlipped(flipped.value)
})

watch(
  () => studyStore.isFinished,
  (finished) => {
    if (finished) {
      uni.redirectTo({ url: `/pages/study-finish/index?deckId=${deckId.value}` })
    }
  },
)

watch(flipped, (value) => {
  studyStore.setFlipped(value)
})

watch(
  () => studyStore.currentIndex,
  () => {
    flipped.value = false
  },
)

const currentCard = computed(() => studyStore.currentCard)
const currentIndex = computed(() => studyStore.session?.currentIndex ?? 0)
const totalCount = computed(() => studyStore.session?.cardQueue.length ?? 0)

const canAnswer = computed(() => {
  if (!currentCard.value) return false
  if (settingsStore.settings.mustFlipBeforeAnswer) {
    return flipped.value
  }
  return true
})

function onFlip() {
  studyStore.setFlipped(true)
}

function handleAnswer(status: CardStatus) {
  if (!canAnswer.value) {
    uni.showToast({ title: '请先翻转查看答案', icon: 'none' })
    return
  }
  studyStore.answer(status)
  if (studyStore.isFinished) return
  if (settingsStore.settings.autoNext) {
    flipped.value = false
  }
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f3f4f6;
  display: flex;
  flex-direction: column;
}

.top-bar {
  padding: 24rpx 32rpx 0;
}

.card-area {
  flex: 1;
  display: flex;
  align-items: center;
  padding: 32rpx;
  box-sizing: border-box;
}
</style>

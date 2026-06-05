<template>
  <view class="page">
    <view class="form">
      <view class="field">
        <text class="label">问题</text>
        <textarea
          v-model="question"
          class="textarea"
          maxlength="500"
          placeholder="输入问题内容"
        />
      </view>
      <view class="field">
        <text class="label">答案</text>
        <textarea
          v-model="answer"
          class="textarea"
          maxlength="500"
          placeholder="输入答案内容"
        />
      </view>
    </view>

    <view class="footer">
      <button v-if="isEdit" class="danger-btn" @click="removeCard">删除卡片</button>
      <button class="save-btn" @click="save">保存</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useCardStore } from '@/stores/card'

const cardStore = useCardStore()

const deckId = ref('')
const cardId = ref('')
const isEdit = ref(false)
const question = ref('')
const answer = ref('')

onLoad((query) => {
  cardStore.load()
  deckId.value = String(query?.deckId || '')
  if (query?.cardId) {
    cardId.value = String(query.cardId)
    isEdit.value = true
    const card = cardStore.getCardById(cardId.value)
    if (card) {
      question.value = card.question
      answer.value = card.answer
    }
  }
})

function save() {
  if (!question.value.trim()) {
    uni.showToast({ title: '请输入问题', icon: 'none' })
    return
  }
  if (!answer.value.trim()) {
    uni.showToast({ title: '请输入答案', icon: 'none' })
    return
  }

  if (isEdit.value) {
    cardStore.updateCard(cardId.value, {
      question: question.value,
      answer: answer.value,
    })
  } else {
    cardStore.createCard({
      deckId: deckId.value,
      question: question.value,
      answer: answer.value,
    })
  }

  uni.showToast({ title: '已保存', icon: 'success' })
  setTimeout(() => uni.navigateBack(), 500)
}

function removeCard() {
  uni.showModal({
    title: '确认删除',
    content: '删除后无法恢复',
    success: (res) => {
      if (res.confirm) {
        cardStore.deleteCard(cardId.value)
        uni.showToast({ title: '已删除', icon: 'none' })
        setTimeout(() => uni.navigateBack(), 500)
      }
    },
  })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f3f4f6;
  padding: 24rpx;
  box-sizing: border-box;
}

.form {
  background: #fff;
  border-radius: 24rpx;
  padding: 28rpx;
}

.field {
  margin-bottom: 32rpx;
}

.field:last-child {
  margin-bottom: 0;
}

.label {
  display: block;
  font-size: 28rpx;
  color: #374151;
  margin-bottom: 16rpx;
  font-weight: 600;
}

.textarea {
  width: 100%;
  height: 240rpx;
  background: #f9fafb;
  border-radius: 16rpx;
  padding: 24rpx;
  font-size: 28rpx;
  color: #111827;
  box-sizing: border-box;
}

.footer {
  margin-top: 40rpx;
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.save-btn,
.danger-btn {
  height: 88rpx;
  line-height: 88rpx;
  border-radius: 20rpx;
  font-size: 30rpx;
  margin: 0;
}

.save-btn {
  background: #6366f1;
  color: #fff;
}

.danger-btn {
  background: #fff;
  color: #ef4444;
}

.save-btn::after,
.danger-btn::after {
  border: none;
}
</style>

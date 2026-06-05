<template>
  <view class="page">
    <view class="form">
      <view class="field">
        <text class="label">卡组名称</text>
        <input
          v-model="name"
          class="input"
          maxlength="30"
          placeholder="例如：JavaScript 面试题"
        />
      </view>
      <view class="field">
        <text class="label">描述（可选）</text>
        <textarea
          v-model="description"
          class="textarea"
          maxlength="100"
          placeholder="简单描述这个卡组的用途"
        />
      </view>
      <view class="field">
        <text class="label">主题色</text>
        <view class="colors">
          <view
            v-for="color in colors"
            :key="color"
            class="color-item"
            :class="{ active: coverColor === color }"
            :style="{ background: color }"
            @click="coverColor = color"
          />
        </view>
      </view>
    </view>

    <view class="footer">
      <button v-if="isEdit" class="danger-btn" @click="removeDeck">删除卡组</button>
      <button class="save-btn" @click="save">保存</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useDeckStore } from '@/stores/deck'
import { DECK_COLORS } from '@/utils/storage'

const deckStore = useDeckStore()

const deckId = ref('')
const isEdit = ref(false)
const name = ref('')
const description = ref('')
const coverColor = ref(DECK_COLORS[0])
const colors = DECK_COLORS

onLoad((query) => {
  deckStore.load()
  if (query?.deckId) {
    deckId.value = String(query.deckId)
    isEdit.value = true
    const deck = deckStore.getDeckById(deckId.value)
    if (deck) {
      name.value = deck.name
      description.value = deck.description || ''
      coverColor.value = deck.coverColor
    }
  }
})

function save() {
  if (!name.value.trim()) {
    uni.showToast({ title: '请输入卡组名称', icon: 'none' })
    return
  }

  if (isEdit.value) {
    deckStore.updateDeck(deckId.value, {
      name: name.value,
      description: description.value,
      coverColor: coverColor.value,
    })
    uni.showToast({ title: '已保存', icon: 'success' })
    setTimeout(() => uni.navigateBack(), 500)
    return
  }

  const deck = deckStore.createDeck({
    name: name.value,
    description: description.value,
    coverColor: coverColor.value,
  })
  uni.showToast({ title: '创建成功', icon: 'success' })
  setTimeout(() => {
    uni.redirectTo({ url: `/pages/deck-detail/index?deckId=${deck.id}` })
  }, 500)
}

function removeDeck() {
  uni.showModal({
    title: '确认删除',
    content: '删除卡组将同时删除其中所有卡片',
    success: (res) => {
      if (res.confirm) {
        deckStore.deleteDeck(deckId.value)
        uni.showToast({ title: '已删除', icon: 'none' })
        setTimeout(() => {
          uni.switchTab({ url: '/pages/decks/index' })
        }, 500)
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

.input,
.textarea {
  width: 100%;
  background: #f9fafb;
  border-radius: 16rpx;
  padding: 24rpx;
  font-size: 28rpx;
  color: #111827;
  box-sizing: border-box;
}

.textarea {
  height: 160rpx;
}

.colors {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
}

.color-item {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  border: 4rpx solid transparent;
}

.color-item.active {
  border-color: #111827;
  transform: scale(1.08);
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

import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { AppSettings } from '@/types'
import { loadSettings, saveSettings } from '@/utils/storage'

export const useSettingsStore = defineStore('settings', () => {
  const settings = ref<AppSettings>(loadSettings())

  function persist() {
    saveSettings(settings.value)
  }

  function setAutoNext(value: boolean) {
    settings.value.autoNext = value
    persist()
  }

  function setMustFlipBeforeAnswer(value: boolean) {
    settings.value.mustFlipBeforeAnswer = value
    persist()
  }

  return {
    settings,
    setAutoNext,
    setMustFlipBeforeAnswer,
  }
})

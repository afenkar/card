<script setup lang="ts">
import { onLaunch } from '@dcloudio/uni-app'
import { useCardStore } from '@/stores/card'
import { useDeckStore } from '@/stores/deck'
import { useSettingsStore } from '@/stores/settings'
import { useStudyStore } from '@/stores/study'

onLaunch(() => {
  useDeckStore().load()
  useCardStore().load()
  useStudyStore().load()
  useSettingsStore()
})
</script>

<style>
page {
  background: #f3f4f6;
  color: #111827;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

button {
  padding: 0;
  margin: 0;
  background: transparent;
  line-height: normal;
}

button::after {
  border: none;
}
</style>

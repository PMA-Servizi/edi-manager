<script setup lang="ts" generic="T">
import { Icon } from '@iconify/vue'
import { useThemeVars } from 'naive-ui'

const {
  emptyLabel = 'Elemento non trovato',
  loading = false,
  item,
} = defineProps<{
  emptyLabel?: string
  loading?: boolean
  item: T
}>()

const themeVars = useThemeVars()
</script>
<template>
  <div class="w-full flex-1 flex items-center justify-center">
    <Icon
      v-if="loading"
      icon="svg-spinners:ring-resize"
      :style="{ color: themeVars.textColor3 }"
      class="text-2xl"
    />
    <div
      v-else-if="!item"
      :style="{ color: themeVars.textColor3 }"
      class="font-semibold flex flex-col items-center text-center gap-3"
    >
      {{ emptyLabel }}
      <slot name="empty" />
    </div>
    <template v-else>
      <slot :item="item" />
    </template>
  </div>
</template>

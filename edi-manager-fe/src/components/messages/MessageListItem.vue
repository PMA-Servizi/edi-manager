<script setup lang="ts">
import type { CompleteLineDto } from '@/types/lines.types'
import { Icon } from '@iconify/vue'
import { useThemeVars } from 'naive-ui'
import { computed } from 'vue'

const props = defineProps<{
  line: CompleteLineDto<string>
  errors: string[]
  updated: boolean
}>()
const emit = defineEmits<{
  (event: 'selectLine', line: CompleteLineDto<string>): void
}>()

const themeVars = useThemeVars()

const statusLabel = computed<string>(() => {
  if (props.updated) return `Modificata`
  if (!props.errors.length) return 'Nessun errore'
  if (props.errors.length === 1) return '1 errore'
  return `${props.errors.length} errori`
})

const statusColor = computed<string>(() => {
  if (props.updated) return themeVars.value.warningColor
  if (props.errors.length) return themeVars.value.errorColor
  return themeVars.value.successColor
})

const selectLine = () => {
  emit('selectLine', props.line)
}
</script>
<template>
  <div class="button cursor-pointer flex flex-col gap-3 px-3 py-1.5" @click="selectLine">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-0.5">
        <span class="font-bold truncate"
          >#{{ props.line.position }} {{ props.line.content.slice(0, 3) }}</span
        >
        <Icon icon="lucide:dot" class="text-xl" />
        <span class="truncate">{{ props.line.content.length }} caratteri</span>
      </div>
      <span
        :style="{
          color: statusColor,
        }"
        >{{ statusLabel }}</span
      >
    </div>
    <div
      class="w-full flex flex-col gap-0.5 items-end"
      v-if="props.errors.length && !props.updated"
    >
      <span
        v-for="(error, index) in props.errors"
        :key="index"
        :style="{ color: themeVars.errorColor }"
        >{{ error.slice(8) }}</span
      >
    </div>
  </div>
</template>
<style scoped>
.button {
  border-radius: v-bind('themeVars.borderRadius');
  border-width: 1px;
  border-color: v-bind('themeVars.borderColor');
  transition: border-color 300ms;

  &:hover {
    border-color: v-bind('themeVars.primaryColor');
    color: v-bind('themeVars.primaryColor');
  }
}
</style>

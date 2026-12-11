<script setup lang="ts">
import type { MessageDto } from '@/types/messages.types'
import { useThemeVars } from 'naive-ui'
import { computed } from 'vue'
import LabeledData from '../shared/LabeledData.vue'
import MessageStatusTag from './MessageStatusTag.vue'
import { useRouter } from 'vue-router'
import { RoutesConfig } from '@/config/routes.config.ts'

const props = defineProps<{
  message: MessageDto
}>()

const themeVars = useThemeVars()
const router = useRouter()

const lineCount = computed<string>(() => {
  if (props.message.lines.length === 1) return '1 riga nel messaggio'
  return `${props.message.lines.length} righe nel messaggio`
})
const errorCount = computed<string>(() => {
  if (!props.message.errorMessages) return '0 righe in errore'
  if (props.message.errorMessages.length === 1) return '1 riga in errore'
  return `${props.message.errorMessages.length} righe in errore`
})

const goToMessage = () => {
  router.push({ name: RoutesConfig.MESSAGE_DETAILS.name, params: { id: props.message.id } })
}
</script>
<template>
  <div
    :style="{
      borderRadius: themeVars.borderRadius,
    }"
    class="flex flex-col justify-between gap-3 px-3 py-1.5 cursor-pointer message-card"
    @click="goToMessage"
  >
    <div class="flex justify-between">
      <LabeledData label="Id del messaggio" :value="props.message.id" />
      <MessageStatusTag :message="props.message" />
    </div>
    <span class="font-bold text-sm">{{ lineCount }}</span>
    <template v-if="props.message.errorMessages && props.message.status !== 'edited'">
      <span class="font-bold text-sm" :style="{ color: themeVars.errorColor }">{{
        errorCount
      }}</span>
      <ul class="ml-6 list-disc space-y-1.5" :style="{ color: themeVars.errorColor }">
        <li v-for="(error, index) in props.message.errorMessages" :key="index">{{ error }}</li>
      </ul>
    </template>
  </div>
</template>
<style scoped>
.message-card {
  background-color: v-bind('themeVars.cardColor');
  &:hover {
    background-color: v-bind('themeVars.hoverColor');
  }
}
</style>

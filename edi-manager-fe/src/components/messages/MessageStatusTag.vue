<script setup lang="ts">
import type { MessageDto } from '@/types/messages.types'
import type { MessageStatus } from '@backend/modules/messages/messages.types'
import { Icon } from '@iconify/vue'
import { NTag } from 'naive-ui'
import { ref } from 'vue'

const props = defineProps<{
  message: MessageDto
}>()

const messageStatusLabelMap = ref<Record<MessageStatus, string>>({
  success: 'Successo',
  fail: 'Errore',
  processing: 'In elaborazione',
  skipped: 'Ignorato',
  edited: 'Modificato',
})
const messageStatusIconMap = ref<Record<MessageStatus, string>>({
  success: 'lucide:check',
  fail: 'lucide:x',
  processing: 'lucide:hourglass',
  skipped: 'lucide:hourglass',
  edited: 'lucide:file-exclamation-point',
})
const messageStatusTypeMap = ref<
  Record<
    MessageStatus,
    'success' | 'error' | 'info' | 'default' | 'warning' | 'primary' | undefined
  >
>({
  success: 'success',
  fail: 'error',
  processing: 'info',
  skipped: 'default',
  edited: 'warning',
})
</script>
<template>
  <NTag :type="messageStatusTypeMap[props.message.status]">
    <template #icon>
      <Icon :icon="messageStatusIconMap[props.message.status]" />
    </template>
    {{ messageStatusLabelMap[props.message.status] }}
  </NTag>
</template>

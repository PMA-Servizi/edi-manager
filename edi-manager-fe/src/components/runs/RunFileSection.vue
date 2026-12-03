<script setup lang="ts">
import LabeledData from '../shared/LabeledData.vue'
import FileStatusTag from '../files/FileStatusTag.vue'
import type { FileDto } from '@/types/files.types.ts'
import MessageCard from '../messages/MessageCard.vue'
import { NDivider, useThemeVars } from 'naive-ui'
import { computed } from 'vue'
import { Icon } from '@iconify/vue'

const props = defineProps<{
  file: FileDto
  isLast: boolean
}>()

const themeVars = useThemeVars()

const messageCount = computed<string>(() => {
  if (props.file.messages.length === 1) return '1 messaggio nel file'
  return `${props.file.messages.length} messaggi nel file`
})
</script>
<template>
  <div class="w-full flex flex-col gap-3">
    <div class="w-full flex justify-between">
      <LabeledData label="Nome del file">
        <div class="flex items-end gap-0.5 min-w-0">
          <span class="text-sm truncate">{{ props.file.filename }}</span>
          <Icon icon="lucide:dot" class="text-xl" :style="{ color: themeVars.textColor3 }" />
          <span class="text-sm truncate" :style="{ color: themeVars.textColor3 }">{{
            messageCount
          }}</span>
        </div>
      </LabeledData>
      <FileStatusTag :file="props.file" />
    </div>
    <MessageCard v-for="message in props.file.messages" :key="message.id" :message="message" />
    <NDivider v-if="!props.isLast" class="my-0!" />
  </div>
</template>

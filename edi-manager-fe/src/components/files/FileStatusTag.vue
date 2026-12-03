<script setup lang="ts">
import type { FileDto } from '@/types/files.types'
import type { FileStatus } from '@backend/modules/files/files.types'
import { Icon } from '@iconify/vue'
import { NTag } from 'naive-ui'
import { ref } from 'vue'

const props = defineProps<{
  file: FileDto
}>()

const fileStatusLabelMap = ref<Record<FileStatus, string>>({
  success: 'Successo',
  fail: 'Errore',
  processing: 'In elaborazione',
})
const fileStatusIconMap = ref<Record<FileStatus, string>>({
  success: 'lucide:check',
  fail: 'lucide:x',
  processing: 'lucide:hourglass',
})
const fileStatusTypeMap = ref<
  Record<FileStatus, 'success' | 'error' | 'info' | 'default' | 'warning' | 'primary' | undefined>
>({
  success: 'success',
  fail: 'error',
  processing: 'info',
})
</script>
<template>
  <NTag :type="fileStatusTypeMap[props.file.status]">
    <template #icon>
      <Icon :icon="fileStatusIconMap[props.file.status]" />
    </template>
    {{ fileStatusLabelMap[props.file.status] }}
  </NTag>
</template>

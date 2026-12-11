<script setup lang="ts">
import { useThemeVars } from 'naive-ui'
import RunStatusTag from './RunStatusTag.vue'
import LabeledData from '../shared/LabeledData.vue'
import { getOperationLabel, getUnionLabel } from '@/utils/flows.utils.ts'
import { formateDateTime } from '@/utils/dates.utils.ts'
import { useRouter } from 'vue-router'
import { RoutesConfig } from '@/config/routes.config.ts'
import type { PartialRunDto } from '@/types/runs.types.ts'
import { computed } from 'vue'

const props = defineProps<{ run: PartialRunDto }>()

const router = useRouter()
const themeVars = useThemeVars()

const goToDetails = () => {
  router.push({ name: RoutesConfig.RUN_DETAILS.name, params: { id: props.run.id } })
}

const elboratedFiles = computed<number>(() => {
  return props.run.filesCount - props.run.editedFilesCount
})
</script>
<template>
  <div
    class="run-card w-full p-4 flex flex-col cursor-pointer"
    :style="{
      borderRadius: themeVars.borderRadius,
      outlineColor: themeVars.primaryColorHover,
    }"
    @click="goToDetails"
  >
    <div class="flex gap-3 justify-between">
      <span class="font-bold text-lg mb-3">
        {{ props.run.flow.ediRecordType }}
      </span>
      <RunStatusTag :run="props.run" />
    </div>
    <div class="grid grid-cols-2 gap-1.5">
      <LabeledData label="Operazione" :value="getOperationLabel(props.run.flow)" />
      <LabeledData label="Azienda" :value="props.run.flow.company.name" />
      <LabeledData label="Consorzio" :value="getUnionLabel(props.run.flow)" />
    </div>
    <span class="mt-3 font-semibold" :style="{ color: themeVars.textColor3 }">{{
      formateDateTime(props.run.createdAt)
    }}</span>
    <span>
      {{ elboratedFiles === 1 ? '1 file elaborato' : `${elboratedFiles} file elaborati` }}
    </span>
    <span :style="{ color: themeVars.errorColor }" v-if="props.run.erroredFilesCount > 0">
      {{ `${props.run.erroredFilesCount} file in errore` }}
    </span>
    <span :style="{ color: themeVars.warningColor }" v-if="props.run.editedFilesCount > 0">
      {{
        props.run.editedFilesCount === 1
          ? '1 file modificato'
          : `${props.run.editedFilesCount} file modificati`
      }}
    </span>
  </div>
</template>

<style scoped>
.run-card {
  background-color: v-bind('themeVars.actionColor');
  &:hover {
    background-color: v-bind('themeVars.hoverColor');
  }
}
</style>

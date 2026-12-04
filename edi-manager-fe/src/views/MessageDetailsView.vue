<script setup lang="ts">
import CompanyTag from '@/components/companies/CompanyTag.vue'
import OperationTag from '@/components/flows/OperationTag.vue'
import LineEditorDrawer from '@/components/lines/LineEditorDrawer.vue'
import MessageListItem from '@/components/messages/MessageListItem.vue'
import MessageStatusTag from '@/components/messages/MessageStatusTag.vue'
import DetailsLayout from '@/components/shared/DetailsLayout.vue'
import LabeledData from '@/components/shared/LabeledData.vue'
import LoadableItem from '@/components/shared/LoadableItem.vue'
import UnionTag from '@/components/shared/UnionTag.vue'
import { RoutesConfig } from '@/config/routes.config'
import { messagesRepository } from '@/repositories/messsages.repository'
import type { CompleteLineDto } from '@/types/lines.types'
import type { CompleteMessageDto } from '@/types/messages.types'
import { formateDateTime } from '@/utils/dates.utils'
import { getRecordTypeLabel } from '@/utils/flows.utils'
import { Icon } from '@iconify/vue'
import { NButton, NDivider, useMessage, useThemeVars } from 'naive-ui'
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const message = useMessage()
const loading = ref<boolean>(false)
const route = useRoute()
const router = useRouter()
const completeMessage = ref<CompleteMessageDto>()
const themeVars = useThemeVars()
const newLines = ref<string[]>([])
const selectedLine = ref<CompleteLineDto<string>>()

const loadMessage = async () => {
  try {
    loading.value = true
    if (typeof route.params.id !== 'string') {
      router.push({ name: RoutesConfig.HOME.name })
    } else {
      completeMessage.value = await messagesRepository.get(route.params.id)
      newLines.value = completeMessage.value.lines.map((line) => line.content)
    }
  } catch {
    message.error('Errore nel caricamento del messaggio')
  } finally {
    loading.value = false
  }
}

const saveMessage = async () => {
  // TODO
}

const goBack = () => {
  router.back()
}

const hasChanged = computed<boolean>(() => {
  if (!completeMessage.value) return false
  return newLines.value.some((line, index) => {
    return (
      !!completeMessage.value &&
      !!completeMessage.value.lines[index] &&
      completeMessage.value.lines[index].content !== line
    )
  })
})

const getLineErrors = (line: CompleteLineDto<string>): string[] => {
  if (!completeMessage.value || !completeMessage.value.errorMessages) return []
  return completeMessage.value.errorMessages.filter(
    (mess) => Number(mess.slice(1, 2)) === line.position,
  )
}

const handleUpdateLine = (lineId: string, content: string) => {
  if (!completeMessage.value) return
  const targetLine = completeMessage.value.lines.find((line) => line.id === lineId)
  if (!targetLine) return
  targetLine.content = content
  selectedLine.value = undefined
}

watch(() => route.params.id, loadMessage)
onMounted(loadMessage)
</script>
<template>
  <DetailsLayout title="Dettagli del messaggio" canGoBack>
    <template #header>
      <NButton type="primary" :disabled="!hasChanged" @click="saveMessage">
        <template #icon><Icon icon="lucide:save" /> </template>
        Aggiorna messaggio
      </NButton>
    </template>
    <LoadableItem
      :item="completeMessage"
      :loading="loading"
      emptyLabel="Messaggio non trovato"
      id="drawer-target"
    >
      <template #empty>
        <NButton type="primary" @click="goBack">
          <template #icon> <Icon icon="lucide:arrow-left" /> </template>Torna indietro</NButton
        >
      </template>
      <template v-slot="{ item }">
        <div class="flex flex-col gap-3 max-w-300 p-6 w-full self-start">
          <div class="flex">
            <LabeledData label="Stato" class="flex-1">
              <MessageStatusTag :message="item" class="w-max" />
            </LabeledData>
            <LabeledData label="File" :value="item.file.filename" class="flex-1" />
            <LabeledData label="Fonte" :value="item.file.source" class="flex-1" />
          </div>
          <NDivider class="my-0!" />

          <LabeledData label="Flusso">
            <div
              :style="{
                backgroundColor: themeVars.cardColor,
                borderRadius: themeVars.borderRadius,
              }"
              class="flex items-center justify-between gap-3 px-3 py-1.5"
            >
              <div class="flex gap-3 items-center">
                <div class="flex flex-col gap-0.5">
                  <span class="text-lg font-semibold truncate">{{
                    getRecordTypeLabel(item.flow)
                  }}</span>
                  <span class="text-sm" :style="{ color: themeVars.textColor3 }">{{
                    formateDateTime(item.run.createdAt)
                  }}</span>
                </div>
              </div>
              <div class="flex items-center gap-3">
                <CompanyTag :company="item.flow.company" />
                <UnionTag :union="item.flow.union" />
                <OperationTag :flow="item.flow" />
              </div>
            </div>
          </LabeledData>
          <NDivider class="my-0!" />
          <MessageListItem
            v-for="line in item.lines"
            :line="line"
            :key="line.id"
            :errors="getLineErrors(line)"
            @selectLine="(line) => (selectedLine = line)"
          />
        </div>
      </template>
    </LoadableItem>
    <LineEditorDrawer v-model="selectedLine" @updateLine="handleUpdateLine" />
  </DetailsLayout>
</template>

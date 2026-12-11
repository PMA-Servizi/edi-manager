<script setup lang="ts">
import RunFileSection from '@/components/runs/RunFileSection.vue'
import DetailsLayout from '@/components/shared/DetailsLayout.vue'
import LoadableItem from '@/components/shared/LoadableItem.vue'
import { RoutesConfig } from '@/config/routes.config'
import { runsRepository } from '@/repositories/runs.repository'
import type { RunDto } from '@/types/runs.types'
import { Icon } from '@iconify/vue'
import { NButton, NTooltip, useMessage, useThemeVars } from 'naive-ui'
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const message = useMessage()
const loading = ref<boolean>(false)
const retryLoading = ref<boolean>(false)
const route = useRoute()
const router = useRouter()
const run = ref<RunDto>()
const themeVars = useThemeVars()

const loadRun = async () => {
  try {
    loading.value = true
    if (typeof route.params.id !== 'string') {
      router.push({ name: RoutesConfig.HOME.name })
    } else {
      run.value = await runsRepository.get(route.params.id)
    }
  } catch {
    message.error("Errore nel caricamento dell'esecuzione")
  } finally {
    loading.value = false
  }
}

const retryRun = async () => {
  if (!run.value) return
  try {
    retryLoading.value = true
    await runsRepository.retry(run.value.id)
    await loadRun()
  } catch {
    message.error('Errore nella riesecuzione')
  } finally {
    retryLoading.value = false
  }
}

const backToRuns = () => {
  router.push({ name: RoutesConfig.RUNS.name })
}

const canRetry = computed<boolean>(() => {
  return (
    !!run.value &&
    run.value.files.some((file) => file.status === 'fail' || file.status === 'edited')
  )
})

const subtitle = computed<string | undefined>(() => {
  if (!run.value) return undefined
  if (!run.value.files.length) return 'Nessun file trovato'
  if (run.value.files.length === 1) return '1 file trovato'
  return `${run.value.files.length} file trovati`
})

watch(() => route.params.id, loadRun)
onMounted(loadRun)
</script>
<template>
  <DetailsLayout title="Dettaglio esecuzione" :subtitle="subtitle" canGoBack>
    <template #header>
      <NTooltip v-if="canRetry">
        <template #trigger>
          <NButton type="primary" @click="retryRun">
            <template #icon>
              <Icon icon="lucide:rotate-cw" />
            </template>
            Riesegui
          </NButton>
        </template>
        <span> Ripeti l'elaborazione di tutti i messaggi in errore o modificati </span>
      </NTooltip>
    </template>
    <LoadableItem :loading="loading" emptyLabel="Esecuzione non trovata" :item="run">
      <template #empty>
        <NButton type="primary" @click="backToRuns">
          <template #icon> <Icon icon="lucide:arrow-left" /> </template>Torna alle
          esecuzioni</NButton
        >
      </template>
      <template v-slot="{ item }">
        <div class="max-w-300 flex flex-col w-full p-6 gap-3 self-start">
          <div
            v-if="!item.files.length"
            :style="{ color: themeVars.textColor3 }"
            class="font-semibold flex flex-col items-center text-center gap-3"
          >
            Nessun file trovato per questa esecuzione
          </div>
          <RunFileSection
            v-for="(file, index) in item.files"
            :file="file"
            :key="file.id"
            :isLast="index + 1 === item.files.length"
          />
        </div>
      </template>
    </LoadableItem>
  </DetailsLayout>
</template>

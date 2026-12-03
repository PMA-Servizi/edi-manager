<script setup lang="ts">
import DetailsLayout from '@/components/shared/DetailsLayout.vue'
import { RoutesConfig } from '@/config/routes.config'
import { runsRepository } from '@/repositories/runs.repository'
import type { RunDto } from '@/types/runs.types'
import { useMessage } from 'naive-ui'
import { onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const message = useMessage()
const loading = ref<boolean>(false)
const route = useRoute()
const router = useRouter()
const run = ref<RunDto>()

const loadRun = async () => {
  try {
    loading.value = true
    if (typeof route.params.id !== 'string') {
      router.push({ name: RoutesConfig.HOME.name })
    } else {
      run.value = await runsRepository.get(route.params.id)
    }
  } catch {
    message.error('Errore nel caricamento dei clienti')
  } finally {
    loading.value = false
  }
}

watch(() => route.params.id, loadRun)
onMounted(loadRun)
</script>
<template>
  <DetailsLayout title="Dettaglio esecuzione">
    <pre>{{ run }}</pre>
  </DetailsLayout>
</template>

<script setup lang="ts">
import type { CompleteLineDto } from '@/types/lines.types'
import { Icon } from '@iconify/vue'
import {
  NButton,
  NDivider,
  NDrawer,
  NDrawerContent,
  NInput,
  useThemeVars,
  type InputInst,
} from 'naive-ui'
import { computed, ref, toRaw, watch } from 'vue'

const emit = defineEmits<{
  (event: 'updateLine', id: string, content: string): void
}>()
const completeLine = defineModel<CompleteLineDto<string>>()
const line = ref<CompleteLineDto<string>>()
const inputRefs = ref<Record<number, InputInst | null>>({})

const themeVars = useThemeVars()

watch(
  completeLine,
  (newLine) => {
    if (newLine) line.value = structuredClone(toRaw(newLine))
    else line.value = undefined
  },
  { immediate: true },
)

const handleDrawerShowUpdate = (newShow: boolean) => {
  if (!newShow) line.value = undefined
}

const getIndexConfig = (index: number) => {
  if (!line.value) return
  return Object.values(line.value.config.fields).find((value) => value.start === index)
}

const deleteExtraLines = () => {
  if (!line.value) return
  line.value.content = line.value.content.slice(0, line.value.config.length)
}

const saveLine = () => {
  if (!line.value) return
  emit('updateLine', line.value.id, line.value.content)
}

const setInputRef = (index: number, el: Element | null) => {
  inputRefs.value[index] = el as unknown as InputInst | null
}

const focusInput = (index: number) => {
  const targetInput = inputRefs.value[index]
  if (!targetInput) return
  targetInput.focus()
}

const handleKeydown = (event: KeyboardEvent, index: number) => {
  if (!line.value) return

  if (event.key === 'Backspace') {
    const isPopulated = !!line.value.content[index]?.trim()
    if (!isPopulated) focusInput(index - 1)
    else {
      line.value.content =
        line.value.content.slice(0, index) + ' ' + line.value.content.slice(index + 1)
    }
  } else if (event.key.length === 1) {
    line.value.content =
      line.value.content.slice(0, index) + event.key + line.value.content.slice(index + 1)
    focusInput(index + 1)
  } else if (event.key === 'Tab') {
    focusInput(event.shiftKey ? index - 1 : index + 1)
  } else if (event.key === 'ArrowRight') focusInput(index + 1)
  else if (event.key === 'ArrowLeft') focusInput(index - 1)
}

const hasChanged = computed<boolean>(() => {
  if (!line.value || !completeLine.value) return false
  return line.value.content !== completeLine.value.content
})
</script>
<template>
  <NDrawer
    :show="!!line"
    placement="bottom"
    @update:show="handleDrawerShowUpdate"
    resizable
    default-height="min(80%, 500px)"
  >
    <NDrawerContent v-if="line">
      <template #header>
        <div class="flex items-center justify-between">
          <span class="font-bold truncate"
            >#{{ line.position }} {{ line.content.slice(0, 3) }}</span
          >
          <NButton type="primary" @click="saveLine" :disabled="!hasChanged">
            <template #icon><Icon icon="lucide:save" /></template>
            Salva riga</NButton
          >
        </div>
      </template>
      <div class="flex flex-wrap gap-1.5 items-end">
        <div class="flex gap-1.5" v-for="i in Array(line.content.length).keys()" :key="i">
          <div class="flex flex-col gap-1.5 items-center" v-if="getIndexConfig(i)">
            <div
              class="aspect-square relative rounded-full w-2"
              :style="{
                backgroundColor: getIndexConfig(i)?.required
                  ? themeVars.primaryColor
                  : themeVars.textColor3,
              }"
            >
              <div
                class="absolute translate-x-3.5 -translate-y-1.5 w-max font-bold"
                :style="{
                  color: getIndexConfig(i)?.required
                    ? themeVars.primaryColor
                    : themeVars.textColor1,
                }"
              >
                {{ getIndexConfig(i)?.slug }}
              </div>
            </div>
            <NDivider class="mx-0! h-[80%]!" vertical />
          </div>
          <div class="flex flex-col gap-0.5 pt-4">
            <span :style="{ color: themeVars.textColor3 }" class="text-[8px]">{{ i + 1 }}</span>
            <NInput
              :value="line.content[i]"
              class="w-12!"
              :ref="(el) => setInputRef(i, el as Element)"
              :status="i + 1 > line.config.length ? 'error' : undefined"
              @keydown.prevent="(event) => handleKeydown(event, i)"
            />
          </div>
        </div>
        <NButton
          @click="deleteExtraLines"
          v-if="line.content.length > line.config.length"
          type="error"
          secondary
          >Elimina righe extra</NButton
        >
      </div>
    </NDrawerContent></NDrawer
  >
</template>

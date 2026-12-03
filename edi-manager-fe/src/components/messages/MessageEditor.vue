<script setup lang="ts">
import type { LineDto } from '@/types/lines.types'
import { NInput, NTag, useThemeVars } from 'naive-ui'
import { computed } from 'vue'

const props = defineProps<{
  lines: LineDto[]
}>()
const newLines = defineModel<string[]>({ default: () => [] })

const editorLength = computed<number>(() => {
  return Math.max(0, ...newLines.value.map((l) => l.length))
})

const updateChar = (lineIndex: number, charIndex: number, char: string) => {
  console.log(lineIndex, charIndex, char)
  if (!newLines.value[lineIndex]) return
  const value = char || ' '
  newLines.value[lineIndex] =
    newLines.value[lineIndex].padEnd(charIndex, ' ').slice(0, charIndex) +
    value +
    newLines.value[lineIndex].slice(charIndex)
}

const themeVars = useThemeVars()
</script>
<template>
  <div class="editor-grid overflow-x-auto pb-3">
    <span></span>
    <div class="text-center" :key="i" v-for="i in Array(editorLength).keys()">
      {{ i + 1 }}
    </div>
    <div class="contents gap-3 items-center" v-for="(line, index) in props.lines" :key="line.id">
      <div class="flex items-center gap-1.5 line-label">
        <span :style="{ color: themeVars.textColor3 }"> #{{ line.position }} </span>
        <NTag type="primary" class="w-12! flex items-center justify-center">
          {{ line.content.slice(0, 3) }}
        </NTag>
      </div>
      <template v-if="newLines[index] !== undefined">
        <NInput
          v-for="subIndex in Array(editorLength).keys()"
          :key="`${index}-${subIndex}`"
          @update-value="(value) => updateChar(index, subIndex, value)"
          :value="newLines[index].at(subIndex) ?? ''"
          placeholder=""
          class="w-10! h-9!"
        />
      </template>
    </div>
  </div>
  <div class="flex flex-col gap-1.5 mt-3"></div>
</template>
<style scoped>
.editor-grid {
  display: grid;
  grid-template-columns: auto repeat(v-bind('editorLength'), auto);
  grid-template-rows: auto repeat(v-bind('newLines.length'), 40px);
  grid-column: auto;
  gap: 8px;
}

.line-label {
  grid-column: 1;
}
</style>

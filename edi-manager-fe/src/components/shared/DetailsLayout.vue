<script setup lang="ts">
import { NDivider, useThemeVars } from 'naive-ui'

const props = defineProps<{ title: string; subtitle?: string }>()

const themeVars = useThemeVars()
</script>
<template>
  <section class="w-full flex flex-col">
    <header class="w-full flex justify-between items-center h-16 px-6">
      <div class="flex flex-col">
        <span class="font-bold text-lg">{{ props.title }}</span>
        <span v-if="props.subtitle" :style="{ color: themeVars.textColor3 }" class="text-xs">{{
          props.subtitle
        }}</span>
      </div>
      <slot name="header" />
    </header>
    <NDivider class="my-0!" />
    <div class="flex-1 overflow-y-auto flex flex-col">
      <slot />
    </div>
  </section>
</template>

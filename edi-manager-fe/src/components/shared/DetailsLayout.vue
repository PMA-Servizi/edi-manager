<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { NButton, NDivider, useThemeVars } from 'naive-ui'
import { useRouter } from 'vue-router'

const props = defineProps<{ title: string; subtitle?: string; canGoBack?: boolean }>()

const themeVars = useThemeVars()
const router = useRouter()

const goBack = () => {
  router.back()
}
</script>
<template>
  <section class="w-full flex flex-col">
    <header class="w-full flex justify-between items-center h-16 px-6">
      <div class="flex flex-col">
        <div class="flex items-center gap-1.5">
          <NButton v-if="canGoBack" quaternary size="tiny" @click="goBack">
            <template #icon>
              <Icon class="text-sm" icon="lucide:arrow-left" />
            </template>
          </NButton>
          <span class="font-bold text-lg">{{ props.title }}</span>
        </div>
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

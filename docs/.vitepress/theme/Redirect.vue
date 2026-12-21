<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps<{ to: string }>()
const href = computed(() => withBase(props.to))

onMounted(() => {
  window.location.replace(href.value)
})
</script>

<template>
  <p>
    Esta documentação está em
    <a :href="href">{{ href }}</a>.
  </p>
</template>

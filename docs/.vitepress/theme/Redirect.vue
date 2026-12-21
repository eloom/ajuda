<script setup lang="ts">
import { onMounted } from 'vue'

const props = defineProps<{ to: string }>()

onMounted(() => {
  window.location.replace(props.to)
})
</script>

<template>
  <p>
    Esta documentação está em
    <a :href="to">{{ to }}</a>.
  </p>
</template>

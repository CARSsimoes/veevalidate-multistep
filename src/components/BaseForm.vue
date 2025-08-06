<template>
  <form @submit.prevent="(e) => emit('submit', e)">
    <slot />
  </form>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  submit: [e: Event]
}>()

defineProps<{
  onSubmit?: (e: Event) => any
}>()
</script>

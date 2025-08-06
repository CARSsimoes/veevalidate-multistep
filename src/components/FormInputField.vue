<template>
  <div>
    <label :for="name">{{ label }}</label>
    <input :id="name" :name="name" v-model="field" @blur="handleBlur" />
    <span v-if="meta.touched && errorMessage">{{ errorMessage }}</span>
  </div>
</template>

<script setup lang="ts">
import { useField } from 'vee-validate'

const props = defineProps<{ name: string; label: string }>()
const { value: field, errorMessage, handleBlur, meta } = useField<string>(props.name)
</script>

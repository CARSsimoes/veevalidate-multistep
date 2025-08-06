<script setup lang="ts">
import { computed, ref } from 'vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/valibot'
import { stepOneSchema, stepTwoSchema } from '@/forms/stepSchemas'
import StepOne from './StepOne.vue'
import StepTwo from './StepTwo.vue'
import BaseForm from '@/components/BaseForm.vue'

const currentStep = ref(1)

const schemas = [stepOneSchema, stepTwoSchema]
const components = [StepOne, StepTwo]

const initialValues = {
  firstName: '',
  email: '',
  age: '',
  country: '',
}

const currentSchema = computed(() => toTypedSchema(schemas[currentStep.value - 1]))
const CurrentStepComponent = computed(() => components[currentStep.value - 1])

const { handleSubmit, validate, values, isSubmitting } = useForm({
  validationSchema: currentSchema,
  initialValues,
  keepValuesOnUnmount: true,
})

const nextStep = async () => {
  const { valid } = await validate()
  if (!valid) return
  currentStep.value++
}

const prevStep = () => currentStep.value--

const onSubmit = handleSubmit(() => {
  alert(JSON.stringify(values, null, 2))
})
</script>

<template>
  <BaseForm @submit.prevent="onSubmit">
    <component :is="CurrentStepComponent" />

    <div class="buttons">
      <button type="button" @click="prevStep" v-if="currentStep > 1">Back</button>
      <button type="button" @click="nextStep" v-if="currentStep < components.length">Next</button>
      <button type="submit" v-if="currentStep === components.length" :disabled="isSubmitting">
        Submit
      </button>
    </div>
  </BaseForm>
</template>

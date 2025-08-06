# veevalidate-multistep

This project uses **VeeValidate** as the form engine and **Valibot** for schema validation. This
Setup is designed for maintainability, localization and future extensibility (e.g., changing component libraries).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

## Prerequisites

- Familiar with Vue 3 Composition API
- Comfortable with basic form patterns
- Understand reactive `ref`/`computed` in Vue

## How It Works

- **useForm()** initializes the form state and handles submission
  - It should be defined in the main **form container** (e.g., SimpleForm.vue), which is **responsible for orchestrating the form**.
- Each **step** of a multi-step form is a separate component (e.g., StepOne.vue, StepTwo.vue).
- **useField()** binds individual inputs to validation
  - It should be used only inside atomic input components (e.g., FormInputField.vue)
  - ⚠️ The name prop must match the key used in the parent form schema; mismatches will cause validation to fail.
- 🛑 **No v-model needed**
  - All form values are managed internally by VeeValidate (**values from useForm()**)
  - The validation schema is applied automatically to registered fields
  - Field components only need a **name** prop. No need to emit custom events or expose **v-model**, making components easier to reuse
- `BaseForm.vue` is a wrapper around the native <form> tag
- Schema validation is powered by `valibot` using `toTypedSchema()`

## ✅ Step-by-Step

### 1. Define Validation Schemas

- Create rules if needed for new validations

```ts
// stepSchemas.ts
export const stepOneSchema = object({
  firstName: pipe(string(), minLength(2, 'At least 2 characters')),
  email: pipe(string(), email('Invalid email')),
})
```

### 2. Define Shared Initial Values

- Initial values to initialize form

```ts
export const initialValues = {
  firstName: '',
  email: '',
  age: '',
  country: '',
}
```

### 3. Setup `useForm()` in the Parent

- **values:** reactive object holding the current form values
- **isSubmitting:** becomes true while the form is submitting. Usefull for disabling buttons or showing spinners
- **handleSubmit:** custom submit handler to **handle validation automatically**. Only calls the callback if the forms is valid
- **validate:** triggers validation for the whole form. it returns { valid, errors }.
  Others
- **handleReset:** reset all fields to the initial values amd clears validation errors

**keepValuesOnUnmount:** Each step form stays in sync and values persist when moving back and forth

```ts
const schemas = [stepOneSchema, stepTwoSchema]
const currentSchema = computed(() => toTypedSchema(schemas[currentStep.value - 1]))

const { handleSubmit, validate, values, isSubmitting } = useForm({
  validationSchema: currentSchema,
  initialValues,
  keepValuesOnUnmount: true,
})
```

### 4. Render the Current Step

```ts
const components = [StepOne, StepTwo]
const CurrentStepComponent = computed(() => components[currentStep.value - 1])
```

```vue
<BaseForm @submit.prevent="onSubmit">
    <component :is="CurrentStepComponent" />
    (...)
</BaseForm>
```

### 5. Handle Step Navigation

```ts
const nextStep = async () => {
  const { valid } = await validate()
  if (!valid) return
  currentStep.value++
}

const prevStep = () => currentStep.value--
```

### 6. Handle Submission

```ts
const onSubmit = handleSubmit(() => {
  alert(JSON.stringify(values, null, 2))
})
```

---

## Some notes

- Always **set `name` prop on input components to match schema keys**
- Avoid using `v-model` directly — `useField()` handles reactive binding
- Wrap each input in a VeeValidate-aware base component
- Keep schemas and initial values in centralized files
- i18n support is built-in via `t()` in schema rules

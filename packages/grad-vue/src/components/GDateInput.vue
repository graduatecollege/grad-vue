<script lang="ts">
/**
 * A date input component.
 *
 * This component is a wrapper around GTextInput with type="date" for
 * proper date selection using the browser's native date picker.
 *
 * In standard Vue usage, this registers with the nearest parent `GForm` via
 * injection. In custom-elements mode, use matching `form-key` values to pair
 * with a `GForm`.
 */
export default {};
</script>

<script setup lang="ts">
import GTextInput from "./GTextInput.vue";

type Props = {
    /**
     * Text input style variant
     * @demo
     */
    variant?: "default" | "compact";
    /**
     * CSS classes for a decorative leading icon
     * @demo
     */
    icon?: string;
    /**
     * Label
     * @demo Date Input
     */
    label?: string;
    /**
     * Placeholder text
     * @demo
     */
    placeholder?: string;
    /**
     * Disabled
     * @demo
     */
    disabled?: boolean;
    /**
     * Required
     * @demo
     */
    required?: boolean;

    /**
     * Error messages array (supports multiple validation errors)
     */
    errors?: string[];
    /**
     * Instructions
     * @demo
     */
    instructions?: string;
    /**
     * Name for form registration
     */
    name?: string;
    /**
     * Form channel key for custom elements mode
     */
    formKey?: string;
};

const props = withDefaults(defineProps<Props>(), {
    label: undefined,
    instructions: "",
    placeholder: "",
    disabled: false,
    required: false,
    errors: () => [],
    name: undefined,
    formKey: undefined,
});

const model = defineModel<string | null>({ type: String });
</script>

<template>
    <GTextInput
        v-model="model"
        :variant="variant"
        :icon="icon"
        :name="props.name"
        :label="props.label"
        :placeholder="props.placeholder"
        :disabled="props.disabled"
        :required="props.required"
        :errors="props.errors"
        :instructions="props.instructions"
        :form-key="props.formKey"
        type="date"
        v-bind="$attrs"
    />
</template>

<style>
g-date-input {
    display: block;
}
/* No additional styles needed, using GTextInput styles */
</style>


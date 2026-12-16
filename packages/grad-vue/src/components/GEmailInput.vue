<script lang="ts">
/**
 * An email input component.
 * 
 * This component is a wrapper around GTextInput with type="email" for
 * proper email validation and mobile keyboard optimization.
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
     * @demo Email Input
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
};

const props = withDefaults(defineProps<Props>(), {
    label: undefined,
    instructions: "",
    placeholder: "",
    disabled: false,
    required: false,
    errors: () => [],
    name: undefined,
});

const model = defineModel<string | null>({ type: String });
</script>

<template>
    <GTextInput
        v-model="model"
        :variant="variant"
        :icon="icon"
        :name="name"
        :label="label"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        :errors="errors"
        :instructions="instructions"
        type="email"
        v-bind="$attrs"
    />
</template>

<style>
g-email-input {
    display: block;
}
/* No additional styles needed, using GTextInput styles */
</style>


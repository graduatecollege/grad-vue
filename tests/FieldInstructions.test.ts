import { describe, expect, it } from "vitest";
import GCheckboxGroup from "../packages/grad-vue/src/components/GCheckboxGroup.vue";
import GDateRangeInput from "../packages/grad-vue/src/components/GDateRangeInput.vue";
import GFileInput from "../packages/grad-vue/src/components/GFileInput.vue";
import GMultiSelect from "../packages/grad-vue/src/components/GMultiSelect.vue";
import GTextInput from "../packages/grad-vue/src/components/GTextInput.vue";
import GTextarea from "../packages/grad-vue/src/components/GTextarea.vue";
import { mnt } from "./test-utils";

describe("Field instructions", () => {
    const options = [{ label: "One", value: "1" }, { label: "Two", value: "2" }];
    it.each([
        { name: "text", component: GTextInput },
        { name: "compact text", component: GTextInput, props: { variant: "compact" }, slot: true },
        { name: "textarea", component: GTextarea },
        { name: "compact textarea", component: GTextarea, props: { variant: "compact", maxlength: 20 }, slot: true },
        { name: "file", component: GFileInput },
        { name: "date range", component: GDateRangeInput },
        { name: "checkbox group", component: GCheckboxGroup, props: { options } },
        { name: "radio group", component: GCheckboxGroup, props: { options, radio: true } },
        { name: "multiselect", component: GMultiSelect, props: { options } },
    ])("places $name help below its field and before errors", ({ component, props, slot }) => {
        const helpText = "Field instructions";
        const wrapper = mnt(component, {
            props: { label: "Field", errors: ["Invalid value"], instructions: slot ? undefined : helpText, ...props },
            slots: slot ? { instructions: () => helpText } : undefined,
        });
        const root = wrapper.container.element();
        const help = wrapper.instance.getByText(helpText, { exact: true }).element();
        const error = wrapper.instance.getByText("Invalid value", { exact: true }).element();
        const fields = root.querySelectorAll("input, textarea");
        expect(fields.length).toBeGreaterThan(0);
        expect(help.id).toBeTruthy();
        for (const field of fields) {
            expect(field.compareDocumentPosition(help) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
            expect(help.getBoundingClientRect().top).toBeGreaterThan(field.getBoundingClientRect().bottom);
            expect(field.closest(`[aria-describedby~="${help.id}"]`)).not.toBeNull();
        }
        expect(help.compareDocumentPosition(error) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });
});
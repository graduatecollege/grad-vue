import { describe, expect, it } from "vitest";
import GTextInput from "../packages/grad-vue/src/components/GTextInput.vue";
import { mnt, testAccessibility } from "./test-utils";

describe("GTextInput", () => {
    describe("Functional Tests", () => {
        it("opts into compact styling independently of the decorative icon", async () => {
            const wrapper = mnt(GTextInput, { props: { label: "Distance", prefix: "~", suffix: "miles" } });
            const input = wrapper.instance.getByRole("textbox", { name: "Distance" }).element();
            const field = input.parentElement!;
            const radius = getComputedStyle(field).borderRadius;
            expect(field.querySelector(".g-text-input-icon")).toBeNull();
            expect(getComputedStyle(field).borderTopWidth).toBe("2px");

            wrapper.setProps({ icon: "fa-solid fa-location-dot" });
            await expect.element(wrapper.instance.locator(".fa-solid.fa-location-dot")).toHaveAttribute("aria-hidden", "true");
            expect(getComputedStyle(field).borderTopWidth).toBe("2px");

            wrapper.setProps({ variant: "compact" });
            await expect.poll(() => getComputedStyle(field).borderTopWidth).toBe("1px");
            expect(getComputedStyle(field).borderRadius).toBe(radius);
            for (const text of ["~", "miles"]) {
                const addon = wrapper.instance.getByText(text).element();
                expect(Math.abs(addon.getBoundingClientRect().height - field.clientHeight)).toBeLessThan(1);
            }
        });
        it("renders with placeholder", async () => {
            const wrapper = mnt(GTextInput, {
                props: {
                    label: "Text Input",
                    placeholder: "Enter text",
                    modelValue: "",
                },
            });

            const input = wrapper.instance.getByRole("textbox", { name: "Text Input" });
            await expect.element(input).toHaveAttribute("placeholder", "Enter text");
        });

        it("renders with disabled state", async () => {
            const wrapper = mnt(GTextInput, {
                props: {
                    label: "Text Input",
                    disabled: true,
                    modelValue: "",
                },
            });

            const input = wrapper.instance.getByRole("textbox", { name: "Text Input" });
            await expect.element(input).toBeDisabled();
        });

        it("sets required when required", async () => {
            const wrapper = mnt(GTextInput, {
                props: {
                    label: "Text Input",
                    required: true,
                    modelValue: "",
                },
            });

            const input = wrapper.instance.getByRole("textbox", { name: "Text Input" });
            await expect.element(input).toHaveAttribute("required");
        });

        it("renders with prefix", async () => {
            const wrapper = mnt(GTextInput, {
                props: {
                    label: "Text Input",
                    prefix: "$",
                    modelValue: "",
                },
            });

            await expect.element(wrapper.instance.getByText("$")).toBeInTheDocument();
        });

        it("renders with suffix", async () => {
            const wrapper = mnt(GTextInput, {
                props: {
                    label: "Text Input",
                    suffix: "USD",
                    modelValue: "",
                },
            });

            await expect.element(wrapper.instance.getByText("USD")).toBeInTheDocument();
        });

        it("renders with both prefix and suffix", async () => {
            const wrapper = mnt(GTextInput, {
                props: {
                    label: "Text Input",
                    prefix: "$",
                    suffix: "USD",
                    modelValue: "",
                },
            });

            await expect.element(wrapper.instance.getByText("$")).toBeInTheDocument();
            await expect.element(wrapper.instance.getByText("USD")).toBeInTheDocument();
        });
    });

    describe("Accessibility Tests", () => {
        it("with basic props", async () => {
            await testAccessibility(GTextInput, {
                label: "Text Input",
                placeholder: "Enter text",
                modelValue: "",
            });
        });

        it("with aria-label", async () => {
            await testAccessibility(GTextInput, {
                label: "Text Input",
                placeholder: "Enter text",
                modelValue: "",
                "aria-label": "Text input field",
            });
        });

        it("with error state", async () => {
            await testAccessibility(GTextInput, {
                label: "Text Input",
                error: "This field is required",
                modelValue: "",
                "aria-label": "Text input field",
            });
        });

        it("with label", async () => {
            await testAccessibility(GTextInput, {
                label: "Text Input",
                placeholder: "Enter text",
                modelValue: "",
            });
        });

        it("with label and instructions", async () => {
            await testAccessibility(GTextInput, {
                label: "Text Input",
                instructions: "Enter text here",
                placeholder: "Enter text",
            });
        });

        it("with label and instructions and error state", async () => {
            await testAccessibility(GTextInput, {
                label: "Text Input",
                instructions: "Enter text here",
                error: "This field has an error",
            });
        });

        it("with required", async () => {
            await testAccessibility(GTextInput, {
                label: "Text Input",
                required: true,
                modelValue: "",
            });
        });

        it("with prefix", async () => {
            await testAccessibility(GTextInput, {
                label: "Text Input",
                prefix: "$",
                modelValue: "",
            });
        });

        it("with suffix", async () => {
            await testAccessibility(GTextInput, {
                label: "Text Input",
                suffix: "USD",
                modelValue: "",
            });
        });

        it("with prefix and suffix", async () => {
            await testAccessibility(GTextInput, {
                label: "Text Input",
                prefix: "$",
                suffix: "USD",
                modelValue: "",
            });
        });
    });
});

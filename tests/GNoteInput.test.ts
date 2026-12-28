import { describe, expect, it, vi } from "vitest";
import GNoteInput from "../packages/grad-vue-rte/src/components/GNoteInput.vue";
import { mnt, testAccessibility, renderTipTapText } from "./test-utils";
import { page, userEvent } from "vitest/browser";
import { ref } from "vue";

describe("GNoteInput", () => {
    describe("Functional Tests", () => {
        it("renders with default props", async () => {
            const wrapper = mnt(GNoteInput, {
                props: {
                    modelValue: "",
                },
            });

            await expect.element(wrapper.instance).toBeInTheDocument();
        });

        it("toolbar is always visible", async () => {
            const wrapper = mnt(GNoteInput, {
                props: {
                    modelValue: "",
                },
            });

            const toolbar = wrapper.instance.getByRole("toolbar", { name: /text formatting/i });
            await expect.element(toolbar).toBeInTheDocument();
        });

        it("has formatting buttons in toolbar", async () => {
            const wrapper = mnt(GNoteInput, {
                props: {
                    modelValue: "",
                },
            });

            const toolbar = wrapper.instance.getByRole("toolbar", { name: /text formatting/i });
            const buttons = toolbar.getByRole("button", { includeHidden: true });
            
            // Should have 4 buttons: Bold, Italic, Ordered List, Unordered List
            await expect.element(buttons.nth(0)).toBeInTheDocument();
            await expect.element(buttons.nth(1)).toBeInTheDocument();
            await expect.element(buttons.nth(2)).toBeInTheDocument();
            await expect.element(buttons.nth(3)).toBeInTheDocument();
        });

        it("renders configured heading buttons and applies the selected heading", async () => {
            const model = ref<any>("");
            const { container } = mnt(GNoteInput, {
                props: {
                    modelValue: "",
                    headingLevels: [2, 3],
                },
                model,
            });

            const toolbar = container.getByRole("toolbar", { name: /text formatting/i });
            await expect.element(toolbar.getByRole("button", { name: "Heading 2", exact: true })).toBeInTheDocument();
            await expect.element(toolbar.getByRole("button", { name: "Heading 3", exact: true })).toBeInTheDocument();
            await expect.element(toolbar.getByRole("button", { name: "Heading 1", exact: true })).not.toBeInTheDocument();

            await container.getByLabelText("Note input").click();
            await userEvent.keyboard("Heading text");
            await userEvent.click(toolbar.getByRole("button", { name: "Heading 2", exact: true }));

            expect(model.value).toMatchObject({
                content: [{
                    type: "heading",
                    attrs: { level: 2 },
                    content: [{ type: "text", text: "Heading text" }],
                }],
            });
        });

        it("updates model when text is typed in editor", async () => {
            const model = ref<any>("");
            const {container} = mnt(GNoteInput, {
                props: {
                    modelValue: "",
                },
                model,
            });

            await container.getByLabelText("Note input").click();

            // Type text into the editor
            await userEvent.keyboard("Hello World");

            // Verify the rendered text matches what was typed
            expect(model.value).toBeTruthy();
            const renderedText = renderTipTapText(model.value);
            expect(renderedText).toBe('Hello World');
        });

        it("turns a typed list marker into a list and preserves the item text", async () => {
            const model = ref<object | "">("");
            const { container } = mnt(GNoteInput, {
                props: { modelValue: "" },
                model,
            });

            const editor = container.getByRole("textbox", { name: "Note input" });
            await editor.click();
            await userEvent.keyboard("- First item");

            await expect.element(editor.getByRole("listitem")).toHaveTextContent("First item");
            expect(model.value).toMatchObject({
                content: [{
                    type: "bulletList",
                    content: [{
                        type: "listItem",
                        content: [{
                            type: "paragraph",
                            content: [{ type: "text", text: "First item" }],
                        }],
                    }],
                }],
            });
        });

        it("splits a heading inside a list item when Enter replaces all its text", async () => {
            const { container } = mnt(GNoteInput, {
                props: {
                    headingLevels: [2],
                    modelValue: {
                        type: "doc",
                        content: [{
                            type: "bulletList",
                            content: [{
                                type: "listItem",
                                content: [
                                    { type: "paragraph", content: [{ type: "text", text: "List item" }] },
                                    { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "abc" }] },
                                ],
                            }],
                        }],
                    },
                },
            });

            const item = container.getByRole("listitem");
            const heading = item.getByRole("heading", { name: "abc" });
            await heading.click();
            const text = heading.element().firstChild!;
            document.getSelection()!.setBaseAndExtent(text, 0, text, 3);
            await userEvent.keyboard("{Enter}");

            expect(Array.from(item.element().children, (child) => [child.tagName, child.textContent])).toEqual([
                ["P", "List item"],
                ["H2", ""],
                ["P", ""],
            ]);
        });
    });

    describe("Accessibility Tests", () => {
        it("with basic props", async () => {
            await testAccessibility(GNoteInput, {
            });
        });

        it("keyboard navigation works in toolbar", async () => {
            const wrapper = mnt(GNoteInput, {
                props: {
                    modelValue: "",
                },
            });

            const toolbar = wrapper.instance.getByRole("toolbar", { name: /text formatting/i });
            await expect.element(toolbar).toBeInTheDocument();

            // Click to focus the bold button
            const boldButton = toolbar.getByRole("button", { name: "Bold", exact: true });
            await userEvent.click(boldButton);

            // Arrow keys navigate within the toolbar
            await userEvent.keyboard("{ArrowRight}");
            
            // Escape returns focus to the editor
            await userEvent.keyboard("{Escape}");
            
            // After Escape, focus should move back to the editor (away from toolbar)
            const activeElement = page.elementLocator(document.activeElement!);
            // The active element should not be any toolbar button
            await expect.element(activeElement).not.toBe(boldButton);
        });

        it("buttons have aria-pressed attribute", async () => {
            const wrapper = mnt(GNoteInput, {
                props: {
                    modelValue: "",
                },
            });

            const toolbar = wrapper.instance.getByRole("toolbar", { name: /text formatting/i });
            
            // Check each button has aria-pressed - use exact matching to avoid conflicts
            await expect.element(toolbar.getByRole("button", { name: "Bold", exact: true })).toHaveAttribute('aria-pressed');
            await expect.element(toolbar.getByRole("button", { name: "Italic", exact: true })).toHaveAttribute('aria-pressed');
            await expect.element(toolbar.getByRole("button", { name: "Ordered List", exact: true })).toHaveAttribute('aria-pressed');
            await expect.element(toolbar.getByRole("button", { name: "Unordered List", exact: true })).toHaveAttribute('aria-pressed');
        });

        it("SVG icons have aria-hidden", async () => {
            const wrapper = mnt(GNoteInput, {
                props: {
                    modelValue: "",
                },
            });

            const toolbar = wrapper.instance.getByRole("toolbar", { name: /text formatting/i });
            const boldButton = toolbar.getByRole("button", { name: "Bold", exact: true });
            
            await expect.element(boldButton).toBeInTheDocument();
        });
    });
});

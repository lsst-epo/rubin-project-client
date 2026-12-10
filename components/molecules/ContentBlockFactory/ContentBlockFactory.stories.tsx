import type { Meta, StoryObj } from "@storybook/react";
import ContentBlockFactory from "./ContentBlockFactory";

const meta: Meta<typeof ContentBlockFactory> = {
  title: "Molecules/ContentBlockFactory",
  component: ContentBlockFactory,
  args: {
    type: "text",
    pageId: "1",
    data: {
      id: "block-1",
      typeHandle: "text",
      text: "<p>This content block is rendered dynamically via <code>ContentBlockFactory</code> based on its Craft <code>typeHandle</code>.</p>",
    },
  },
};

export default meta;

type Story = StoryObj<typeof ContentBlockFactory>;

export const TextBlock: Story = {};

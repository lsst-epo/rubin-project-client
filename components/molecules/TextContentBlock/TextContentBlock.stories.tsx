import type { Meta, StoryObj } from "@storybook/react";
import TextContentBlock from "./TextContentBlock";

const meta: Meta<typeof TextContentBlock> = {
  title: "Molecules/TextContentBlock",
  component: TextContentBlock,
  args: {
    text: "<p>Located on a mountaintop in Chile, NSF–DOE Vera C. Rubin Observatory is <strong>capturing the cosmos</strong> in exquisite detail.</p>",
  },
};

export default meta;

type Story = StoryObj<typeof TextContentBlock>;

export const Default: Story = {};

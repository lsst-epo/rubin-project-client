import type { Meta, StoryObj } from "@storybook/react";
import Translate from "./Translate";

const meta: Meta<typeof Translate> = {
  title: "Atomic/Translate",
  component: Translate,
  args: {
    translate: "homepage",
  },
};

export default meta;

type Story = StoryObj<typeof Translate>;

export const Default: Story = {};

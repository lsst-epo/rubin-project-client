import type { Meta, StoryObj } from "@storybook/react";
import RichText from "./RichText";

const meta: Meta<typeof RichText> = {
  title: "Atomic/RichText",
  component: RichText,
  args: {
    html: '<p>Located on a mountaintop in Chile, NSF–DOE Vera C. Rubin Observatory is <strong>capturing the cosmos</strong> in exquisite detail. Learn more at <a href="https://rubinobservatory.org">rubinobservatory.org</a>.</p>',
  },
};

export default meta;

type Story = StoryObj<typeof RichText>;

export const Default: Story = {};

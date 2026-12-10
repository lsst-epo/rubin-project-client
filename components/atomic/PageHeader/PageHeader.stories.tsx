import type { Meta, StoryObj } from "@storybook/react";
import PageHeader from "./PageHeader";

const meta: Meta<typeof PageHeader> = {
  title: "Atomic/PageHeader",
  component: PageHeader,
  args: {
    eyebrow: "NSF–DOE Vera C. Rubin Observatory",
    title: "Capturing the Cosmos",
    description:
      "Using the largest camera ever built, Rubin is repeatedly scanning the sky for 10 years to create an ultra-wide, ultra-high-definition time-lapse record of our Universe.",
  },
};

export default meta;

type Story = StoryObj<typeof PageHeader>;

export const Default: Story = {
  args: {
    variant: "default",
  },
};

export const Hero: Story = {
  args: {
    variant: "hero",
  },
};

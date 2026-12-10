import type { Meta, StoryObj } from "@storybook/react";
import Banner from "./Banner";

const meta: Meta<typeof Banner> = {
  title: "Atomic/Banner",
  component: Banner,
  args: {
    text: "This page is not yet available in your selected language. Showing the English version.",
    theme: "info",
  },
};

export default meta;

type Story = StoryObj<typeof Banner>;

export const Info: Story = {};

export const Warning: Story = {
  args: {
    theme: "warning",
    stickyPosition: "bottom",
  },
};

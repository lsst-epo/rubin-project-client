import type { Meta, StoryObj } from "@storybook/react";
import NavButtons from "./NavButtons";

const meta: Meta<typeof NavButtons> = {
  title: "Molecules/NavButtons",
  component: NavButtons,
  args: {
    linkLeft: "upcoming",
    linkRight: "past",
    textLeft: "Upcoming Events",
    textRight: "Past Events",
  },
};

export default meta;

type Story = StoryObj<typeof NavButtons>;

export const Default: Story = {};

import type { Meta, StoryObj } from "@storybook/react";
import Breadcrumbs from "./Breadcrumbs";

const meta: Meta<typeof Breadcrumbs> = {
  title: "Atomic/Breadcrumbs",
  component: Breadcrumbs,
  args: {
    locale: "en",
    breadcrumbs: [
      { id: "1", title: "Explore", uri: "explore" },
      { id: "2", title: "How Rubin Works", uri: "explore/how-rubin-works" },
      {
        id: "3",
        title: "Rubin Technology",
        uri: "explore/how-rubin-works/technology",
      },
    ],
  },
};

export default meta;

type Story = StoryObj<typeof Breadcrumbs>;

export const Default: Story = {};

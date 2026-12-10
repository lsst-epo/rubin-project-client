import type { Meta, StoryObj } from "@storybook/react";
import PageTemplate from "./PageTemplate";
import { getDefaultPageData } from "@/lib/api/defaults";

const meta: Meta<typeof PageTemplate> = {
  title: "Templates/PageTemplate",
  component: PageTemplate,
  args: {
    locale: "en",
    breadcrumbs: [
      { id: "1", title: "Explore", uri: "explore" },
      { id: "2", title: "Science Goals", uri: "explore/science-goals" },
    ],
    data: getDefaultPageData("explore/science-goals", "en"),
  },
};

export default meta;

type Story = StoryObj<typeof PageTemplate>;

export const Default: Story = {};

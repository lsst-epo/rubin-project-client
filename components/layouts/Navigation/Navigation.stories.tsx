import type { Meta, StoryObj } from "@storybook/react";
import Navigation from "./Navigation";
import { DEFAULT_HEADER_NAV_ITEMS } from "@/lib/api/defaults";

const meta: Meta<typeof Navigation> = {
  title: "Layouts/Navigation",
  component: Navigation,
  args: {
    locale: "en",
    items: DEFAULT_HEADER_NAV_ITEMS.en,
  },
  decorators: [
    (Story) => (
      <div
        style={{
          backgroundColor: "#0c4a47",
          padding: "1.5rem",
          minHeight: "16rem",
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof Navigation>;

export const Default: Story = {};

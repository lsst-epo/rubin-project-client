import type { Meta, StoryObj } from "@storybook/react";
import Header from "./Header";
import { DEFAULT_HEADER_NAV_ITEMS } from "@/lib/api/defaults";

const meta: Meta<typeof Header> = {
  title: "Layouts/Header",
  component: Header,
  args: {
    locale: "en",
    navItems: DEFAULT_HEADER_NAV_ITEMS.en,
  },
};

export default meta;

type Story = StoryObj<typeof Header>;

export const English: Story = {};

export const Spanish: Story = {
  args: {
    locale: "es",
    navItems: DEFAULT_HEADER_NAV_ITEMS.es,
  },
};

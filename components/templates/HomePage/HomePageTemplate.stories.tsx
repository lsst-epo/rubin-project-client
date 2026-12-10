import type { Meta, StoryObj } from "@storybook/react";
import HomePageTemplate from "./HomePageTemplate";
import { getDefaultHomepageData } from "@/lib/api/defaults";

const meta: Meta<typeof HomePageTemplate> = {
  title: "Templates/HomePageTemplate",
  component: HomePageTemplate,
  args: {
    locale: "en",
    data: getDefaultHomepageData("en"),
  },
};

export default meta;

type Story = StoryObj<typeof HomePageTemplate>;

export const English: Story = {};

export const Spanish: Story = {
  args: {
    locale: "es",
    data: getDefaultHomepageData("es"),
  },
};

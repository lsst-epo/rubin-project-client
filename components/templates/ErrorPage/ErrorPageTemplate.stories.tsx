import type { Meta, StoryObj } from "@storybook/react";
import ErrorPageTemplate from "./ErrorPageTemplate";

const meta: Meta<typeof ErrorPageTemplate> = {
  title: "Templates/ErrorPageTemplate",
  component: ErrorPageTemplate,
  args: {
    data: {
      id: "404",
      title: "Page Not Found",
      text: "<p>The page you are looking for could not be found.</p>",
    },
  },
};

export default meta;

type Story = StoryObj<typeof ErrorPageTemplate>;

export const Default: Story = {};

import type { Meta, StoryObj } from "@storybook/react";
import Footer from "./Footer";
import { DEFAULT_FOOTER_DATA } from "@/lib/api/defaults";

const meta: Meta<typeof Footer> = {
  title: "Layouts/Footer",
  component: Footer,
  args: {
    data: DEFAULT_FOOTER_DATA,
  },
};

export default meta;

type Story = StoryObj<typeof Footer>;

export const Default: Story = {};

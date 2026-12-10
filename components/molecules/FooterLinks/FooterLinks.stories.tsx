import type { Meta, StoryObj } from "@storybook/react";
import FooterLinks from "./FooterLinks";
import { DEFAULT_FOOTER_DATA } from "@/lib/api/defaults";

const meta: Meta<typeof FooterLinks> = {
  title: "Molecules/FooterLinks",
  component: FooterLinks,
  args: {
    links: DEFAULT_FOOTER_DATA.links,
  },
};

export default meta;

type Story = StoryObj<typeof FooterLinks>;

export const Default: Story = {};

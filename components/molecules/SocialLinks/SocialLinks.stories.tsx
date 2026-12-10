import type { Meta, StoryObj } from "@storybook/react";
import SocialLinks from "./SocialLinks";
import { DEFAULT_FOOTER_DATA } from "@/lib/api/defaults";

const meta: Meta<typeof SocialLinks> = {
  title: "Molecules/SocialLinks",
  component: SocialLinks,
  args: {
    socials: DEFAULT_FOOTER_DATA.socials,
  },
};

export default meta;

type Story = StoryObj<typeof SocialLinks>;

export const Default: Story = {};

import type { Meta, StoryObj } from "@storybook/react";
import BrandLogo from "./BrandLogo";

const meta: Meta<typeof BrandLogo> = {
  title: "Atomic/BrandLogo",
  component: BrandLogo,
  parameters: {
    backgrounds: {
      default: "dark",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#0c4a47", padding: "1.5rem" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof BrandLogo>;

export const Default: Story = {};

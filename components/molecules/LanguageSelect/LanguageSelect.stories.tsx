import type { Meta, StoryObj } from "@storybook/react";
import LanguageSelect from "./LanguageSelect";

const meta: Meta<typeof LanguageSelect> = {
  title: "Molecules/LanguageSelect",
  component: LanguageSelect,
  args: {
    locale: "en",
    currentPath: "/",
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

type Story = StoryObj<typeof LanguageSelect>;

export const Default: Story = {};

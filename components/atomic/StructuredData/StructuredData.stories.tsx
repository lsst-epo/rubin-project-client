import type { Meta, StoryObj } from "@storybook/react";
import StructuredData from "./StructuredData";

const meta: Meta<typeof StructuredData> = {
  title: "Atomic/StructuredData",
  component: StructuredData,
  args: {
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Vera C. Rubin Observatory",
      url: "https://rubinobservatory.org",
    },
  },
};

export default meta;

type Story = StoryObj<typeof StructuredData>;

export const Default: Story = {};

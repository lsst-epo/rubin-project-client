import type { Meta, StoryObj } from "@storybook/react";
import PageWrapper from "./PageWrapper";

const meta: Meta<typeof PageWrapper> = {
  title: "Layouts/PageWrapper",
  component: PageWrapper,
  args: {
    locale: "en",
    children: (
      <div>
        <h2>Starter Page Content</h2>
        <p>
          This layout wraps pages with the Rubin Observatory Header, centered
          main region, and NSF–DOE Footer.
        </p>
      </div>
    ),
  },
};

export default meta;

type Story = StoryObj<typeof PageWrapper>;

export const Default: Story = {};

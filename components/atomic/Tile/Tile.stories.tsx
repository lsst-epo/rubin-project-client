import type { Meta, StoryObj } from "@storybook/react";
import Tile from "./Tile";

const meta: Meta<typeof Tile> = {
  title: "Atomic/Tile",
  component: Tile,
  args: {
    pretitle: "Explore",
    title: "Legacy Survey of Space and Time (LSST)",
    subtitle: "10-year Cosmic Survey",
    text: "Rubin Observatory will conduct an unprecedented decade-long survey of the optical sky.",
    link: "/explore/how-rubin-works/lsst",
    footer: {
      button: "Read more",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Tile>;

export const Default: Story = {};

export const Featured: Story = {
  args: {
    isFeature: true,
  },
};

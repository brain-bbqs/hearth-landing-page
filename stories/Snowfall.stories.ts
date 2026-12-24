import type { Meta, StoryObj } from "@storybook/html-vite";
import { createSnowfall } from "../src/components/snowfall";

const meta: Meta = {
  title: "Components/Snowfall",
  render: () => createSnowfall(),
};

export default meta;

type Story = StoryObj;

// The story skips the date check in src/main.ts, so the snow can be seen all year.
export const Falling: Story = {};

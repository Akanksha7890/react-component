import React from "react";
import { DataTable } from "./DataTable";
import { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof DataTable> = {
  title: "Components/DataTable",
  component: DataTable,
};
export default meta;
type Story = StoryObj<typeof DataTable>;

const sampleData = [
  { id: 1, name: "Akanksha", age: 22 },
  { id: 2, name: "Rahul", age: 25 },
  { id: 3, name: "Sneha", age: 21 },
];

export const Default: Story = {
  args: { data: sampleData },
};

export const Loading: Story = {
  args: { data: [], loading: true },
};

export const Empty: Story = {
  args: { data: [] },
};

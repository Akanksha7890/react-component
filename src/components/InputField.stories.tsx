import React from "react";
import { InputField } from "./InputField";
import { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
};
export default meta;
type Story = StoryObj<typeof InputField>;

export const Default: Story = {
  args: {
    label: "Username",
    placeholder: "Enter username",
    helperText: "Helper text",
    size: "md",
    variant: "outlined",
  },
};

export const PasswordField: Story = {
  args: {
    label: "Password",
    placeholder: "Enter password",
    type: "password",
    clearable: true,
    size: "md",
    variant: "outlined",
  },
};

export const InvalidField: Story = {
  args: {
    label: "Email",
    placeholder: "Enter email",
    invalid: true,
    errorMessage: "Invalid email",
    size: "md",
    variant: "outlined",
  },
};

export const LoadingField: Story = {
  args: {
    label: "Username",
    placeholder: "Enter username",
    loading: true,
    size: "md",
    variant: "outlined",
  },
};

export const DisabledField: Story = {
  args: {
    label: "Username",
    placeholder: "Enter username",
    disabled: true,
    size: "md",
    variant: "outlined",
  },
};

import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/FileInput',
  tags: ['autodocs'],
  parameters: {
    server: { id: 'FileInput' },
  },
  argTypes: {
    label: { control: 'text' },
    labelHelpText: { control: 'text' },
    helperText: { control: 'text' },
    buttonText: { control: 'text' },
    placeholderText: { control: 'text' },
    name: { control: 'text' },
    accept: { control: 'text' },
    multiple: { control: 'boolean' },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    _snippet: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  tags: ['!autodocs'],
  args: { _snippet: 'true' },
};

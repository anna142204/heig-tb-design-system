import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/DatePicker',
  tags: ['autodocs'],
  parameters: {
    server: { id: 'DatePicker' },
  },
  argTypes: {
    type: { control: 'select', options: ['columns', 'calendar'] },
    label: { control: 'text' },
    labelHelpText: { control: 'text' },
    helperText: { control: 'text' },
    placeholder: { control: 'text' },
    name: { control: 'text' },
    value: { control: 'text' },
    width: { control: 'text' },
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

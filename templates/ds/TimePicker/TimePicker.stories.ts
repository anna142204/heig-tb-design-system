import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/TimePicker',
  tags: ['autodocs'],
  parameters: {
    server: { id: 'TimePicker' },
  },
  argTypes: {
    state: { control: 'select', options: ['primary', 'success', 'danger'] },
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
  args: { state: 'primary', _snippet: 'true' },
};

export const Primary: Story = {
  tags: ['!dev'],
  parameters: docsParams('TimePicker', { state: 'primary' }),
  args: { state: 'primary' },
};

export const Success: Story = {
  tags: ['!dev'],
  parameters: docsParams('TimePicker', { state: 'success' }),
  args: { state: 'success' },
};

export const Danger: Story = {
  tags: ['!dev'],
  parameters: docsParams('TimePicker', { state: 'danger' }),
  args: { state: 'danger' },
};

import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/Checkbox',
  tags: ['autodocs'],
  parameters: {
    server: { id: 'Checkbox' },
  },
  argTypes: {
    type: { control: 'select', options: ['checkbox', 'radio'] },
    label: { control: 'text' },
    helpText: { control: 'text' },
    name: { control: 'text' },
    value: { control: 'text' },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    checked: { control: 'boolean' },
    _snippet: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  tags: ['!autodocs'],
  args: { type: 'checkbox', _snippet: 'true' },
};

export const Checkbox: Story = {
  tags: ['!dev'],
  parameters: docsParams('Checkbox', { type: 'checkbox' }),
  args: { type: 'checkbox' },
};

export const Radio: Story = {
  tags: ['!dev'],
  parameters: docsParams('Checkbox', { type: 'radio' }),
  args: { type: 'radio' },
};

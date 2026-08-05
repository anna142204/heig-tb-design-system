import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/ToggleSwitch',
  tags: ['autodocs'],
  parameters: {
    server: { id: 'ToggleSwitch' },
  },
  argTypes: {
    size: { control: 'select', options: ['base', 'lg'] },
    label: { control: 'text' },
    name: { control: 'text' },
    value: { control: 'text' },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    _snippet: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  tags: ['!autodocs'],
  args: { size: 'base', _snippet: 'true' },
};

export const Base: Story = {
  tags: ['!dev'],
  parameters: docsParams('ToggleSwitch', { size: 'base' }),
  args: { size: 'base' },
};

export const Lg: Story = {
  tags: ['!dev'],
  parameters: docsParams('ToggleSwitch', { size: 'lg' }),
  args: { size: 'lg' },
};

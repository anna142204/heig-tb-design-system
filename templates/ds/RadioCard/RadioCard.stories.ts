import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/RadioCard',
  tags: ['autodocs'],
  parameters: {
    server: { id: 'RadioCard' },
  },
  argTypes: {
    iconColor: { control: 'select', options: ['brand', 'warning', 'danger'] },
    label: { control: 'text' },
    name: { control: 'text' },
    value: { control: 'text' },
    icon: { control: 'select', options: [null, 'circle-alert', 'triangle-alert', 'truck', 'house', 'user'] },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    _snippet: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  tags: ['!autodocs'],
  args: { iconColor: 'brand', _snippet: 'true' },
};

export const Brand: Story = {
  tags: ['!dev'],
  parameters: docsParams('RadioCard', { iconColor: 'brand' }),
  args: { iconColor: 'brand' },
};

export const Warning: Story = {
  tags: ['!dev'],
  parameters: docsParams('RadioCard', { iconColor: 'warning' }),
  args: { iconColor: 'warning' },
};

export const Danger: Story = {
  tags: ['!dev'],
  parameters: docsParams('RadioCard', { iconColor: 'danger' }),
  args: { iconColor: 'danger' },
};

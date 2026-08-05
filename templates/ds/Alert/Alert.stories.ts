import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/Alert',
  tags: ['autodocs'],
  parameters: {
    server: { id: 'Alert' },
  },
  argTypes: {
    color: { control: 'select', options: ['info', 'success', 'warning', 'danger', 'neutral'] },
    variant: { control: 'select', options: ['default', 'banner'] },
    icon: { control: 'select', options: [null, 'info', 'circle-check', 'triangle-alert', 'circle-x', 'circle-alert'] },
    label: { control: 'text' },
    title: { control: 'text' },
    dismissible: { control: 'boolean' },
    _snippet: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  tags: ['!autodocs'],
  args: { color: 'info', _snippet: 'true' },
};

export const Info: Story = {
  tags: ['!dev'],
  parameters: docsParams('Alert', { color: 'info' }),
  args: { color: 'info' },
};

export const Success: Story = {
  tags: ['!dev'],
  parameters: docsParams('Alert', { color: 'success' }),
  args: { color: 'success' },
};

export const Warning: Story = {
  tags: ['!dev'],
  parameters: docsParams('Alert', { color: 'warning' }),
  args: { color: 'warning' },
};

export const Danger: Story = {
  tags: ['!dev'],
  parameters: docsParams('Alert', { color: 'danger' }),
  args: { color: 'danger' },
};

export const Neutral: Story = {
  tags: ['!dev'],
  parameters: docsParams('Alert', { color: 'neutral' }),
  args: { color: 'neutral' },
};

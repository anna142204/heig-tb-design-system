import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/AlertPill',
  tags: ['autodocs'],
  parameters: {
    server: { id: 'AlertPill' },
  },
  argTypes: {
    color: { control: 'select', options: ['info', 'success', 'warning', 'danger', 'neutral'] },
    badge: { control: 'text' },
    label: { control: 'text' },
    href: { control: 'text' },
    linkAction: { control: 'text' },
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
  parameters: docsParams('AlertPill', { color: 'info' }),
  args: { color: 'info' },
};

export const Success: Story = {
  tags: ['!dev'],
  parameters: docsParams('AlertPill', { color: 'success' }),
  args: { color: 'success' },
};

export const Warning: Story = {
  tags: ['!dev'],
  parameters: docsParams('AlertPill', { color: 'warning' }),
  args: { color: 'warning' },
};

export const Danger: Story = {
  tags: ['!dev'],
  parameters: docsParams('AlertPill', { color: 'danger' }),
  args: { color: 'danger' },
};

export const Neutral: Story = {
  tags: ['!dev'],
  parameters: docsParams('AlertPill', { color: 'neutral' }),
  args: { color: 'neutral' },
};

import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/Badge',
  tags: ['autodocs'],
  parameters: {
    server: { id: 'Badge' },
  },
  argTypes: {
    color: { control: 'select', options: ['brand', 'neutral', 'success', 'warning', 'danger', 'info'] },
    size: { control: 'select', options: ['medium', 'small', 'pill'] },
    icon: { control: 'select', options: [null, 'clock', 'x', 'check', 'circle'] },
    label: { control: 'text' },
    pill: { control: 'boolean' },
    dismissible: { control: 'boolean' },
    _snippet: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  tags: ['!autodocs'],
  args: { color: 'brand', size: 'medium', _snippet: 'true' },
};

export const Brand: Story = {
  tags: ['!dev'],
  parameters: docsParams('Badge', { color: 'brand', size: 'medium' }),
  args: { color: 'brand', size: 'medium' },
};

export const Neutral: Story = {
  tags: ['!dev'],
  parameters: docsParams('Badge', { color: 'neutral', size: 'medium' }),
  args: { color: 'neutral', size: 'medium' },
};

export const Success: Story = {
  tags: ['!dev'],
  parameters: docsParams('Badge', { color: 'success', size: 'medium' }),
  args: { color: 'success', size: 'medium' },
};

export const Warning: Story = {
  tags: ['!dev'],
  parameters: docsParams('Badge', { color: 'warning', size: 'medium' }),
  args: { color: 'warning', size: 'medium' },
};

export const Danger: Story = {
  tags: ['!dev'],
  parameters: docsParams('Badge', { color: 'danger', size: 'medium' }),
  args: { color: 'danger', size: 'medium' },
};

export const Info: Story = {
  tags: ['!dev'],
  parameters: docsParams('Badge', { color: 'info', size: 'medium' }),
  args: { color: 'info', size: 'medium' },
};

export const Medium: Story = {
  tags: ['!dev'],
  parameters: docsParams('Badge', { size: 'medium', color: 'brand' }),
  args: { size: 'medium', color: 'brand' },
};

export const Small: Story = {
  tags: ['!dev'],
  parameters: docsParams('Badge', { size: 'small', color: 'brand' }),
  args: { size: 'small', color: 'brand' },
};

export const Pill: Story = {
  tags: ['!dev'],
  parameters: docsParams('Badge', { size: 'pill', color: 'brand' }),
  args: { size: 'pill', color: 'brand' },
};

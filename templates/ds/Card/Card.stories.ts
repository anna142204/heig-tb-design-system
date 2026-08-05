import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/Card',
  tags: ['autodocs'],
  parameters: {
    server: { id: 'Card' },
  },
  argTypes: {
    type: { control: 'select', options: ['filled', 'elevated', 'outlined'] },
    headline: { control: 'text' },
    subhead: { control: 'text' },
    showFooter: { control: 'boolean' },
    _snippet: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  tags: ['!autodocs'],
  args: { type: 'filled', _snippet: 'true' },
};

export const Filled: Story = {
  tags: ['!dev'],
  parameters: docsParams('Card', { type: 'filled' }),
  args: { type: 'filled' },
};

export const Elevated: Story = {
  tags: ['!dev'],
  parameters: docsParams('Card', { type: 'elevated' }),
  args: { type: 'elevated' },
};

export const Outlined: Story = {
  tags: ['!dev'],
  parameters: docsParams('Card', { type: 'outlined' }),
  args: { type: 'outlined' },
};

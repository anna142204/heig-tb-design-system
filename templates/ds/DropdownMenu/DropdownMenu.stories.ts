import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/DropdownMenu',
  tags: ['autodocs'],
  parameters: {
    server: { id: 'DropdownMenu' },
  },
  argTypes: {
    label: { control: 'text' },
    variant: { control: 'select', options: ['primary', 'secondary', 'tertiary', 'danger', 'ghost'] },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    items: { control: 'text' },
    _snippet: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  tags: ['!autodocs'],
  args: { _snippet: 'true' },
};

import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/IconButton',
  tags: ['autodocs'],
  parameters: {
    server: { id: 'IconButton' },
  },
  argTypes: {
    size: { control: 'select', options: ['xs', 'small', 'medium', 'large'] },
    variant: { control: 'select', options: ['ghost', 'muted', 'tertiary'] },
    icon: { control: 'select', options: [null, 'ellipsis-vertical', 'x', 'square-arrow-out-up-right', 'list'] },
    label: { control: 'text' },
    href: { control: 'text' },
    _snippet: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  tags: ['!autodocs'],
  args: { size: 'medium', variant: 'muted', _snippet: 'true' },
};

export const Xs: Story = {
  tags: ['!dev'],
  parameters: docsParams('IconButton', { size: 'xs', variant: 'muted' }),
  args: { size: 'xs', variant: 'muted' },
};

export const Small: Story = {
  tags: ['!dev'],
  parameters: docsParams('IconButton', { size: 'small', variant: 'muted' }),
  args: { size: 'small', variant: 'muted' },
};

export const Medium: Story = {
  tags: ['!dev'],
  parameters: docsParams('IconButton', { size: 'medium', variant: 'muted' }),
  args: { size: 'medium', variant: 'muted' },
};

export const Large: Story = {
  tags: ['!dev'],
  parameters: docsParams('IconButton', { size: 'large', variant: 'muted' }),
  args: { size: 'large', variant: 'muted' },
};

export const Ghost: Story = {
  tags: ['!dev'],
  parameters: docsParams('IconButton', { variant: 'ghost', size: 'medium' }),
  args: { variant: 'ghost', size: 'medium' },
};

export const Muted: Story = {
  tags: ['!dev'],
  parameters: docsParams('IconButton', { variant: 'muted', size: 'medium' }),
  args: { variant: 'muted', size: 'medium' },
};

export const Tertiary: Story = {
  tags: ['!dev'],
  parameters: docsParams('IconButton', { variant: 'tertiary', size: 'medium' }),
  args: { variant: 'tertiary', size: 'medium' },
};

import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/Button',
  tags: ['autodocs'],
  parameters: {
    server: { id: 'Button' },
  },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'tertiary', 'danger', 'ghost'] },
    size: { control: 'select', options: ['xs', 'small', 'medium', 'large'] },
    iconLeft: { control: 'select', options: [null, 'plus', 'check', 'x', 'trash', 'pen-to-square', 'arrow-right', 'arrow-left', 'eye', 'filter', 'sliders', 'gear', 'settings'] },
    iconRight: { control: 'select', options: [null, 'arrow-right', 'chevron-right', 'x', 'check'] },
    type: { control: 'select', options: ['button', 'submit', 'reset'] },
    label: { control: 'text' },
    href: { control: 'text' },
    disabled: { control: 'boolean' },
    hideLabelMobile: { control: 'boolean' },
    _snippet: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  tags: ['!autodocs'],
  args: { variant: 'primary', size: 'medium', _snippet: 'true' },
};

export const Primary: Story = {
  tags: ['!dev'],
  parameters: docsParams('Button', { variant: 'primary', size: 'medium' }),
  args: { variant: 'primary', size: 'medium' },
};

export const Secondary: Story = {
  tags: ['!dev'],
  parameters: docsParams('Button', { variant: 'secondary', size: 'medium' }),
  args: { variant: 'secondary', size: 'medium' },
};

export const Tertiary: Story = {
  tags: ['!dev'],
  parameters: docsParams('Button', { variant: 'tertiary', size: 'medium' }),
  args: { variant: 'tertiary', size: 'medium' },
};

export const Danger: Story = {
  tags: ['!dev'],
  parameters: docsParams('Button', { variant: 'danger', size: 'medium' }),
  args: { variant: 'danger', size: 'medium' },
};

export const Ghost: Story = {
  tags: ['!dev'],
  parameters: docsParams('Button', { variant: 'ghost', size: 'medium' }),
  args: { variant: 'ghost', size: 'medium' },
};

export const Xs: Story = {
  tags: ['!dev'],
  parameters: docsParams('Button', { size: 'xs', variant: 'primary' }),
  args: { size: 'xs', variant: 'primary' },
};

export const Small: Story = {
  tags: ['!dev'],
  parameters: docsParams('Button', { size: 'small', variant: 'primary' }),
  args: { size: 'small', variant: 'primary' },
};

export const Medium: Story = {
  tags: ['!dev'],
  parameters: docsParams('Button', { size: 'medium', variant: 'primary' }),
  args: { size: 'medium', variant: 'primary' },
};

export const Large: Story = {
  tags: ['!dev'],
  parameters: docsParams('Button', { size: 'large', variant: 'primary' }),
  args: { size: 'large', variant: 'primary' },
};

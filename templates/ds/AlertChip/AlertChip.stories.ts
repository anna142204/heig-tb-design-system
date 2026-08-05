import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/AlertChip',
  tags: ['autodocs'],
  parameters: {
    server: { id: 'AlertChip' },
  },
  argTypes: {
    severity: { control: 'select', options: ['danger', 'warning', 'info', 'neutral'] },
    href: { control: 'text' },
    icon: { control: 'select', options: [null, 'plus', 'check', 'x', 'trash', 'pen-to-square', 'lock', 'clock-arrow-up', 'utensils', 'pill', 'pill-bottle', 'skull', 'flag', 'file-text', 'droplet', 'allergie-autre', 'diabete-1', 'diabete-2'] },
    iconBadge: { control: 'select', options: [null] }, // TODO: add @options annotation in the twig
    image: { control: 'text' },
    details: { control: 'text' },
    label: { control: 'text' },
    items: { control: 'text' },
    _snippet: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  tags: ['!autodocs'],
  args: { severity: 'neutral', _snippet: 'true' },
};

export const Danger: Story = {
  tags: ['!dev'],
  parameters: docsParams('AlertChip', { severity: 'danger' }),
  args: { severity: 'danger' },
};

export const Warning: Story = {
  tags: ['!dev'],
  parameters: docsParams('AlertChip', { severity: 'warning' }),
  args: { severity: 'warning' },
};

export const Info: Story = {
  tags: ['!dev'],
  parameters: docsParams('AlertChip', { severity: 'info' }),
  args: { severity: 'info' },
};

export const Neutral: Story = {
  tags: ['!dev'],
  parameters: docsParams('AlertChip', { severity: 'neutral' }),
  args: { severity: 'neutral' },
};

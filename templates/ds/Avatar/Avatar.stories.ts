import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/Avatar',
  tags: ['autodocs'],
  parameters: {
    server: { id: 'Avatar' },
  },
  argTypes: {
    initials: { control: 'text' },
    size: { control: 'select', options: ['sm', 'lg'] },
    photo: { control: 'text' },
    href: { control: 'text' },
    overlayTitle: { control: 'text' },
    muted: { control: 'boolean' },
    _snippet: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  tags: ['!autodocs'],
  args: { _snippet: 'true' },
};

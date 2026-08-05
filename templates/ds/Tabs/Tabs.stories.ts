import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/Tabs',
  tags: ['autodocs'],
  parameters: {
    server: { id: 'Tabs' },
  },
  argTypes: {
    items: { control: 'text' },
    ariaLabel: { control: 'text' },
    _snippet: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  tags: ['!autodocs'],
  args: { _snippet: 'true' },
};

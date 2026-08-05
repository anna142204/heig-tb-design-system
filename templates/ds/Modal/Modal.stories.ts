import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/Modal',
  tags: ['autodocs'],
  parameters: {
    server: { id: 'Modal' },
  },
  argTypes: {
    title: { control: 'text' },
    width: { control: 'text' },
    identifier: { control: 'text' },
    turboFrameReload: { control: 'text' },
    submitButton: { control: 'text' },
    closeButton: { control: 'boolean' },
    _snippet: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  tags: ['!autodocs'],
  args: { _snippet: 'true' },
};

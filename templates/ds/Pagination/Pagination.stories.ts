import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/Pagination',
  tags: ['autodocs'],
  parameters: {
    server: { id: 'Pagination' },
  },
  argTypes: {
    currentPage: { control: 'text' },
    totalPages: { control: 'text' },
    pageSize: { control: 'text' },
    pageSizeOptions: { control: 'text' },
    pageAction: { control: 'text' },
    pageSizeAction: { control: 'text' },
    _snippet: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  tags: ['!autodocs'],
  args: { _snippet: 'true' },
};

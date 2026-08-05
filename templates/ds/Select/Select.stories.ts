import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/Select',
  tags: ['autodocs'],
  parameters: {
    server: { id: 'Select' },
  },
  argTypes: {
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    state: { control: 'select', options: ['primary', 'success', 'danger'] },
    label: { control: 'text' },
    labelHelpText: { control: 'text' },
    helperText: { control: 'text' },
    placeholder: { control: 'text' },
    name: { control: 'text' },
    value: { control: 'text' },
    options: { control: 'text' },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    _snippet: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  tags: ['!autodocs'],
  args: { size: 'medium', state: 'primary', _snippet: 'true' },
};

export const Small: Story = {
  tags: ['!dev'],
  parameters: docsParams('Select', { size: 'small', state: 'primary' }),
  args: { size: 'small', state: 'primary' },
};

export const Medium: Story = {
  tags: ['!dev'],
  parameters: docsParams('Select', { size: 'medium', state: 'primary' }),
  args: { size: 'medium', state: 'primary' },
};

export const Large: Story = {
  tags: ['!dev'],
  parameters: docsParams('Select', { size: 'large', state: 'primary' }),
  args: { size: 'large', state: 'primary' },
};

export const Primary: Story = {
  tags: ['!dev'],
  parameters: docsParams('Select', { state: 'primary', size: 'medium' }),
  args: { state: 'primary', size: 'medium' },
};

export const Success: Story = {
  tags: ['!dev'],
  parameters: docsParams('Select', { state: 'success', size: 'medium' }),
  args: { state: 'success', size: 'medium' },
};

export const Danger: Story = {
  tags: ['!dev'],
  parameters: docsParams('Select', { state: 'danger', size: 'medium' }),
  args: { state: 'danger', size: 'medium' },
};

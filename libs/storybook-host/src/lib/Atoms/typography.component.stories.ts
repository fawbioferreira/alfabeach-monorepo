import type { Meta, StoryObj } from '@storybook/angular';
import { TypographyComponent } from './typography.component';

const meta: Meta<TypographyComponent> = {
  component: TypographyComponent,
  title: 'TypographyComponent',
};
export default meta;
type Story = StoryObj<TypographyComponent>;

export const Primary: Story = {
  args: {},
};

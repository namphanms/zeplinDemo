import { Meta, StoryObj } from '@storybook/angular';
import { StyleSwitcherComponent } from './style-switcher';

const meta: Meta<StyleSwitcherComponent> = {
  title: 'Components/StyleSwitcher',
  component: StyleSwitcherComponent,
};

export default meta;
type Story = StoryObj<StyleSwitcherComponent>;

export const White: Story = {
  args: { selectedStyle: 'white' }
};

export const Black: Story = {
  args: { selectedStyle: 'black' }
};

export const Red: Story = {
  args: { selectedStyle: 'red' }
};
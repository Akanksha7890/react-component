import type { Preview } from '@storybook/react-webpack5'
import '../src/index.css'; // TailwindCSS file 
import { Meta, StoryObj } from '@storybook/react';


const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
       
      },
    },
  },
};

export default preview;
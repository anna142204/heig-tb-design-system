import type { Preview } from '@storybook/server-webpack5';
import '@fortawesome/fontawesome-pro/css/regular.min.css';
import '@fortawesome/fontawesome-pro/css/fontawesome.min.css';
import '../assets/styles/_font.scss';
import '../assets/styles/tailwind.storybook.css';
import './preview.css';
import { Application } from '@hotwired/stimulus';
import FlowbiteController from '../assets/controllers/components/flowbite_controller';
import DomFilterController from '../assets/controllers/components/dom-filter_controller';
import DropdownController from '../assets/controllers/dropdown_controller';
import DatePickerController from '../assets/controllers/date-picker_controller';
import TimePickerController from '../assets/controllers/time-picker_controller';
import ToggleSwitchController from '../assets/controllers/toggle-switch_controller';

const stimulusApp = Application.start();
stimulusApp.register('components--flowbite', FlowbiteController);
stimulusApp.register('components--dom-filter', DomFilterController);
stimulusApp.register('dropdown', DropdownController);
stimulusApp.register('date-picker', DatePickerController);
stimulusApp.register('toggle-switch', ToggleSwitchController);
stimulusApp.register('time-picker', TimePickerController);

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Brand theme',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'indip', title: 'INDIP' },
          { value: 'dsi', title: 'DSI' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'indip',
  },
  decorators: [
    (story, context) => {
      document.documentElement.setAttribute('data-mdb-theme', context.globals.theme ?? 'indip');
      document.body.classList.add('tw-scope');
      return story();
    },
  ],
  parameters: {
    layout: 'padded',
    server: {
      url: 'http://localhost:10530/_/storybook',
    },
    docs: {
      story: { inline: true },
    },
  },
};

export default preview;

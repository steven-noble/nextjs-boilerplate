import CalendarPickerComponent from './index';

export default {
    title: 'Components/Calendar Picker',
    component: CalendarPickerComponent,
    parameters: {
        status: {
            type: 'beta',
        },
    },
};

const Template = (args) => <CalendarPickerComponent {...args} />;

export const CalendarPicker = Template.bind({});
CalendarPicker.args = {};

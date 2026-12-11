import ProgressComponent from './index';

export default {
    title: 'Components/Progress',
    component: ProgressComponent,
    parameters: {
        status: {
            type: 'beta',
        },
    },
};

const Template = (args) => <ProgressComponent {...args} />;

export const Progress = Template.bind({});
Progress.args = {};

import ErrorComponent from './index';

export default {
    title: 'Components/Error',
    component: ErrorComponent,
    parameters: {
        status: {
            type: 'beta',
        },
    },
};

const Template = (args) => <ErrorComponent {...args} />;

export const Error = Template.bind({});
Error.args = {};

import Alert from './index';

export default {
    title: 'Components/Alert',
    component: Alert,
    parameters: {
        status: {
            type: 'beta',
        },
    },
};

const Template = (args) => <Alert {...args} />;

export const AlertInfo = Template.bind({});
AlertInfo.args = {
    message: 'This is an alert!',
    type: 'info'
};

export const AlertSuccess = Template.bind({});
AlertSuccess.args = {
    message: 'This is an alert!',
    type: 'success'
};

export const AlertError = Template.bind({});
AlertError.args = {
    message: 'This is an alert!',
    type: 'error'
};

export const AlertWarning = Template.bind({});
AlertWarning.args = {
    message: 'This is an alert!',
    type: 'warning'
};

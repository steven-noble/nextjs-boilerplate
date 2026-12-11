import Toast from './index';

export default {
    title: 'Components/Toast',
    component: Toast,
    parameters: {
        status: {
            type: 'beta',
        },
    },
};

const Template = (args) => <Toast {...args} />;

export const ToastSuccess = Template.bind({});
ToastSuccess.args = {
    message: 'Toast Success',
    type: 'success'
};

export const ToastError = Template.bind({});
ToastError.args = {
    message: 'Toast Error',
    type: 'error'
};

export const ToastInfo = Template.bind({});
ToastInfo.args = {
    message: 'Toast Info',
    type: 'info'
};

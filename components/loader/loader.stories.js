import Loader from './index';

export default {
    title: 'Components/Loader',
    component: Loader,
    parameters: {
        status: {
            type: 'beta',
        },
    },
};

const Template = (args) => <Loader {...args} />;

export const LoaderSmall = Template.bind({});
LoaderSmall.args = {
    progress: 75,
    size: 'small'
};

export const LoaderMedium = Template.bind({});
LoaderMedium.args = {
    progress: 75,
    size: 'medium'
};

export const LoaderLarge = Template.bind({});
LoaderLarge.args = {
    progress: 75,
    size: 'large'
};

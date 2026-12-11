import LoadingSkeletonComponent from './index';

export default {
    title: 'Components/Loading Skeleton',
    component: LoadingSkeletonComponent,
    parameters: {
        status: {
            type: 'beta',
        },
    },
};

const Template = (args) => <LoadingSkeletonComponent {...args} />;

export const LoadingSkeleton = Template.bind({});
LoadingSkeleton.args = {};

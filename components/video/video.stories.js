import VideoComponent from './index';

export default {
    title: 'Components/Video',
    component: VideoComponent,
    parameters: {
        status: {
            type: 'beta',
        },
    },
};

const Template = (args) => <VideoComponent {...args} />;

export const Video = Template.bind({});
Video.args = {};

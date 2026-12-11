import FadeIntoViewComponent from './index';

export default {
    title: 'Components/Layout/Fade Into View',
    component: FadeIntoViewComponent
};

const Template = (args) => <FadeIntoViewComponent {...args} />;

export const FadeIntoView = Template.bind();
FadeIntoView.args = {};

import TooltipsComponent from './index';

export default {
    title: 'Components/Tooltips',
    component: TooltipsComponent,
    parameters: {
        status: {
            type: 'beta',
        },
    },
};

const Template = (args) => <TooltipsComponent {...args} />;

export const Tooltips = Template.bind({});
Tooltips.args = {};

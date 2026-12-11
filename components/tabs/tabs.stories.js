import TabsComponent from './index';

export default {
    title: 'Components/Tabs',
    component: TabsComponent,
    parameters: {
        status: {
            type: 'beta',
        },
    },
};

const Template = (args) => <TabsComponent {...args} />;

export const Tabs = Template.bind({});
Tabs.args = {};

import CardComponent from './index';

export default {
    title: 'Components/Card',
    component: CardComponent,
    parameters: {
        status: {
            type: 'beta',
        },
    },
};

const Template = (args) => <CardComponent {...args} />;

export const Card = Template.bind({});
Card.args = {};

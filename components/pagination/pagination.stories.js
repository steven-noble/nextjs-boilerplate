import PaginationComponent from './index';

export default {
    title: 'Components/Pagination',
    component: PaginationComponent,
    parameters: {
        status: {
            type: 'beta',
        },
    },
};

const Template = (args) => <PaginationComponent {...args} />;

export const Pagination = Template.bind({});
Pagination.args = {};

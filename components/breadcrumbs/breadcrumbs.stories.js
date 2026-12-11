import BreadcrumbsComponent from './index';

export default {
    title: 'Components/Breadcrumbs',
    component: BreadcrumbsComponent,
    parameters: {
        status: {
            type: 'beta',
        },
    },
};

const Template = (args) => <BreadcrumbsComponent {...args} />;

export const Breadcrumbs = Template.bind({});
Breadcrumbs.args = {
    items: [
        { label: 'Home', href: '/' },
        { label: 'Products', href: '/products' },
        { label: 'Electronics', href: '/products/electronics' },
    ]
};

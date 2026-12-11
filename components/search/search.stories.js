import SearchComponent from './index';

export default {
    title: 'Components/Search',
    component: SearchComponent,
    parameters: {
        status: {
            type: 'beta',
        },
    },
};

const Template = (args) => <SearchComponent {...args} />;

export const Search = Template.bind({});
Search.args = {};

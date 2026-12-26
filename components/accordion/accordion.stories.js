import AccordionComponent from './index'

export default {
    title: 'Components/Accordion',
    component: AccordionComponent,
    parameters: {
        status: {
            type: 'beta',
        },
    },
}

const Template = (args) => <AccordionComponent {...args} />

export const Accordion = Template.bind({})
Accordion.args = {
    items: [
        {
            id: 'item1',
            title: 'Accordion Item 1',
            content: 'Content for item 1.',
        },
        {
            id: 'item2',
            title: 'Accordion Item 2',
            content: 'Content for item 2.',
        },
        {
            id: 'item3',
            title: 'Accordion Item 3',
            content: 'Content for item 3.',
        },
    ],
}

import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import HeadingComponent from './index'

const meta: Meta<typeof HeadingComponent> = {
    title: 'Components/Heading',
    component: HeadingComponent,
    parameters: {
        status: {
            type: 'beta',
        },
    },
    argTypes: {
        as: {
            options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
            control: { type: 'select' },
        },
    },
}

export default meta
type Story = StoryObj<typeof HeadingComponent>

const props = {
    children: 'Heading title',
    as: 'h1',
    highlighted: 'title',
    className: '',
    colour: 'white',
    highlightAll: false,
    size: 'h1' as const,
    truncate: false,
    underline: false,
}

export const Heading: Story = {
    render: () => <HeadingComponent {...props} />,
}

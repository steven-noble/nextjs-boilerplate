import BackToTopComponent from './index'

export default {
    title: 'Components/Back To Top',
    component: BackToTopComponent,
    parameters: {
        status: {
            type: 'beta',
        },
    },
}

const Template = (args) => (
    <div className="h-[2000px]">
        <h1>Scroll down</h1>
        <BackToTopComponent {...args} />
    </div>
)

export const BackToTop = Template.bind({})
BackToTop.args = {}

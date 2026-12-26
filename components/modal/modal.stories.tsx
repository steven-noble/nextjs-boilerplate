import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import Modal from './index'

type ModalProps = React.ComponentProps<typeof Modal>

const meta: Meta<typeof Modal> = {
    title: 'Components/Modal',
    component: Modal,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
        isOpen: { control: 'boolean' },
        title: { control: 'text' },
        ariaLabel: { control: 'text' },
    },
}

export default meta

type Story = StoryObj<typeof Modal>

// Holds open/closed state so the modal can be opened and closed from the canvas
const ModalDemo = (args: ModalProps) => {
    const [isOpen, setIsOpen] = useState(args.isOpen || false)

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="bg-blue-500 py-2 px-4 rounded-sm"
            >
                Open Modal
            </button>

            <Modal {...args} isOpen={isOpen} onClose={() => setIsOpen(false)}>
                <p className="text-black">
                    This is the content inside the modal.
                </p>
                <button
                    onClick={() => setIsOpen(false)}
                    className="mt-4 bg-red-500 text-white py-2 px-4 rounded-sm"
                >
                    Close Modal
                </button>
            </Modal>
        </>
    )
}

export const DefaultModal: Story = {
    render: (args) => <ModalDemo {...args} />,
    args: {
        title: 'Example Modal',
        ariaLabel: 'Example modal for demonstrating the Modal component',
    },
}

export const OpenModal: Story = {
    render: (args) => <ModalDemo {...args} />,
    args: {
        title: 'Already Open Modal',
        isOpen: true,
        ariaLabel: 'A modal that starts open',
    },
}

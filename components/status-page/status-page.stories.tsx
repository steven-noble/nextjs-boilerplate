import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Link from 'next/link'
import StatusPage, { primaryActionClass, secondaryActionClass } from './index'

const meta: Meta<typeof StatusPage> = {
    title: 'Components/Status Page',
    component: StatusPage,
    parameters: {
        layout: 'fullscreen',
    },
}

export default meta
type Story = StoryObj<typeof StatusPage>

export const NotFound: Story = {
    args: {
        label: '404',
        title: 'Page not found',
        description: 'The page you’re looking for doesn’t exist or has moved.',
        children: (
            <Link href="/" className={primaryActionClass}>
                Back to the homepage
            </Link>
        ),
    },
}

export const ErrorMessage: Story = {
    args: {
        label: 'Error',
        title: 'Something went wrong',
        description:
            'An unexpected error stopped this page from loading. Try again, or go back to the homepage.',
        reference: '1234567890',
        children: (
            <>
                <button type="button" className={primaryActionClass}>
                    Try again
                </button>
                <Link href="/" className={secondaryActionClass}>
                    Back to the homepage
                </Link>
            </>
        ),
    },
}

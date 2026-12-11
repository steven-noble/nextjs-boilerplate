import { render, screen } from '@testing-library/react'
import StatusPage from './index'

describe('StatusPage component', () => {
    test('renders the label, title and description', () => {
        render(
            <StatusPage
                label="404"
                title="Page not found"
                description="The page doesn’t exist."
            />
        )
        expect(screen.getByText('404')).toBeInTheDocument()
        expect(
            screen.getByRole('heading', { level: 1, name: 'Page not found' })
        ).toBeInTheDocument()
        expect(screen.getByText('The page doesn’t exist.')).toBeInTheDocument()
    })

    test('links the site name to the homepage', () => {
        render(<StatusPage label="404" title="Title" description="Text" />)
        expect(
            screen.getByRole('link', { name: 'Project name' })
        ).toHaveAttribute('href', '/')
    })

    test('renders actions and the reference only when given', () => {
        const { rerender } = render(
            <StatusPage label="Error" title="Title" description="Text" />
        )
        expect(screen.queryByText(/Reference/)).not.toBeInTheDocument()

        rerender(
            <StatusPage
                label="Error"
                title="Title"
                description="Text"
                reference="abc123"
            >
                <button type="button">Try again</button>
            </StatusPage>
        )
        expect(screen.getByText('Reference: abc123')).toBeInTheDocument()
        expect(
            screen.getByRole('button', { name: 'Try again' })
        ).toBeInTheDocument()
    })
})

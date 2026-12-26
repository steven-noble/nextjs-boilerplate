import { render, screen } from '@testing-library/react'
import AccountLayout from './index'

// The navigation has its own tests
vi.mock('@components/account/navigation', () => ({
    default: () => <nav aria-label="Account" />,
}))

it('renders the page content in main, next to the navigation', () => {
    render(
        <AccountLayout>
            <p>Page content</p>
        </AccountLayout>
    )
    const main = screen.getByRole('main')
    expect(main).toContainElement(screen.getByText('Page content'))
    expect(main).not.toContainElement(
        screen.getByRole('navigation', { name: 'Account' })
    )
})

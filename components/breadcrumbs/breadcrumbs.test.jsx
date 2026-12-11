import { render, screen } from '@testing-library/react'
import Breadcrumbs from './index'

it('renders a link for each item', () => {
    render(
        <Breadcrumbs
            items={[
                { label: 'Home', href: '/' },
                { label: 'Products', href: '/products' },
            ]}
        />
    )
    expect(
        screen.getByRole('navigation', { name: 'Breadcrumb' })
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Products' })).toHaveAttribute(
        'href',
        '/products'
    )
})

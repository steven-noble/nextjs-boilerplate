import { render, screen } from '@testing-library/react'
import Breadcrumbs from './index'

const items = [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'Shoes', href: '/products/shoes' },
]

it('renders a link for each item, in order', () => {
    render(<Breadcrumbs items={items} />)
    expect(
        screen.getByRole('navigation', { name: 'Breadcrumb' })
    ).toBeInTheDocument()

    const links = screen.getAllByRole('link')
    expect(links.map((link) => link.textContent)).toEqual([
        'Home',
        'Products',
        'Shoes',
    ])
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
        '/',
        '/products',
        '/products/shoes',
    ])
})

it('puts a separator between items but not before the first', () => {
    render(<Breadcrumbs items={items} />)
    const separators = screen
        .getAllByRole('listitem')
        .map((item) => item.querySelectorAll('svg[aria-hidden="true"]').length)
    expect(separators).toEqual([0, 1, 1])
})

it('renders an empty list when there are no items', () => {
    render(<Breadcrumbs items={[]} />)
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
})

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Accordion from './index'

const items = [
    { id: 'item1', title: 'Accordion Item 1', content: 'Content for item 1.' },
    { id: 'item2', title: 'Accordion Item 2', content: 'Content for item 2.' },
]

const header = (name) => screen.getByRole('button', { name })

it('renders every item title with content collapsed', () => {
    render(<Accordion items={items} />)
    items.forEach(({ title, content }) => {
        expect(screen.getByRole('heading', { name: title })).toBeVisible()
        expect(header(title)).toHaveAttribute('aria-expanded', 'false')
        expect(screen.queryByText(content)).not.toBeInTheDocument()
    })
})

it('opens only the item that is clicked', async () => {
    const user = userEvent.setup()
    render(<Accordion items={items} />)

    await user.click(header('Accordion Item 1'))

    expect(screen.getByText('Content for item 1.')).toBeVisible()
    expect(header('Accordion Item 1')).toHaveAttribute('aria-expanded', 'true')
    expect(screen.queryByText('Content for item 2.')).not.toBeInTheDocument()
})

it('closes an open item when it is clicked again', async () => {
    const user = userEvent.setup()
    render(<Accordion items={items} />)

    await user.click(header('Accordion Item 1'))
    await user.click(header('Accordion Item 1'))

    expect(screen.queryByText('Content for item 1.')).not.toBeInTheDocument()
    expect(header('Accordion Item 1')).toHaveAttribute('aria-expanded', 'false')
})

it('closes the first item when a second is opened', async () => {
    const user = userEvent.setup()
    render(<Accordion items={items} />)

    await user.click(header('Accordion Item 1'))
    await user.click(header('Accordion Item 2'))

    expect(screen.queryByText('Content for item 1.')).not.toBeInTheDocument()
    expect(header('Accordion Item 1')).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByText('Content for item 2.')).toBeVisible()
})

it.each([
    ['Enter', '{Enter}'],
    ['Space', ' '],
])('opens an item using only the keyboard (%s)', async (_name, key) => {
    const user = userEvent.setup()
    render(<Accordion items={items} />)

    await user.tab()
    await user.tab()
    expect(header('Accordion Item 2')).toHaveFocus()
    await user.keyboard(key)

    expect(screen.getByText('Content for item 2.')).toBeVisible()
})

it('renders nothing to open when the list is empty', () => {
    render(<Accordion items={[]} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
})

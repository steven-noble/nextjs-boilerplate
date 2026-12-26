import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Button from './index'

it('calls onClick when clicked', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<Button label="Save" onClick={onClick} />)

    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(onClick).toHaveBeenCalledOnce()
})

it.each([
    ['Enter', '{Enter}'],
    ['Space', ' '],
])('can be pressed using only the keyboard (%s)', async (_name, key) => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<Button label="Save" onClick={onClick} />)

    await user.tab()
    await user.keyboard(key)

    expect(onClick).toHaveBeenCalledOnce()
})

it('cannot be clicked or focused when disabled', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<Button label="Save" onClick={onClick} disabled />)
    const button = screen.getByRole('button', { name: 'Save' })

    await user.click(button)
    await user.tab()

    expect(button).toBeDisabled()
    expect(button).not.toHaveFocus()
    expect(onClick).not.toHaveBeenCalled()
})

it('does not submit a form unless its type is submit', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault())
    render(
        <form onSubmit={onSubmit}>
            <Button label="Cancel" onClick={() => {}} />
            <Button label="Send" onClick={() => {}} type="submit" />
        </form>
    )

    await user.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(onSubmit).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Send' }))
    expect(onSubmit).toHaveBeenCalledOnce()
})

it('uses ariaLabel as its accessible name when given', () => {
    render(<Button label="X" ariaLabel="Close panel" onClick={() => {}} />)
    expect(
        screen.getByRole('button', { name: 'Close panel' })
    ).toHaveTextContent('X')
})

it.each([
    ['primary', 'bg-blue-500'],
    ['secondary', 'bg-gray-500'],
    ['outline', 'border-blue-500'],
] as const)('renders the %s variant', (variant, className) => {
    render(<Button label="Save" onClick={() => {}} variant={variant} />)
    expect(screen.getByRole('button')).toHaveClass(className)
})

it.each([
    ['small', 'text-sm'],
    ['medium', 'text-base'],
    ['large', 'text-lg'],
] as const)('renders the %s size', (size, className) => {
    render(<Button label="Save" onClick={() => {}} size={size} />)
    expect(screen.getByRole('button')).toHaveClass(className)
})

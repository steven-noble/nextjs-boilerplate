import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Alert from './index'

it('announces the message as an alert', () => {
    render(<Alert message="This is an alert!" />)
    expect(screen.getByRole('alert')).toHaveTextContent('This is an alert!')
})

it.each([
    ['success', 'bg-green-100'],
    ['error', 'bg-red-100'],
    ['warning', 'bg-yellow-100'],
    ['info', 'bg-blue-100'],
])('uses the %s colours', (type, className) => {
    render(<Alert message="Message" type={type} />)
    expect(screen.getByRole('alert')).toHaveClass(className)
})

it('falls back to the info colours when no type is given', () => {
    render(<Alert message="Message" />)
    expect(screen.getByRole('alert')).toHaveClass('bg-blue-100')
})

it('has no close button without an onClose handler', () => {
    render(<Alert message="Message" />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
})

it('calls onClose when the close button is clicked', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<Alert message="Message" onClose={onClose} />)

    await user.click(screen.getByRole('button', { name: 'Close alert' }))

    expect(onClose).toHaveBeenCalledOnce()
})

it('can be closed using only the keyboard', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<Alert message="Message" onClose={onClose} />)

    await user.tab()
    await user.keyboard('{Enter}')

    expect(onClose).toHaveBeenCalledOnce()
})

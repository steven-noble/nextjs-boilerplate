import { act, fireEvent, render, screen } from '@testing-library/react'
import Toast from './index'

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

const advance = (ms) => act(() => vi.advanceTimersByTime(ms))

it('renders the message as an alert', () => {
    render(<Toast message="Toast Success" onClose={() => {}} />)
    expect(screen.getByRole('alert')).toHaveTextContent('Toast Success')
})

it.each([
    ['success', 'bg-green-500'],
    ['error', 'bg-red-500'],
    ['info', 'bg-blue-500'],
])('uses the %s colour', (type, className) => {
    render(<Toast message="Message" type={type} onClose={() => {}} />)
    expect(screen.getByRole('alert')).toHaveClass(className)
})

it('calls onClose when the close button is clicked', () => {
    const onClose = vi.fn()
    render(<Toast message="Message" onClose={onClose} />)
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalledOnce()
})

it('closes after the given duration and not before', () => {
    const onClose = vi.fn()
    render(<Toast message="Message" duration={1000} onClose={onClose} />)
    advance(999)
    expect(onClose).not.toHaveBeenCalled()
    advance(1)
    expect(onClose).toHaveBeenCalledOnce()
})

it('closes after 3 seconds by default', () => {
    const onClose = vi.fn()
    render(<Toast message="Message" onClose={onClose} />)
    advance(2999)
    expect(onClose).not.toHaveBeenCalled()
    advance(1)
    expect(onClose).toHaveBeenCalledOnce()
})

it('does not call onClose after it has been unmounted', () => {
    const onClose = vi.fn()
    const { unmount } = render(<Toast message="Message" onClose={onClose} />)
    unmount()
    advance(5000)
    expect(onClose).not.toHaveBeenCalled()
})

it('keeps its timer when the parent re-renders with a new onClose', () => {
    const first = vi.fn()
    const latest = vi.fn()
    const { rerender } = render(
        <Toast message="Message" duration={1000} onClose={first} />
    )
    advance(900)
    rerender(<Toast message="Message" duration={1000} onClose={latest} />)
    advance(100)
    expect(first).not.toHaveBeenCalled()
    expect(latest).toHaveBeenCalledOnce()
})

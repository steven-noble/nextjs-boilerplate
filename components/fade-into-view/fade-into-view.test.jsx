import { act, render, screen } from '@testing-library/react'
import { triggerIntersection } from '../../vitest.setup'
import FadeIntoView from './index'

it('renders its children, hidden until in view', () => {
    render(<FadeIntoView>Faded content</FadeIntoView>)
    expect(screen.getByText('Faded content')).toHaveClass('opacity-0')
})

it('stays hidden when the observer reports it is out of view', () => {
    render(<FadeIntoView>Faded content</FadeIntoView>)
    act(() => triggerIntersection(false))
    expect(screen.getByText('Faded content')).toHaveClass('opacity-0')
})

it('fades in once it enters the viewport and stays visible', () => {
    render(<FadeIntoView>Faded content</FadeIntoView>)
    act(() => triggerIntersection(true))
    expect(screen.getByText('Faded content')).toHaveClass('opacity-100')
    act(() => triggerIntersection(false))
    expect(screen.getByText('Faded content')).toHaveClass('opacity-100')
})

it('stops observing when unmounted', () => {
    const disconnect = vi.spyOn(IntersectionObserver.prototype, 'disconnect')
    const { unmount } = render(<FadeIntoView>Faded content</FadeIntoView>)
    disconnect.mockClear()

    unmount()

    expect(disconnect).toHaveBeenCalled()
    disconnect.mockRestore()
})

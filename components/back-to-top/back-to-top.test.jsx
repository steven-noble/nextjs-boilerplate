import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BackToTop from './index'

const scrollTo = (y) => {
    Object.defineProperty(window, 'scrollY', { value: y, configurable: true })
    act(() => window.dispatchEvent(new Event('scroll')))
}

afterEach(() => {
    scrollTo(0)
    vi.restoreAllMocks()
})

it('is hidden until the page is scrolled', () => {
    render(<BackToTop />)
    expect(screen.getByLabelText('Back to Top')).not.toBeVisible()
})

it('stays hidden at exactly 300px and appears just past it', () => {
    render(<BackToTop />)
    scrollTo(300)
    expect(screen.getByLabelText('Back to Top')).not.toBeVisible()
    scrollTo(301)
    expect(screen.getByRole('button', { name: 'Back to Top' })).toBeVisible()
})

it('hides again when the page is scrolled back up', () => {
    render(<BackToTop />)
    scrollTo(400)
    scrollTo(100)
    expect(screen.getByLabelText('Back to Top')).not.toBeVisible()
})

it('scrolls smoothly to the top when clicked', async () => {
    const user = userEvent.setup()
    const windowScrollTo = vi
        .spyOn(window, 'scrollTo')
        .mockImplementation(() => {})
    render(<BackToTop />)
    scrollTo(400)

    await user.click(screen.getByRole('button', { name: 'Back to Top' }))

    expect(windowScrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' })
})

it('stops listening for scroll events when unmounted', () => {
    const add = vi.spyOn(window, 'addEventListener')
    const remove = vi.spyOn(window, 'removeEventListener')
    const { unmount } = render(<BackToTop />)
    const [, handler] = add.mock.calls.find(([type]) => type === 'scroll')

    unmount()

    expect(remove).toHaveBeenCalledWith('scroll', handler)
})

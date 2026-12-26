import { render, screen } from '@testing-library/react'
import Loader from './index'

const bar = (container) => container.querySelector('[style]')

it.each([0, 75, 100])('shows %i%% as text and as the bar width', (progress) => {
    const { container } = render(<Loader progress={progress} />)
    expect(screen.getByText(`${progress}%`)).toBeInTheDocument()
    expect(bar(container)).toHaveStyle({ width: `${progress}%` })
})

it('updates when the progress changes', () => {
    const { container, rerender } = render(<Loader progress={10} />)
    rerender(<Loader progress={60} />)
    expect(screen.getByText('60%')).toBeInTheDocument()
    expect(bar(container)).toHaveStyle({ width: '60%' })
})

it.each([
    ['small', 'h-2'],
    ['medium', 'h-4'],
    ['large', 'h-6'],
])('renders the %s size', (size, className) => {
    const { container } = render(<Loader progress={50} size={size} />)
    expect(container.querySelector('.bg-gray-200')).toHaveClass(className)
})

it('uses a custom colour in place of the default', () => {
    const { container } = render(<Loader progress={50} color="bg-red-500" />)
    expect(bar(container)).toHaveClass('bg-red-500')
    expect(bar(container)).not.toHaveClass('bg-blue-500')
})

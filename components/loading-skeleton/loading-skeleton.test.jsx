import { render } from '@testing-library/react'
import LoadingSkeleton from './index'

it('renders pulsing placeholders', () => {
    const { container } = render(<LoadingSkeleton />)
    expect(container.querySelectorAll('.animate-pulse').length).toBeGreaterThan(
        0
    )
})

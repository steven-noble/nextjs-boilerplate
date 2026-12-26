import { render, screen } from '@testing-library/react'
import Hotspots from './index'

const imageSrc = 'https://placehold.co/600x400'
const hotspots = [
    { id: 'hotspot1', x: 20, y: 30, label: 'Hotspot 1' },
    { id: 'hotspot2', x: 50, y: 50, label: 'Hotspot 2' },
]

it('renders the image and a label for each hotspot', () => {
    render(<Hotspots imageSrc={imageSrc} hotspots={hotspots} />)
    expect(screen.getByRole('img')).toHaveAttribute('src', imageSrc)
    expect(screen.getByText('Hotspot 1')).toBeInTheDocument()
    expect(screen.getByText('Hotspot 2')).toBeInTheDocument()
})

it('positions each hotspot by percentage', () => {
    render(<Hotspots imageSrc={imageSrc} hotspots={hotspots} />)
    const position = (label) => {
        const { left, top } = screen.getByText(label).closest('[style]').style
        return { left, top }
    }
    expect(position('Hotspot 1')).toEqual({ left: '20%', top: '30%' })
    expect(position('Hotspot 2')).toEqual({ left: '50%', top: '50%' })
})

it('renders just the image when there are no hotspots', () => {
    const { container } = render(<Hotspots imageSrc={imageSrc} hotspots={[]} />)
    expect(screen.getByRole('img')).toBeInTheDocument()
    expect(container.querySelector('[style]')).not.toBeInTheDocument()
})

import { render, screen } from '@testing-library/react'
import Hotspots from './index'

it('renders the image and a label for each hotspot', () => {
    render(
        <Hotspots
            imageSrc="https://placehold.co/600x400"
            hotspots={[
                { id: 'hotspot1', x: 20, y: 30, label: 'Hotspot 1' },
                { id: 'hotspot2', x: 50, y: 50, label: 'Hotspot 2' },
            ]}
        />
    )
    expect(screen.getByRole('img')).toHaveAttribute(
        'src',
        'https://placehold.co/600x400'
    )
    expect(screen.getByText('Hotspot 1')).toBeInTheDocument()
    expect(screen.getByText('Hotspot 2')).toBeInTheDocument()
})

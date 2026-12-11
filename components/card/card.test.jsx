import { render, screen } from '@testing-library/react';
import Card from './index';

// Placeholder component: it only renders its name for now
it('renders the Card placeholder', () => {
    render(<Card />);
    expect(screen.getByText('Card')).toBeInTheDocument();
});

import { render, screen } from '@testing-library/react';
import Progress from './index';

// Placeholder component: it only renders its name for now
it('renders the Progress placeholder', () => {
    render(<Progress />);
    expect(screen.getByText('Progress')).toBeInTheDocument();
});

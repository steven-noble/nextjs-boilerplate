import { render, screen } from '@testing-library/react';
import Video from './index';

// Placeholder component: it only renders its name for now
it('renders the Video placeholder', () => {
    render(<Video />);
    expect(screen.getByText('Video')).toBeInTheDocument();
});

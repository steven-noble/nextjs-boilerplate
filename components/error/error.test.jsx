import { render, screen } from '@testing-library/react';
import ErrorComponent from './index';

// Placeholder component: it only renders its name for now
it('renders the Error placeholder', () => {
    render(<ErrorComponent />);
    expect(screen.getByText('Error')).toBeInTheDocument();
});

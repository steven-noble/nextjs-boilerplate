import { render, screen } from '@testing-library/react';
import Search from './index';

// Placeholder component: it only renders its name for now
it('renders the Search placeholder', () => {
    render(<Search />);
    expect(screen.getByText('Search')).toBeInTheDocument();
});

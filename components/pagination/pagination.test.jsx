import { render, screen } from '@testing-library/react';
import Pagination from './index';

// Placeholder component: it only renders its name for now
it('renders the Pagination placeholder', () => {
    render(<Pagination />);
    expect(screen.getByText('Pagination')).toBeInTheDocument();
});

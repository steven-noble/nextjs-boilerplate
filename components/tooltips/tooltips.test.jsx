import { render, screen } from '@testing-library/react';
import Tooltips from './index';

// Placeholder component: it only renders its name for now
it('renders the Tooltips placeholder', () => {
    render(<Tooltips />);
    expect(screen.getByText('Tooltips')).toBeInTheDocument();
});

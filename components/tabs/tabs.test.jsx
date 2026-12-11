import { render, screen } from '@testing-library/react';
import Tabs from './index';

// Placeholder component: it only renders its name for now
it('renders the Tabs placeholder', () => {
    render(<Tabs />);
    expect(screen.getByText('Tabs')).toBeInTheDocument();
});

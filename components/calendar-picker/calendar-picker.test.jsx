import { render, screen } from '@testing-library/react';
import CalendarPicker from './index';

// Placeholder component: it only renders its name for now
it('renders the CalendarPicker placeholder', () => {
    render(<CalendarPicker />);
    expect(screen.getByText('CalendarPicker')).toBeInTheDocument();
});

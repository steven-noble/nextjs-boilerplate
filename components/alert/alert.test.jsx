import { fireEvent, render, screen } from '@testing-library/react';
import Alert from './index';

it('renders the message', () => {
    render(<Alert message="This is an alert!" type="info" />);
    expect(screen.getByText('This is an alert!')).toBeInTheDocument();
});

it('calls onClose when the close button is clicked', () => {
    const onClose = vi.fn();
    render(<Alert message="This is an alert!" onClose={onClose} />);
    fireEvent.click(screen.getByRole('button'));
    expect(onClose).toHaveBeenCalledOnce();
});

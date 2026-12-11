import { act, fireEvent, render, screen } from '@testing-library/react';
import Toast from './index';

it('renders the message as an alert', () => {
    render(<Toast message="Toast Success" type="success" onClose={() => {}} />);
    expect(screen.getByRole('alert')).toHaveTextContent('Toast Success');
});

it('calls onClose when the close button is clicked', () => {
    const onClose = vi.fn();
    render(<Toast message="Toast Info" onClose={onClose} />);
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledOnce();
});

it('calls onClose after the duration', () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    render(<Toast message="Toast Info" duration={1000} onClose={onClose} />);
    act(() => vi.advanceTimersByTime(1000));
    expect(onClose).toHaveBeenCalledOnce();
    vi.useRealTimers();
});

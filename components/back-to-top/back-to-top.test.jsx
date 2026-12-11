import { act, render, screen } from '@testing-library/react';
import BackToTop from './index';

const scrollTo = (y) => {
    Object.defineProperty(window, 'scrollY', { value: y, configurable: true });
    act(() => window.dispatchEvent(new Event('scroll')));
};

afterEach(() => scrollTo(0));

it('is hidden until the page is scrolled', () => {
    render(<BackToTop />);
    expect(screen.getByLabelText('Back to Top')).not.toBeVisible();
});

it('appears after scrolling past 300px', () => {
    render(<BackToTop />);
    scrollTo(400);
    expect(screen.getByRole('button', { name: 'Back to Top' })).toBeVisible();
});

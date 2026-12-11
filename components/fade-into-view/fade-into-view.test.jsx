import { act, render, screen } from '@testing-library/react';
import { triggerIntersection } from '../../vitest.setup';
import FadeIntoView from './index';

it('renders its children, hidden until in view', () => {
    render(<FadeIntoView>Faded content</FadeIntoView>);
    expect(screen.getByText('Faded content')).toHaveClass('opacity-0');
});

it('fades in once it enters the viewport and stays visible', () => {
    render(<FadeIntoView>Faded content</FadeIntoView>);
    act(() => triggerIntersection(true));
    expect(screen.getByText('Faded content')).toHaveClass('opacity-100');
    act(() => triggerIntersection(false));
    expect(screen.getByText('Faded content')).toHaveClass('opacity-100');
});

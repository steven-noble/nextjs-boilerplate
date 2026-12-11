import { fireEvent, render, screen } from '@testing-library/react';
import Accordion from './index';

const items = [
    { id: 'item1', title: 'Accordion Item 1', content: 'Content for item 1.' },
    { id: 'item2', title: 'Accordion Item 2', content: 'Content for item 2.' },
];

it('renders every item title with content collapsed', () => {
    render(<Accordion items={items} />);
    expect(screen.getByText('Accordion Item 1')).toBeInTheDocument();
    expect(screen.getByText('Accordion Item 2')).toBeInTheDocument();
    expect(screen.queryByText('Content for item 1.')).not.toBeInTheDocument();
});

it('opens an item when its title is clicked', () => {
    render(<Accordion items={items} />);
    fireEvent.click(screen.getByText('Accordion Item 1'));
    expect(screen.getByText('Content for item 1.')).toBeInTheDocument();
});

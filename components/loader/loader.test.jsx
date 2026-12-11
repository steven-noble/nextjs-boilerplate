import { render, screen } from '@testing-library/react';
import Loader from './index';

it('shows the progress percentage', () => {
    render(<Loader progress={75} size="small" />);
    expect(screen.getByText('75%')).toBeInTheDocument();
});

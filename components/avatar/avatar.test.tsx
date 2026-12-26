import { render, screen } from '@testing-library/react'
import Avatar from './index'

const profile = {
    first_name: 'Jane',
    last_name: 'Doe',
    created_at: '2026-01-01',
    updated_at: '2026-01-01',
}

it('shows the profile picture, described with the full name', () => {
    render(<Avatar profile={{ ...profile, avatar_url: '/jane.png' }} />)
    const image = screen.getByRole('img', {
        name: "Jane Doe's profile picture",
    })
    expect(decodeURIComponent(image.getAttribute('src') ?? '')).toContain(
        '/jane.png'
    )
})

it('describes the picture generically when the profile has no name', () => {
    render(
        <Avatar
            profile={{
                ...profile,
                first_name: undefined,
                last_name: undefined,
                avatar_url: '/jane.png',
            }}
        />
    )
    expect(
        screen.getByRole('img', { name: "User's profile picture" })
    ).toBeInTheDocument()
})

it('shows the placeholder icon when there is no picture', () => {
    const { container } = render(<Avatar profile={profile} />)
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(container.querySelector('svg')).toBeInTheDocument()
})

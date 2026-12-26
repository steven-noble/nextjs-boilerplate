import { render, screen } from '@testing-library/react'
import { AuthProvider, type AuthState } from '@lib/providers/authProvider'
import AccountPageHeading from './index'

const state: AuthState = {
    user: { id: '1', email: 'jane@example.com' },
    profile: {
        first_name: 'Jane',
        last_name: 'Doe',
        created_at: '',
        updated_at: '',
    },
    roles: ['buyer'],
}

const setup = (props = {}, overrides: Partial<AuthState> = {}) =>
    render(
        <AuthProvider
            loadUser={vi.fn().mockResolvedValue({ ...state, ...overrides })}
        >
            <AccountPageHeading {...props} />
        </AuthProvider>
    )

it('shows a loading message, then greets the user by name', async () => {
    setup()
    expect(screen.getByText('Loading...')).toBeInTheDocument()
    expect(
        await screen.findByRole('heading', { level: 1, name: 'Hello Jane Doe' })
    ).toBeInTheDocument()
})

it('shows the title in place of the greeting when given', async () => {
    setup({ title: 'Settings' })
    expect(
        await screen.findByRole('heading', { level: 1, name: 'Settings' })
    ).toBeInTheDocument()
    expect(screen.queryByText(/Hello/)).not.toBeInTheDocument()
})

it('shows the subtitle and any actions', async () => {
    setup({
        subtitle: 'Manage your details',
        children: <button type="button">Edit</button>,
    })
    expect(await screen.findByText('Manage your details')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument()
})

it('greets a user who has no last name', async () => {
    setup(
        {},
        { profile: { first_name: 'Jane', created_at: '', updated_at: '' } }
    )
    expect(
        await screen.findByRole('heading', { name: 'Hello Jane' })
    ).toBeInTheDocument()
})

it('still says hello when there is no profile', async () => {
    setup({}, { profile: null })
    expect(
        await screen.findByRole('heading', { name: 'Hello' })
    ).toBeInTheDocument()
})

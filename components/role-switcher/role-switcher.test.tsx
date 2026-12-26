import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { fetchWithAuth } from '@lib/auth/api-client'
import { AuthProvider, type AuthState } from '@lib/providers/authProvider'
import RoleSwitcher from './index'

const push = vi.hoisted(() => vi.fn())
vi.mock('next/navigation', () => ({ useRouter: () => ({ push }) }))
vi.mock('@lib/auth/api-client', () => ({ fetchWithAuth: vi.fn() }))

const state: AuthState = {
    user: { id: '1', email: 'jane@example.com' },
    profile: { active_role: 'buyer', created_at: '', updated_at: '' },
    roles: ['buyer', 'seller'],
}

const setup = (overrides: Partial<AuthState> = {}) => {
    const loadUser = vi.fn().mockResolvedValue({ ...state, ...overrides })
    const onRoleChange = vi.fn()
    render(
        <AuthProvider loadUser={loadUser}>
            <RoleSwitcher onRoleChange={onRoleChange} />
        </AuthProvider>
    )
    return { user: userEvent.setup(), loadUser, onRoleChange }
}

beforeEach(() => {
    push.mockReset()
    vi.mocked(fetchWithAuth).mockReset().mockResolvedValue(undefined)
})

it('shows a loading message until the roles have loaded', async () => {
    setup()
    expect(screen.getByText('Loading roles...')).toBeInTheDocument()
    expect(await screen.findAllByRole('button')).toHaveLength(2)
    expect(screen.queryByText('Loading roles...')).not.toBeInTheDocument()
})

it('marks the active role and offers the others', async () => {
    setup()
    expect(
        await screen.findByRole('button', { name: 'Current profile: buyer' })
    ).toBeInTheDocument()
    expect(
        screen.getByRole('button', { name: 'Switch to seller profile' })
    ).toBeInTheDocument()
})

it('renders nothing when there is only one role', async () => {
    setup({ roles: ['buyer'] })
    await waitFor(() =>
        expect(screen.queryByText('Loading roles...')).not.toBeInTheDocument()
    )
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
})

it('saves the new role, reloads the user and goes to the account page', async () => {
    const { user, loadUser, onRoleChange } = setup()

    await user.click(
        await screen.findByRole('button', { name: 'Switch to seller profile' })
    )

    await waitFor(() => expect(push).toHaveBeenCalledWith('/account'))
    expect(fetchWithAuth).toHaveBeenCalledWith('/api/user/profile', {
        method: 'PATCH',
        body: JSON.stringify({ active_role: 'seller' }),
    })
    expect(loadUser).toHaveBeenCalledTimes(2)
    expect(onRoleChange).toHaveBeenCalledOnce()
})

it('stays where it is when saving the role fails', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.mocked(fetchWithAuth).mockRejectedValue(new Error('Network error'))
    const { user, loadUser, onRoleChange } = setup()

    await user.click(
        await screen.findByRole('button', { name: 'Switch to seller profile' })
    )

    await waitFor(() => expect(consoleError).toHaveBeenCalled())
    expect(loadUser).toHaveBeenCalledOnce()
    expect(onRoleChange).not.toHaveBeenCalled()
    expect(push).not.toHaveBeenCalled()
    consoleError.mockRestore()
})

it('does nothing when no one is signed in', async () => {
    const { user } = setup({ user: null })
    await user.click(
        await screen.findByRole('button', { name: 'Switch to seller profile' })
    )
    expect(fetchWithAuth).not.toHaveBeenCalled()
})

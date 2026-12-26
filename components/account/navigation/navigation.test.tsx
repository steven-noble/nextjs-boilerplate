import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import config from '@lib/config'
import { AuthProvider, type AuthState } from '@lib/providers/authProvider'
import type { UserProfileTypes } from '@lib/types'
import AccountNavigation from './index'

const navigation = vi.hoisted(() => ({ push: vi.fn(), pathname: '/account' }))
vi.mock('next/navigation', () => ({
    useRouter: () => ({ push: navigation.push }),
    usePathname: () => navigation.pathname,
}))
// A fixed set of links, so these tests don't depend on each project's own
vi.mock('./data', () => ({
    links: [
        { id: 1, name: 'Dashboard', href: '/account' },
        { id: 2, name: 'Messages', href: '/account/messages' },
        { id: 3, name: 'Listings', href: '/account/listings', role: 'seller' },
    ],
}))

const profile: UserProfileTypes = {
    first_name: 'Jane',
    last_name: 'Doe',
    active_role: 'buyer',
    created_at: '',
    updated_at: '',
}

const setup = (
    profileOverrides: Partial<UserProfileTypes> = {},
    stateOverrides: Partial<AuthState> = {}
) => {
    const state: AuthState = {
        user: { id: '1', email: 'jane@example.com' },
        profile: { ...profile, ...profileOverrides },
        roles: ['buyer'],
        ...stateOverrides,
    }
    render(
        <AuthProvider loadUser={vi.fn().mockResolvedValue(state)}>
            <AccountNavigation />
        </AuthProvider>
    )
    return userEvent.setup()
}

const openMenu = async (user: ReturnType<typeof userEvent.setup>) =>
    user.click(await screen.findByRole('button', { name: /jane@example.com/ }))

beforeEach(() => {
    navigation.push.mockReset()
    navigation.pathname = '/account'
})

it('shows a loading message until the user has loaded', async () => {
    setup()
    expect(screen.getByText('Loading...')).toBeInTheDocument()
    expect(await screen.findByText('Jane Doe')).toBeInTheDocument()
})

it('says so when no one is signed in', async () => {
    setup({}, { user: null, profile: null })
    expect(await screen.findByText('No user found')).toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
})

describe('links', () => {
    it('links the site name to the homepage', async () => {
        setup()
        expect(
            await screen.findByRole('link', { name: config.name })
        ).toHaveAttribute('href', '/')
    })

    it('hides links meant for another role', async () => {
        setup()
        expect(
            await screen.findByRole('link', { name: 'Messages' })
        ).toBeInTheDocument()
        expect(
            screen.queryByRole('link', { name: 'Listings' })
        ).not.toBeInTheDocument()
    })

    it('shows links meant for the active role', async () => {
        setup({ active_role: 'seller' })
        expect(
            await screen.findByRole('link', { name: 'Listings' })
        ).toBeInTheDocument()
    })

    it.each([
        ['/account', 'Dashboard', 'Messages'],
        ['/account/messages', 'Messages', 'Dashboard'],
        ['/account/messages/123', 'Messages', 'Dashboard'],
        ['/account/messages/', 'Messages', 'Dashboard'],
    ])('on %s highlights only %s', async (pathname, active, inactive) => {
        navigation.pathname = pathname
        setup()
        expect(await screen.findByRole('link', { name: active })).toHaveClass(
            'font-bold'
        )
        expect(screen.getByRole('link', { name: inactive })).not.toHaveClass(
            'font-bold'
        )
    })

    it('does not highlight a link that only shares the start of its path', async () => {
        navigation.pathname = '/account/messages-archive'
        setup()
        expect(
            await screen.findByRole('link', { name: 'Messages' })
        ).not.toHaveClass('font-bold')
    })
})

describe('user menu', () => {
    it('opens and closes from the user button', async () => {
        const user = setup()
        await screen.findByText('Jane Doe')
        expect(screen.queryByText('Log out')).not.toBeInTheDocument()

        await openMenu(user)
        expect(screen.getByText('Log out')).toBeInTheDocument()

        await openMenu(user)
        expect(screen.queryByText('Log out')).not.toBeInTheDocument()
    })

    it('closes when one of its links is chosen', async () => {
        const user = setup()
        await openMenu(user)
        const link = screen.getByText('Share feedback')
        // jsdom can't navigate, so stop the browser's own handling of the link
        link.addEventListener('click', (event) => event.preventDefault())

        await user.click(link)

        expect(screen.queryByText('Share feedback')).not.toBeInTheDocument()
    })

    it('offers verification only to users who are not verified', async () => {
        const user = setup({ is_verified: false })
        await openMenu(user)
        expect(screen.getByText('Verification')).toBeInTheDocument()
    })

    it('hides verification for verified users', async () => {
        const user = setup({ is_verified: true })
        await openMenu(user)
        expect(screen.getByText('Account settings')).toBeInTheDocument()
        expect(screen.queryByText('Verification')).not.toBeInTheDocument()
    })

    it('goes to the logout page from Log out', async () => {
        const user = setup()
        await openMenu(user)
        await user.click(screen.getByRole('button', { name: 'Log out' }))
        expect(navigation.push).toHaveBeenCalledWith('/logout')
    })
})

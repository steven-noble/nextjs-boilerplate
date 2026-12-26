// @vitest-environment node
import jwt from 'jsonwebtoken'
import { authenticateToken, generateToken, verifyToken } from './auth.service'

// The real package throws outside a React Server Component build
vi.mock('server-only', () => ({}))

const secret = 'a-secret-used-only-in-these-tests'

beforeEach(() => vi.stubEnv('JWT_SECRET', secret))
afterEach(() => {
    vi.unstubAllEnvs()
    vi.useRealTimers()
})

it('accepts a token it generated and returns who it belongs to', () => {
    const token = generateToken({ userId: '1', role: 'admin', siteId: '2' })
    expect(authenticateToken(token)).toEqual({
        valid: true,
        userId: '1',
        role: 'admin',
        siteId: '2',
    })
})

it('never returns a password, even if a token contains one', () => {
    const token = jwt.sign({ userId: '1', password: 'example' }, secret)
    expect(authenticateToken(token)).not.toHaveProperty('password')
})

it('expires tokens after 4 hours', () => {
    vi.useFakeTimers()
    const token = generateToken({ userId: '1' })
    const hour = 60 * 60 * 1000

    vi.advanceTimersByTime(4 * hour - 1000)
    expect(authenticateToken(token).valid).toBe(true)
    vi.advanceTimersByTime(2000)
    expect(authenticateToken(token)).toEqual({ valid: false, userId: null })
})

it.each([
    ['is malformed', () => 'not-a-token'],
    ['is empty', () => ''],
    [
        'was signed with another secret',
        () => jwt.sign({ userId: '1' }, 'other'),
    ],
    ['is unsigned', () => jwt.sign({ userId: '1' }, '', { algorithm: 'none' })],
    ['has a text payload', () => jwt.sign('text', secret)],
])('rejects a token that %s', (_reason, createToken) => {
    const token = createToken()
    expect(verifyToken(token)).toBeNull()
    expect(authenticateToken(token)).toEqual({ valid: false, userId: null })
})

it('says what is wrong when JWT_SECRET is not set', () => {
    const token = generateToken({ userId: '1' })
    vi.stubEnv('JWT_SECRET', '')
    expect(() => generateToken({ userId: '1' })).toThrow(
        'JWT_SECRET is not set'
    )
    expect(() => verifyToken(token)).toThrow('JWT_SECRET is not set')
    expect(() => authenticateToken(token)).toThrow('JWT_SECRET is not set')
})

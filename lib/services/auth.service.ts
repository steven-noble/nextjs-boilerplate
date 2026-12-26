// Fails the build if this file is ever imported into browser code
import 'server-only'
import jwt, { type JwtPayload } from 'jsonwebtoken'

// Read when it's needed rather than on import, so a build doesn't require it
const getSecretKey = (): string => {
    const secretKey = process.env.JWT_SECRET
    if (!secretKey) {
        throw new Error('JWT_SECRET is not set. See .env.example.')
    }
    return secretKey
}

/**
 * Tokens are signed, not encrypted: anyone holding one can read its contents.
 * Never put a password or other secret in tokenData.
 */
export const generateToken = (
    tokenData: Record<string, unknown> & { password?: never }
): string => jwt.sign({ ...tokenData }, getSecretKey(), { expiresIn: '4h' })

/** Returns the token's contents, or null if it is invalid or has expired. */
export const verifyToken = (token: string): JwtPayload | null => {
    // Outside the try, so a missing secret isn't mistaken for an invalid token
    const secretKey = getSecretKey()
    try {
        const decoded = jwt.verify(token, secretKey)
        // A string payload means the token wasn't created by generateToken
        return typeof decoded === 'string' ? null : decoded
    } catch {
        return null
    }
}

export const authenticateToken = (token: string) => {
    const decodedToken = verifyToken(token)
    if (!decodedToken) {
        return { valid: false, userId: null }
    }

    return {
        valid: true,
        userId: decodedToken.userId,
        role: decodedToken.role,
        siteId: decodedToken.siteId,
    }
}

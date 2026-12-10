import jwt, { type JwtPayload } from "jsonwebtoken";

const secretKey = process.env.JWT_SECRET;

export const generateToken = (tokenData: Record<string, unknown>): string => {
    const token = jwt.sign({ ...tokenData }, secretKey!, { expiresIn: "4h" });
    return token;
};

export const authenticateToken = (token: string) => {
    try {
        const decodedToken = verifyToken(token);
        if (!decodedToken) {
            return { valid: false, userId: null };
        }

        const currentTimestamp = Math.floor(Date.now() / 1000);

        if (decodedToken.exp && decodedToken.exp < currentTimestamp) {
            return { valid: false, userId: null };
        }

        return {
            valid: true,
            userId: decodedToken.userId,
            role: decodedToken.role,
            siteId: decodedToken.siteId,
            password: decodedToken.password,
        };
    } catch (error) {
        console.error("Error verifying token:", error);
        return { valid: false, userId: null };
    }
};

export const verifyToken = (token: string): JwtPayload | null => {
    try {
        const decoded = jwt.verify(token, secretKey!);
        // A string payload means the token wasn't created by generateToken
        return typeof decoded === "string" ? null : decoded;
    } catch {
        return null;
    }
};

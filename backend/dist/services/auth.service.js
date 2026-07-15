import { prisma } from "../config/prisma.js";
import { comparePassword } from "../utils/hash.js";
import { generateToken } from "../utils/jwt.js";
export class AuthService {
    async login(email, password) {
        const user = await prisma.user.findUnique({
            where: {
                email
            },
            include: {
                role: true
            }
        });
        if (!user) {
            throw new Error("Invalid credentials");
        }
        const valid = await comparePassword(password, user.password);
        if (!valid) {
            throw new Error("Invalid credentials");
        }
        const token = generateToken(user.id, user.role.name);
        return {
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role.name
            }
        };
    }
}
export const authService = new AuthService();

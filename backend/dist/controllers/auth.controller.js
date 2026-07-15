import { authService } from "../services/auth.service.js";
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const result = await authService.login(email, password);
        res.cookie("token", result.token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax"
        });
        res.json({
            message: "Login success",
            user: result.user
        });
    }
    catch (error) {
        res.status(401).json({
            message: error.message
        });
    }
};
export const logout = (req, res) => {
    res.clearCookie("token");
    res.json({
        message: "Logout success"
    });
};

import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { successResponse, errorResponse } from "../utils/response.js";

export const registerUser = async (req, res) => {
    try {
        const { username, name, email, password, firstName, lastName } = req.body;

        // Handle 'name' field from frontend (split into firstName/lastName)
        let finalUsername = username;
        let finalFirstName = firstName;
        let finalLastName = lastName;

        if (name && !username) {
            // Use name as username and split for firstName/lastName
            finalUsername = name.replace(/\s+/g, '').toLowerCase();
            const nameParts = name.trim().split(' ');
            finalFirstName = nameParts[0];
            finalLastName = nameParts.slice(1).join(' ') || '';
        }

        // Validate required fields
        if (!finalUsername || !email || !password) {
            return errorResponse(res, 400, "Name, email, and password are required");
        }

        // Check user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return errorResponse(res, 400, "User already exists with this email");
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const newUser = await User.create({
            username: finalUsername,
            email,
            password: hashedPassword,
            firstName: finalFirstName,
            lastName: finalLastName,
        });

        // Create session
        req.session.user = {
            id: newUser._id,
            username: newUser.username,
            email: newUser.email,
            role: newUser.role,
        };

        return successResponse(res, 201, "User registered successfully", {
            user: {
                _id: newUser._id,
                id: newUser._id,
                username: newUser.username,
                firstName: newUser.firstName,
                lastName: newUser.lastName,
                name: `${newUser.firstName || ''} ${newUser.lastName || ''}`.trim() || newUser.username,
                email: newUser.email,
                phoneNumber: newUser.phoneNumber,
                role: newUser.role,
                createdAt: newUser.createdAt,
                updatedAt: newUser.updatedAt,
            },
            token: 'session-based-auth' // For compatibility with frontend
        });

    } catch (error) {
        console.error("REGISTER ERROR:", error);
        return errorResponse(res, 500, error.message);
    }
};

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return errorResponse(res, 400, "Email and password are required");
        }

        const user = await User.findOne({ email }).select("+password");
        if (!user) {
            return errorResponse(res, 404, "User not found. Please sign up.");
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return errorResponse(res, 400, "Invalid password");
        }

        // Create session
        req.session.user = {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
        };

        return successResponse(res, 200, "Login successful", {
            user: {
                _id: user._id,
                id: user._id,
                username: user.username,
                firstName: user.firstName,
                lastName: user.lastName,
                name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username,
                email: user.email,
                phoneNumber: user.phoneNumber,
                role: user.role,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt,
            },
            token: 'session-based-auth' // For compatibility with frontend
        });

    } catch (error) {
        console.error("LOGIN ERROR:", error);
        return errorResponse(res, 500, "Something went wrong");
    }
};

export const logoutUser = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return errorResponse(res, 500, "Error logging out");
        }
        res.clearCookie("connect.sid");
        return successResponse(res, 200, "Logged out successfully");
    });
};

export const getCurrentUser = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .populate('childProfiles')
            .select('-password');

        if (!user) {
            return errorResponse(res, 404, "User not found");
        }

        return successResponse(res, 200, "User retrieved successfully", { user });
    } catch (error) {
        console.error("GET CURRENT USER ERROR:", error);
        return errorResponse(res, 500, "Error retrieving user");
    }
};

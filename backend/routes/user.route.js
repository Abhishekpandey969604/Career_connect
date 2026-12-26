import express from "express";
import multer from "multer";
import { login, logout, register, updateProfile } from "../controllers/user.controller.js";
import isAuthenticated from "../middlewares/isAuthenticated.js";
const router = express.Router();
const registerUpload = multer({ storage: multer.memoryStorage() });
const profileUpload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, callback) => {
        if (file.fieldname === "profilePhoto" && file.mimetype.startsWith("image/")) {
            callback(null, true);
            return;
        }
        if (file.fieldname === "resume" && file.mimetype === "application/pdf") {
            callback(null, true);
            return;
        }
        callback(new Error("Invalid profile upload file."));
    }
});
router.route("/register").post(registerUpload.single("file"), register);
router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/profile/update").post(isAuthenticated, (req, res, next) => {
    profileUpload.fields([
        { name: "resume", maxCount: 1 },
        { name: "profilePhoto", maxCount: 1 }
    ])(req, res, (error) => {
        if (error) {
            const status = error.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
            return res.status(status).json({
                message: error.code === 'LIMIT_FILE_SIZE'
                    ? 'Uploaded files must be 5 MB or smaller.'
                    : error.message,
                success: false
            });
        }
        next();
    });
}, updateProfile);

export default router;
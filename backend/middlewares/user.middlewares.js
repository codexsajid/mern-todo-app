const jwt = require('jsonwebtoken');
const userModel = require('../model/user.model');


async function userMiddleware(req, res, next) {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
    if (!token) {
        return res.status(401).json({ message: "User not found" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await userModel.findById(decoded.id)
        req.user = user
        next()
    } catch (error) {
        return res.status(401).json({
            message: "Invalid Token"
        })
    }
}


module.exports = { userMiddleware };
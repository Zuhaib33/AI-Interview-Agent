import jwt from "jsonwebtoken";

const genToken = (userid) => {
    if (!process.env.JWT_SECRET_KEY) {
        throw new Error("JWT_SECRET_KEY is not configured.");
    }

    return jwt.sign(
        { userId: userid },
        process.env.JWT_SECRET_KEY,
        { expiresIn: "10d" }
    );
}

export default genToken;
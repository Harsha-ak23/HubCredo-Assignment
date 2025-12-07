import jwt from "jsonwebtoken";
const userAuthMiddleware = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (token == null) {
    return res
      .status(400)
      .json({ success: false, message: "Authentication token required" });
  }
  jwt.verify(token, process.env.SECRET, (err, user) => {
    if (err) {
      return res
        .status(403)
        .json({ message: "Token expired, Please login again" });
    }
    req.user = user;
    next();
  });
};

export default userAuthMiddleware;

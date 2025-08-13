const { verify } = require("../utils/jwt");

module.exports = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) {
    return res.status(404).json({ message: "Unauthorized" });
  }
  const token = auth.split(" ")[1];
  try {
    const data = verify(token);
    req.user = data;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};


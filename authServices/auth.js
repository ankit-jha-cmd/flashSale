const jwt = require("jsonwebtoken");
const secretKey = process.env.SECRET_KEY;

function setUser(user){
  const payload ={
    id: user._id,
    email: user.email
  };
  return jwt.sign(payload, secretKey, {
    expiresIn: "30m"
  });
}

function getUser(token){
  return jwt.verify(token, secretKey);
}

module.exports = {setUser, getUser};
const {getUser} = require("../authServices/auth"); 

async function checkAuthentication(req, res, next){
  const token = req.cookies?.uid;
  if(!token) return res.redirect("/login");
  try{
    const user = getUser(token);
    req.user = user;
    next();
  }
  catch(err){
    console.log(err);
    return res.redirect("/login");
  }
}

module.exports = checkAuthentication;
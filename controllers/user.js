const Users = require("../models/user");
const {setUser} = require("../authServices/auth")

async function handleUserSignup(req, res){
  const {name, email, password} = req.body;
  await Users.create({
    name,
    email,
    password
  });
  console.log("user entry created");
  res.redirect("/login");
}

async function handleUserLogin(req, res){
  const {email, password} = req.body;
  const user = await Users.findOne({email, password});
  if(!user){
    return res.render("login", {
      error: "wrong email or password"
    });
  }
  const token = setUser(user);
  res.cookie("uid", token);
  res.redirect("/");
}


module.exports = {
  handleUserLogin,
  handleUserSignup
}
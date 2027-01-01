const Users = require("../models/user");
const {setUser} = require("../authServices/auth")
const bcrypt = require("bcrypt");

async function handleUserSignup(req, res){
  const {name, email, password} = req.body;
  const hashPassword = await bcrypt.hash(password, 10);
  await Users.create({
    name,
    email,
    password : hashPassword
  });
  console.log("user entry created");
  res.redirect("/login");
}

async function handleUserLogin(req, res){
  const {email, password} = req.body;
  const user = await Users.findOne({email});
  if(!user || !(await bcrypt.compare(password, user.password))){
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
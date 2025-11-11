const User = require("../models/user.js");

//signup
module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
};


module.exports.signup = async (req, res) => {          
    try {
        let { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const registerdUser = await User.register(newUser, password);
        console.log(registerdUser);
        req.login(registerdUser, (err)=>{    
            if(err){                     
                return next(err);        
            }                  
        req.flash("success", "Welcome to Wanderlust!");    
        res.redirect("/listings");   
        });              
    } catch (err) {
        req.flash("error", err.message);
        res.redirect("/signup");
    }
}

//login
 module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
}


module.exports.Login = async(req, res)=>{
    req.flash("success","Welcome back to Wanderlust!");
    let redirectUrl = req.session.redirectUrl || "/listings";            
    res.redirect(redirectUrl);                 
}

//logout
module.exports.logout = (req, res, next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success", "You're logged out!");
        res.redirect("/listings");
    });
}
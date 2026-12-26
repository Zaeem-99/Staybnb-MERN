
const User = require("../models/user");

module.exports.renderSignupForm = (req, res) => {
    res.render('users/signup');
}

// module.exports.signup = async (req, res , next) => {
//     try {
//         const { username, email, password } = req.body;
//         const user = new User({ username, email });
//         const registeredUser = await User.register(user, password);
//         req.login(registeredUser, function(err) {
//             if (err) {
//                 return next(err);
//             }
//             req.flash('success', `Welcome to the Staybnb, ${registeredUser.username}!`);
//            return res.redirect('/listings'); // Redirect to home page after successful signup
//         });
//     } catch (e) {
//         req.flash('error', e.message);
//         return res.redirect('/signup'); // Redirect back to signup page on error
//     }
// }

module.exports.signup = async (req, res, next) => {
    console.log("1. Signup started");

    try {
        const { username, email, password } = req.body;
        const user = new User({ username, email });

        console.log("2. Before registration");

        const registeredUser = await User.register(user, password);

        console.log("3. Registration successful");

        req.login(registeredUser, function(err) {
            console.log("4. Inside req.login");

            if (err) {
                console.log("LOGIN ERROR:", err);
                return next(err);
            }

            console.log("5. Login successful");

            req.flash('success', `Welcome to Staybnb, ${registeredUser.username}!`);

            console.log("6. Redirecting");

            return res.redirect('/listings');
        });

    } catch (e) {
        console.log("SIGNUP ERROR:", e);
        return next(e);
    }
};


module.exports.renderLoginForm = async (req, res) => {
    res.render('users/login');
}

module.exports.login = async (req, res) => {
    req.flash('success', `Welcome back, ${req.user.username}!`);
    
    res.redirect('/listings'); // Redirect to home page after successful login
}


module.exports.logout = (req, res, next) => {
    req.logout(function(err) {
        if (err) { return next(err); }  
        req.flash('success', 'You have been logged out.');
        return res.redirect('/listings'); // 
        
    });
}
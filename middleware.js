const Listing = require('./models/listing');
const Review = require('./models/review');
const ExpressError = require('./utils/ExpressError');
module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        // ✅ Only flash if session is available
        if (req.session) {
            req.flash('error', 'You must be signed in first!');
        }
        return res.redirect('/login');
    }   
    next();
}

module.exports.isOwner = async (req, res, next) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        throw new ExpressError("Listing not found", 404);       
    }
    if (!listing.owner.equals(req.user._id)) {
        req.flash('error', 'Bhag saale owner nahi hai tu!');
        return res.redirect(`/listings/${id}`);
    }
    next();

}

module.exports.isAuthor = async (req, res, next) => {
    const { id , reviewId } = req.params;
    const review = await Review.findById(reviewId);
    
    if(!review){
        throw new ExpressError("Review not found", 404);       
    }
    if (!review.author.equals(req.user._id)) {
        req.flash('error', 'Bhag saale author nahi hai tu!');
        return res.redirect(`/listings/${id}`);
    }
    next();
}
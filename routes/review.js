const express = require('express');
const router = express.Router({ mergeParams: true });


const wrapAsync = require('../utils/wrapAsync');
const ExpressError = require('../utils/ExpressError');
const { reviewSchema } = require('../schema');
const { isLoggedIn, isAuthor } = require('../middleware');
const reviewsController = require('../controller/reviews');
const validateReviewSchema = (req, res, next) => {
  const { error } = reviewSchema.validate(req.body);
  if (error) {
    const msg = error.details.map(el => el.message).join(',');
    throw new ExpressError(msg, 400);
  }
  next();
};

router.post('/',isLoggedIn, validateReviewSchema, wrapAsync(reviewsController.createReview));

/* SHOW */

/* deleting review */
router.delete('/:reviewId',isAuthor, wrapAsync(reviewsController.deleteReview));

module.exports = router;
const express = require('express');

const router = express.Router({ mergeParams: true });

const wrapAsync = require('../utils/wrapAsync');
const ExpressError = require('../utils/ExpressError');
const { listingSchema } = require('../schema');

const { isLoggedIn , isOwner } = require('../middleware');
const {storage} = require('../cloudConfig');
const listingController = require('../controller/listings');   
const multer = require('multer');
const upload = multer({ storage });
// GET /listings - Retrieve all listings


  const validateSchema = (req, res, next) => {
    const { error, value } = listingSchema.validate(req.body.listing);

    if (error) {
        const msg = error.details.map(el => el.message).join(',');
        throw new ExpressError(msg, 400);
    }

    req.body.listing = value;
    next();
};


// router.route('/').get(wrapAsync(listingController.index))
//                  .post(isLoggedIn, validateSchema, upload.single("listings[image]"), wrapAsync(listingController.createListing) );  
// this caused error due to wrong order of functions , causinig double response causing crash

router.route('/')
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
    upload.single("listing[image]"),  // ✅ multer FIRST, correct name
    validateSchema,                    // ✅ validate AFTER body is parsed
    wrapAsync(listingController.createListing)
  );

router.route('/new').get(isLoggedIn, wrapAsync(listingController.renderNewForm));


router.route('/:id').get( wrapAsync(listingController.showListing))
                   .put(isLoggedIn, isOwner, upload.single("listing[image]"), validateSchema, wrapAsync(listingController.updateListing))
                   .delete(isLoggedIn, isOwner, wrapAsync(listingController.deleteListing));

router.get('/:id/edit', isLoggedIn,isOwner, wrapAsync(listingController.renderEditForm));




module.exports = router;

const Listing = require('../models/listing');
const ExpressError = require('../utils/ExpressError');
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAPBOX_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });
// GET /listings
module.exports.index = async (req, res) => {
  const listings = await Listing.find({});
  res.render('listings/index', { listings });
};

// GET /listings/new
module.exports.renderNewForm = (req, res) => {
  res.render('listings/new');
};

// POST /listings
module.exports.createListing = async (req, res) => {
  if (!req.file) {
    throw new ExpressError("Image is required", 400);
  }

 const response = await geocodingClient.forwardGeocode({
  query: req.body.listing.location,
  limit: 1
}).send();

console.log("Mapbox response:", response.body);

if (!response.body.features.length) {
  req.flash("error", "Location not found!");
  return res.redirect("/listings/new");
}

const coordinates = response.body.features[0].geometry;

console.log("Geometry:", coordinates);

const newListing = new Listing(req.body.listing);

newListing.owner = req.user._id;

newListing.geometry = {
  type: coordinates.type,
  coordinates: coordinates.coordinates
};

newListing.image = {
  url: req.file.path,
  filename: req.file.filename
};

console.log("Final geometry:", newListing.geometry);

await newListing.save()
  req.flash('success', 'Listing created successfully!');
  res.redirect(`/listings/${newListing._id}`);
};

// GET /listings/:id
module.exports.showListing = async (req, res) => {
  const { id } = req.params;


  const listing = await Listing.findById(id)
    .populate('owner')
    .populate({
      path: 'reviews',
      populate: { path: 'author' }
    });

  if (!listing) {
    throw new ExpressError("Listing not found", 404);
  }

  res.render('listings/show', {
    listing,
    reviews: listing.reviews,
    mapToken: process.env.MAPBOX_TOKEN
});
};

// GET /listings/:id/edit
module.exports.renderEditForm = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);

  if (!listing) {
    throw new ExpressError("Listing not found", 404);
  }

  res.render('listings/edit', { listing });
};

// PUT /listings/:id
module.exports.updateListing = async (req, res) => {
  const { id } = req.params;

  const listing = await Listing.findById(id);
  if(!listing){
    throw new ExpressError("Listing not found", 404);
  }
   
  Object.assign(listing, req.body.listing);

  const response = await geocodingClient.forwardGeocode({
    query: req.body.listing.location,
    limit: 1
  }).send();  

   
if (!response.body.features.length) {
  req.flash("error", "Location not found!");
  return res.redirect(`/listings/${id}/edit`);
}

listing.geometry =  response.body.features[0].geometry;

if(req.file){
  listing.image = {
    url: req.file.path,
    filename: req.file.filename
  };
}

await listing.save();
req.flash('success', 'Listing updated successfully!');
res.redirect(`/listings/${listing._id}`);
};

// DELETE /listings/:id
module.exports.deleteListing = async (req, res) => {
  const { id } = req.params;

  await Listing.findByIdAndDelete(id);

  req.flash('success', 'Listing deleted successfully!');
  res.redirect('/listings');
};
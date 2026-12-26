const Joi = require('joi');
console.log("Schema file loaded");

const listingSchema = Joi.object({
    title : Joi.string().required(),
    description : Joi.string().required(),
    price : Joi.number().required().min(0),

    image: Joi.object({
    filename: Joi.string().default("listingimage"),
    url: Joi.string()
        .uri()
        .empty('')
        .default("https://images.unsplash.com/photo-1494526585095-c41746248156")
}).default({
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1494526585095-c41746248156"
}),



    location : Joi.string().required(),
    country : Joi.string().required(),
 
});


const reviewSchema = Joi.object({
    review: Joi.object({   
        comment : Joi.string().required(),
        rating : Joi.number().required().min(1).max(5),
        })
})

module.exports = { listingSchema, reviewSchema };
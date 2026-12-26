const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ReviewSchema = new Schema({
  comment: {
    type: String,
    required: true,
    default: "Default Comment hai laude yeh"
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
author : {
    type: Schema.Types.ObjectId,
    ref: 'User'
}
});

const Review = mongoose.model("Review", ReviewSchema);
module.exports = Review;


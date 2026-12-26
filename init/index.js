const mongoose = require('mongoose');
const initData = require('./data');
const Listing = require('../models/listing');

async function main(){
  await mongoose.connect('mongodb://127.0.0.1:27017/WebsiteDB');
}

main()
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.log(err));


const  initDB = async () => {
  try {
    await Listing.deleteMany({});
    console.log("Cleared Listings collection");
    const formatData = initData.data.map(listing => {
      return {
        ...listing,
         owner: new mongoose.Types.ObjectId('6996f0affb50724c02e8be38') // Replace with a valid user ID from your database
      }
    });
    await Listing.insertMany(formatData);
    console.log("Inserted initial data into Listings collection");
  } catch (err) {
    console.log("Error clearing Listings collection:", err);
  }};

initDB();
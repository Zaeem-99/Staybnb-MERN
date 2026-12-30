if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const express = require('express');
const app = express();
const port = 3000;
const router = express.Router({ mergeParams: true });
const mongoose = require('mongoose');
const path = require('path');
const methodOverride = require('method-override');
const User = require('./models/user');
const Localstrategy = require('passport-local');
const passport = require('passport');
const { storage } = require('./cloudConfig');
const multer = require('multer')
const upload = multer({ storage });


const cookokieParser = require('cookie-parser');
const session = require('express-session');
// const MongoStore = require('connect-mongo').default;
const MongoStore = require('connect-mongo').default;
const flash = require('connect-flash');
/* ------------------ MIDDLEWARES ------------------ */





app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));


const secret = process.env.SESSION_SECRET;
const atlasURL = process.env.ATLASDB_URL;

console.log("Atlas URL loaded:", Boolean(atlasURL));
console.log("Atlas URL length:", atlasURL?.length);

const storeOptions = {
    mongoUrl: atlasURL,
    touchAfter: 24 * 3600,
    crypto: {
        secret: secret
    }
};

console.log("MongoStore options:", {
    mongoUrlExists: Boolean(storeOptions.mongoUrl),
    optionKeys: Object.keys(storeOptions)
});

const store = MongoStore.create(storeOptions);


app.use(cookokieParser(secret));

app.use(session({
  store: store,
  secret: secret,
  resave: false,
  saveUninitialized: true,
  cookie: {
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24 * 7 // 1 week
  }
}));

store.on("error", function (e) {
  console.log("SESSION STORE ERROR", e)
});

app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new Localstrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use(express.static(path.join(__dirname, 'public')));



app.engine('ejs', require('ejs-mate'));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');


/* ------------------ Middleware for validation ------------------ */
app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.currentUser = req.user || null ;
  next();

});


app.use('/listings', require('./routes/listing'));
app.use('/listings/:id/reviews', require('./routes/review'));
app.use('/', require('./routes/user'));

/* ------------------ ROUTES ------------------ */




app.use((err, req, res, next) => {

  if(res.headersSent) {
    return next(err);
  }
  const { statusCode = 500 } = err;
  res.status(statusCode).render('listings/error.ejs', { err });
});

/* ------------------ SERVER ------------------ */

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await mongoose.connect(process.env.ATLASDB_URL);

        console.log("Connected to MongoDB Atlas");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (err) {
        console.error("MongoDB connection error:", err);
        process.exit(1);
    }
}

startServer();


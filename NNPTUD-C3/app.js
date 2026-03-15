var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
let mongoose = require('mongoose');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var rolesRouter = require('./routes/roles');

var app = express();

// ================= VIEW ENGINE =================
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// ================= MIDDLEWARE =================
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// ================= ROUTES =================
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/roles', rolesRouter);
app.use('/api/v1/products', require('./routes/products'));
app.use('/api/v1/categories', require('./routes/categories'));

// ================= MONGODB =================
const mongoUri = "mongodb://127.0.0.1:27017/nnptud_c3";

mongoose.connect(mongoUri)
  .then(() => {
    console.log('MongoDB connected:', mongoUri);
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

mongoose.connection.on('connected', () => {
  console.log('MongoDB connected:', mongoUri);
});

mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('MongoDB disconnected');
});

// ================= 404 HANDLER =================
app.use(function(req, res, next) {
  next(createError(404));
});

// ================= ERROR HANDLER =================
app.use(function(err, req, res, next) {

  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
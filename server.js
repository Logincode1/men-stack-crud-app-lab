const express = require("express");
const db = require("./db/connection.js");
const Car = require("./models/car.js");
const methodOverride = require("method-override"); 
const morgan = require("morgan"); 

const path = require("path");
const app = express();


app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method")); 
app.use(morgan("dev")); 
// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

app.get("/", (req, res) => {
  res.render("index.ejs");
});


app.get("/cars", async (req, res) => {
  const carsData = await Car.find();
  res.render("cars/index.ejs", { cars: carsData });
});

app.get("/cars/new", (req, res) => {
  res.render("cars/new.ejs");
});

app.get("/cars/:id", async (req, res) => {
  const carData = await Car.findById(req.params.id);
  res.render("cars/show.ejs", { car: carData });
});

// POST /cars
app.post("/cars", async (req, res) => {
  if (req.body.isAvailable === "on") {
    req.body.isAvailable = true;
  } else {
    req.body.isAvailable = false;
  }
  await Car.create(req.body);
  res.redirect("/cars"); // redirect to index cars
  console.log("Second: ", req.body);
});

//Delete-------------------------------------
app.delete("/cars/:carId", async (req, res) => {
  await Car.findByIdAndDelete(req.params.carId);
  res.redirect("/cars");
});

//Update
app.get("/cars/:carId/edit", async (req, res) => {
  const foundCar = await Car.findById(req.params.carId);
  res.render("cars/edit.ejs", {
    car: foundCar,
  });
});

// PUT /cars/:carId
app.put("/cars/:carId", async (req, res) => {
  if (req.body.isAvailable === "on") {
    req.body.isAvailable = true;
  } else {
    req.body.isAvailable = false;
  }
  await Car.findByIdAndUpdate(req.params.carId, req.body);
  res.redirect("/cars/" + req.params.carId);
});






db.on("connected", () => {
  console.clear();
  console.log(`Connected to MongoDB.`);

  app.listen(3000, () => {
    console.log("Listening on port 3000");
  });
});
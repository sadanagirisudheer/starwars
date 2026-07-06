const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const peopleRoutes = require("./routes/peopleRoutes");
const planetsRoutes = require("./routes/planetsRoutes");
const filmsRoutes = require("./routes/filmsRoutes");
const starshipsRoutes = require("./routes/starshipsRoutes");
const vehiclesRoutes = require("./routes/vehiclesRoutes");
const speciesRoutes = require("./routes/speciesRoutes");

dotenv.config();

connectDB();

const app = express();


app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use("/api/auth", authRoutes);

app.use("/api/people", peopleRoutes);
app.use("/api/planets", planetsRoutes);
app.use("/api/films", filmsRoutes);
app.use("/api/starships", starshipsRoutes);
app.use("/api/vehicles", vehiclesRoutes);
app.use("/api/species", speciesRoutes);


app.get("/", (req, res) => {
    res.send("Star Wars Backend API is Running!");
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
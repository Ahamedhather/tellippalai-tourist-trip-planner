const express = require("express");
const app = express();
const path = require("path");

app.use(express.static("public"));
app.use(express.json());

app.use("/api/destinations", require("./routes/destinationRoutes"));

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
app.use("/api/trips", require("./routes/tripRoutes"));
app.use(express.json());
app.use("/api/users", require("./routes/userRoutes"));

require("dotenv").config({ path: require("path").join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");
const rutas = require("./rutas");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/", rutas);

app.listen(3000, () => {
    console.log(`sv funcionando :v`);
});

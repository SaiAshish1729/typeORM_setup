require("reflect-metadata");
const express = require("express");
const { dataSource } = require("./src/DataSourse/dataSourse");


const PORT = 4500;
const app = express();

app.use(express.json());
app.use(express.static("public"));


dataSource.initialize().then(() => {
    console.log("DataSource Sucessfully Connected With The Database!!!");
}).catch((err) => {
    console.log("DataSource Connection Failed", err);
})
app.get("/", (req, res) => {
    res.send("Hello world!");
});

app.listen(PORT, () => {
    console.log(`Listning at http://localhost:${PORT}`)
})

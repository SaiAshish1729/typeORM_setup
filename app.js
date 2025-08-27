import("reflect-metadata");
import express from "express";
import { dataSource } from "./src/DataSourse/dataSourse.js";
import { User } from "./src/entities/user.Entity.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";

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

app.post("/create-user", async (req, res) => {
    try {
        const { name, email, password, eth_balance, usd_balance, kanch_balance, } = req.body;
        const userRepo = dataSource.getRepository(User);
        const existingUser = await userRepo.findOne({ where: { email } });
        if (existingUser) {
            res.status(400).send({ message: "This user already exists." })
        }
        const hashedPassword = await bcrypt.hash(password, 6);
        const user = userRepo.create({
            name,
            email,
            password: hashedPassword,
            eth_balance,
            usd_balance,
            kanch_balance,
        });
        await userRepo.save(user);
        res.status(201).send({ message: "User created successfully.", data: user });
    } catch (error) {
        console.log(error);
        return res.status(500).send({ message: "Server error", error });
    }
});

app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const userRepo = dataSource.getRepository(User);
        const existingUser = await userRepo.findOne({ where: { email } });
        if (!existingUser) {
            res.status(400).send({ message: "This user not exists." })
        }
        const isPasswordValid = await bcrypt.compare(password, existingUser.password);
        if (!isPasswordValid) {
            return res.status(401).send({ message: "Invalid password." });
        }
        const token = jwt.sign(
            { id: existingUser.id, email: existingUser.email },
            "SECRET12$%",
            { expiresIn: "1d" }
        );
        return res.status(200).send({ message: "Login successful", token: token, data: existingUser })
    } catch (error) {
        console.log(error);
        return res.status(500).send({ message: "Server error", error });
    }
})

app.listen(PORT, () => {
    console.log(`Listning at http://localhost:${PORT}`)
})

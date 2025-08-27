import { DataSource } from "typeorm";
import { User } from "../entities/user.Entity.js";
import fs from "fs";

// export const dataSource = new DataSource({
//     type: "postgres",
//     host: "localhost",
//     port: 5432,
//     username: "postgres",
//     password: "password",
//     database: "Test_DB",
//     // logging: true,
//     synchronize: true,
//     entities: [
//         User
//     ]
// })

// cockroach_DB
export const dataSource = new DataSource({
    type: "postgres",
    host: "transaction-db-15046.j77.aws-ap-south-1.cockroachlabs.cloud",
    port: 26257,
    username: "ashish",
    password: "Uk7k20JzqMW8di8ZoJpBvw",
    database: "defaultdb",
    ssl: {
        ca: fs.readFileSync("C:/Users/ashis/AppData/Roaming/postgresql/root.crt").toString(),
    },
    synchronize: false, // keep false in production
    // logging: true,
    entities: [User],
});

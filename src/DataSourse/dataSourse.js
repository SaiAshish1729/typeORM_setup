const { DataSource } = require("typeorm");

const dataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "postgres",
    password: "password",
    database: "Test_DB",
    logging: true,
    synchronize: true,
    // entities : [
    //     User,
    //     Profile,
    //     Todo,
    //     Student,
    //     Course
    // ]
})

module.exports = {
    dataSource
}
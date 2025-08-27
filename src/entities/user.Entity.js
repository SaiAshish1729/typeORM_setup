import { EntitySchema } from "typeorm";


export const User = new EntitySchema({
    name: "User",
    tableName: "users", // @@map("users")
    indices: [
        {
            name: "idx_users_email",
            columns: ["email"],
        },
    ],
    columns: {
        id: {
            type: "bigint",
            primary: true,
            generated: "increment",
        },
        name: {
            type: "varchar",
        },
        email: {
            type: "varchar",
            unique: true,
        },
        password: {
            type: "varchar",
        },
        eth_balance: {
            type: "varchar",
        },
        usd_balance: {
            type: "varchar",
        },
        kanch_balance: {
            type: "varchar",
        },
        createdAt: {
            type: "timestamp",
            precision: 6,
            createDate: true,
        },
        updatedAt: {
            type: "timestamp",
            precision: 6,
            updateDate: true,
            nullable: true,
        },
        deletedAt: {
            type: "timestamp",
            precision: 6,
            deleteDate: true,
            nullable: true,
        },
    },
    // relations: {
    //     buyOrders: {
    //         type: "one-to-many",
    //         target: "OrderBook",
    //         inverseSide: "buyer",
    //     },
    //     sellOrders: {
    //         type: "one-to-many",
    //         target: "OrderBook",
    //         inverseSide: "seller",
    //     },
    // },
});


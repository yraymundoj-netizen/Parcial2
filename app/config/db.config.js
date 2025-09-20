module.exports = {
    HOST: "ep-green-queen-aermill9-pooler.c-2.us-east-2.aws.neon.tech",
    USER: "neondb_owner",
    PASSWORD: "npg_t8Se3RFJUnbG",
    DB: "neondb",
    dialect: "postgres",
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
};
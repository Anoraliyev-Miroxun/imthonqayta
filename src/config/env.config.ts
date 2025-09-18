import dotenv from 'dotenv';
dotenv.config();

export const config = {
    port: Number(process.env),
    db_url: String(process.env),
    token: {
        ACCESS_KEY: String(process.env.ACCESS_TOKEN_KEY),
        ACCESS_TIME: String(process.env.ACCESS_TOKEN_TIME),
        REFRESH_KEY: String(process.env.REFRESH_TOKEN_KEY),
        REFRESH_TIME: String(process.env.REFRESH_TOKEN_TIME),
    },
    superAdmin: {
        SUPERADMIN_FULLNAME: String(process.env.SUPERADMIN_FULLNAME),
        SUPERADMIN_EMAIL:String(process.env.SUPERADMIN_EMAIL),
        PASSWORD: String(process.env.PASSWORD)
    }
}


// import dotenv from 'dotenv';
// dotenv.config();

// export const config = {
//     port: Number(process.env.PORT),          
//     db_url: String(process.env.DB_URL),      
//     token: {
//         ACCESS_KEY: String(process.env.ACCESS_TOKEN_KEY),
//         ACCESS_TIME: String(process.env.ACCESS_TOKEN_TIME),
//         REFRESH_KEY: String(process.env.REFRESH_TOKEN_KEY),
//         REFRESH_TIME: String(process.env.REFRESH_TOKEN_TIME),
//     },
//     superAdmin: {
//         SUPERADMIN_FULLNAME: String(process.env.SUPERADMIN_FULLNAME),
//         SUPERADMIN_EMAIL: String(process.env.SUPERADMIN_EMAIL),
//         PASSWORD: String(process.env.PASSWORD),
//     },
// };

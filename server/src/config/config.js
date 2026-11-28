// getEnv retrieves the keys from `process.env`, so that if any are missing, it will log a message to the console.
const getEnv = (key) => {
    const value = process.env[key];
    if(!value){
        console.error("[SERVER] Missing Key " + key)
    }

    return value;
}

// ENV
export const PORT = Number(getEnv('PORT')) || 4000;
export const DB_URI = getEnv('DB_URI');
export const NODE_ENV = getEnv('NODE_ENV');
export const IS_PRODUCTION = (NODE_ENV.toLowerCase() === 'production');
export const PASSWORD_SALT = Number(getEnv('PASSWORD_SALT'));
export const JWT = {
    //Secret
    ACCESS_TOKEN_SECRET: getEnv('ACCESS_TOKEN_SECRET'),
    REFRESH_TOKEN_SECRET: getEnv('REFRESH_TOKEN_SECRET'),

    //Expires
    accessExpires: "10m",
    refreshExpires: "90d",

    //Cookie Max Age
    refreshMaxAge: 90 * 24 * 60 * 60 * 1000 // 90 days in ms
}

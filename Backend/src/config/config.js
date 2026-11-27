import "dotenv/config";

if(!process.env.PORT) {
    throw new Error("Missing required environment variable: PORT");
}

if(!process.env.MONGO_URI) {
    throw new Error("Missing required environment variable: MONGO_URI");
}

export const CONFIG = {
    PORT: process.env.PORT,
    MONGO_URI: process.env.MONGO_URI
}
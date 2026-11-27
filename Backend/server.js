import app from "./src/app.js";
import { CONFIG } from "./src/config/config.js";
import { connectToDB } from "./src/config/db.js";

app.listen(CONFIG.PORT, async () => {
    await connectToDB();
    console.log(`Server listening at PORT ${CONFIG.PORT}`);
});
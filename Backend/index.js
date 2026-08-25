import dotenv from "dotenv";
dotenv.config({ path: "./env/.env" });   // load env FIRST before anything else

import app       from "./src/app.js";
import connectDB from "./Config/db.config.js";  // fixed: capital C to match folder

const PORT = process.env.PORT || 3000;

await connectDB();

app.listen(PORT, () => {
  console.log(`✅  Server running on http://localhost:${PORT}`);
});

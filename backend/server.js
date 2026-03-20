const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const app = express();
const cors = require("cors");
const db = require("./configs/db.configs");
const router = require("./routes/schools.routes");
db
app.use(express.json())
const PORT = process.env.PORT || 8000
app.use(cors())
app.use("/api",router)
app.listen(PORT,()=>{
    console.log(`Server is started on PORT ${PORT}`)
})

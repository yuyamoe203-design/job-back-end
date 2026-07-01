require("dotenv").config();
const express = require("express");
const app = express();

const connectDB = require("./dbconfig.js");
const cors = require("cors");
const userRouter = require("./routers/employeeRouters/userRouter");
const profileRouter = require("./routers/employeeRouters/profileRouter");
const jobRouter = require("./routers/employeeRouters/jobRouter");
const adminRouter = require("./routers/adminRouters/adminRouter");
app.use(express.json({ limit: "10mb" }));
app.use(cors());
app.use(express.static("public"));
// app.get("/hello", (req, res) => {
//   res.send("HELLO BACKEND");
// });
app.use("/users", userRouter);

app.use("/profile", profileRouter);

app.use("/postjob", jobRouter);

app.use("/admin", adminRouter);

app.listen(process.env.PORT, async () => {
  console.log(`server i running on port ${process.env.PORT}`);

  await connectDB();
});

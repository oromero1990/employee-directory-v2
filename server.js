import express from "express";
import employeeRouter from "./routers/employees.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/employees", employeeRouter);

// 🔥 Catch-all error-handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack); // Log error
  res.status(500).send({ error: "Something went wrong!" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

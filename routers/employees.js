import express from "express";
const router = express.Router();

const employees = [];

router.get("/", (req, res) => {
  res.send(employees);
});

router.post("/", (req, res) => {
  const { name } = req.body;
  if (!name || typeof name !== "string") {
    return res
      .status(400)
      .send({ error: "Name is required and must be a string." });
  }

  const newEmployee = {
    id: employees.length + 1,
    name,
  };

  employees.push(newEmployee);
  res.status(201).send(newEmployee);
});

export default router;

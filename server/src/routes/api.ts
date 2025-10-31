import { Router } from "express";

const router = Router();

// Sample API endpoints
router.get("/users", (req, res) => {
  const users = [
    { id: 1, name: "John Doe", email: "john@example.com" },
    { id: 2, name: "Jane Smith", email: "jane@example.com" },
    { id: 3, name: "Bob Johnson", email: "bob@example.com" },
  ];
  res.json(users);
});

router.get("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const user = { id, name: `User ${id}`, email: `user${id}@example.com` };
  res.json(user);
});

router.post("/users", (req, res) => {
  const { name, email } = req.body;
  const newUser = {
    id: Date.now(),
    name,
    email,
    createdAt: new Date().toISOString(),
  };
  res.status(201).json(newUser);
});

export { router as apiRouter };

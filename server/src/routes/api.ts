import { Router } from "express";

const router = Router();

// Generate 30 dummy users
const generateUsers = () => {
  const users = [];
  const firstNames = [
    "John",
    "Jane",
    "Bob",
    "Alice",
    "Charlie",
    "Diana",
    "Eve",
    "Frank",
    "Grace",
    "Henry",
  ];
  const lastNames = [
    "Smith",
    "Johnson",
    "Williams",
    "Brown",
    "Jones",
    "Garcia",
    "Miller",
    "Davis",
    "Rodriguez",
    "Martinez",
  ];

  for (let i = 1; i <= 30; i++) {
    const firstName = firstNames[(i - 1) % firstNames.length];
    const lastName =
      lastNames[Math.floor((i - 1) / firstNames.length) % lastNames.length];
    users.push({
      id: i,
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${
        i > 10 ? i : ""
      }@example.com`,
    });
  }
  return users;
};

const allUsers = generateUsers();

// Sample API endpoints with pagination
router.get("/users", (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  const paginatedUsers = allUsers.slice(startIndex, endIndex);
  const totalUsers = allUsers.length;
  const totalPages = Math.ceil(totalUsers / limit);

  res.json({
    users: paginatedUsers,
    pagination: {
      currentPage: page,
      totalPages: totalPages,
      totalUsers: totalUsers,
      limit: limit,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  });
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

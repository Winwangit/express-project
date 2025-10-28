import express from 'express';
import { PrismaClient } from '@prisma/client';

const app = express();
const port = 3000;
const prisma = new PrismaClient();

app.use(express.json());

//Create a user
app.post('/users', async (req, res) => {
  try {
    const { firstName, lastName, email } = req.body;

    const user = await prisma.user.create({
      data: {
        firstName,
        lastName,
        email,
      },
    });

    res.status(201).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create user' });
  }
});

//Get all users
app.get('/users', async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

//Get a user by ID
app.get('/users/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id); // convert to number!
    const user = await prisma.user.findUnique({
      where: { id },
    });

    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

//Update a user
app.put('/users/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { firstName, lastName, email } = req.body;

    const user = await prisma.user.update({
      where: { id },
      data: { firstName, lastName, email },
    });

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// Delete a user
app.delete('/users/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    await prisma.user.delete({
      where: { id },
    });

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

//Start server
app.listen(port, () => {
  console.log(`🚀 Server is running on port ${port}`);
});

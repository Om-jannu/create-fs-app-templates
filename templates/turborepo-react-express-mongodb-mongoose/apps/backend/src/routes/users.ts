import { Router } from 'express';
import { z } from 'zod';
import { User } from '../models/User';

export const userRouter = Router();

const CreateUserSchema = z.object({
  name:  z.string().min(2),
  email: z.string().email(),
});

const UpdateUserSchema = CreateUserSchema.partial();

/** GET /users */
userRouter.get('/', async (_req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json(users);
});

/** GET /users/:id */
userRouter.get('/:id', async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) { res.status(404).json({ message: 'User not found' }); return; }
  res.json(user);
});

/** POST /users */
userRouter.post('/', async (req, res) => {
  const data = CreateUserSchema.parse(req.body);
  const user = await User.create(data);
  res.status(201).json(user);
});

/** PATCH /users/:id */
userRouter.patch('/:id', async (req, res) => {
  const data = UpdateUserSchema.parse(req.body);
  const user = await User.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
  if (!user) { res.status(404).json({ message: 'User not found' }); return; }
  res.json(user);
});

/** DELETE /users/:id */
userRouter.delete('/:id', async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.status(204).send();
});

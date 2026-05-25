import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';

export const userRouter = Router();

const CreateUserSchema = z.object({
  name:  z.string().min(2),
  email: z.string().email(),
});

const UpdateUserSchema = CreateUserSchema.partial();

/** GET /users */
userRouter.get('/', async (_req, res) => {
  const users = await prisma.user.findMany({ orderBy: { createdAt: 'desc' } });
  res.json(users);
});

/** GET /users/:id */
userRouter.get('/:id', async (req, res) => {
  const user = await prisma.user.findUniqueOrThrow({ where: { id: req.params.id } });
  res.json(user);
});

/** POST /users */
userRouter.post('/', async (req, res) => {
  const data = CreateUserSchema.parse(req.body);
  const user = await prisma.user.create({ data });
  res.status(201).json(user);
});

/** PATCH /users/:id */
userRouter.patch('/:id', async (req, res) => {
  const data = UpdateUserSchema.parse(req.body);
  const user = await prisma.user.update({ where: { id: req.params.id }, data });
  res.json(user);
});

/** DELETE /users/:id */
userRouter.delete('/:id', async (req, res) => {
  await prisma.user.delete({ where: { id: req.params.id } });
  res.status(204).send();
});

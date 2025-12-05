import express, { NextFunction, Request, Response } from "express";
import config from "./config";
import initDB, { pool } from "./config/db";
import { logger } from "./middleware/logger";
import { userRoutes } from "./modules/user/user.routes";
import { todoRoutes } from "./modules/todo/todo.routes";
import { authRouters } from "./modules/auth/auth.routes";

const app = express();

// Parser //
app.use(express.json());

// Initializing Database //
initDB();

app.get('/', logger, (req: Request, res: Response) => {
  res.send('Hello Meow Meow Cheow Cheow!')
});

// Users CRUD //
app.use("/users", userRoutes);

// Todos CRUD //
app.use('/todos', todoRoutes);

// Auth Routes //
app.use("/auth", authRouters);


app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.path
  })
})

export default app; 
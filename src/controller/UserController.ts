import { Request, Response } from "express";
import { UserRepository } from "../repository/UserRepository";
import { HashService } from "../utils/hashService";

const userRepository = new UserRepository();
const hashService = new HashService();

export class UserController {
  async create(req: Request, res: Response) {
    try {
      const { name, email, password, role } = req.body;

      if (!name || !email || !password || !role) {
        return res.status(400).json({
          message: "Todos os campos são obrigatórios",
        });
      }

      if (name.length < 3 || password.length < 6) {
        return res.status(400).json({
          message:
            "Nome deve ter pelo menos 3 caracteres e senha pelo menos 6 caracteres",
        });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          message: "Email inválido",
        });
      }

      const userExists = await userRepository.findByEmail(email);

      if (userExists) {
        return res.status(400).json({
          message: "Usuário já existe",
        });
      }

      const hashedPassword = await hashService.hash(password);

      const user = await userRepository.create({
        name,
        email,
        password: hashedPassword,
        role,
      });

      return res.status(201).json(user);
    } catch (error) {
      return res.status(500).json({
        message: "Erro interno",
      });
    }
  }

  async list(req: Request, res: Response) {
    const users = await userRepository.findAll();
    return res.json(users);
  }
}

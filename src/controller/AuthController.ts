import { Request, Response } from "express";
import { UserRepository } from "../repository/UserRepository";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const userRepository = new UserRepository();

export class AuthController {
  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          message: "Email e senha são obrigatórios",
        });
      }

      const user = await userRepository.findByEmail(email);

      if (!user) {
        return res.status(401).json({
          message: "Usuário ou senha inválidos",
        });
      }

      const passwordMatch = await bcrypt.compare(password, user.password);

      if (!passwordMatch) {
        return res.status(401).json({
          message: "Usuário ou senha inválidos",
        });
      }

      const token = jwt.sign(
        {
          id: user.id,
          role: user.role,
        },
        process.env.JWT_SECRET as string,
        {
          expiresIn: "8h",
        },
      );

      return res.json({
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      return res.status(500).json({
        message: "Erro interno",
      });
    }
  }
  async register(req: Request, res: Response) {
    try {
      const { name, email, password, role } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({
          message: "Nome, email e senha são obrigatórios",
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

      const hashedPassword = await bcrypt.hash(password, 8);

      const user = await userRepository.create({
        name,
        email,
        password: hashedPassword,
        role: role || "promoter",
      });

      return res.status(201).json({
        message: "Usuário criado com sucesso",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      return res.status(500).json({
        message: "Erro interno",
      });
    }
  }
}

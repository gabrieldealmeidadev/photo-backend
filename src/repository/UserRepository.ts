import { db } from "../database/connection";
import { CreateUserDTO } from "../types/UserRepository";

export class UserRepository {
  async create(data: CreateUserDTO) {
    const [user] = await db("users").insert(data).returning("*");

    return user;
  }

  async findByEmail(email: string) {
    return await db("users").where({ email }).first();
  }

  async findAll() {
    return await db("users").select("*");
  }
}

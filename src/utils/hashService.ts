import bcrypt from "bcryptjs";

export class HashService {
  async hash(password: string): Promise<string> {
    return bcrypt.hash(password, 8);
  }

  async compare(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }
}

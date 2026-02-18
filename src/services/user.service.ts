import { User } from "../models/user.model";

export class UserService {
  static async getById(id: number) {
    return User.findByPk(id);
  }

  static async getAll() {
    return User.findAll();
  }

  static async blockUser(id: number) {
    return User.update({ isActive: false }, { where: { id } });
  }
}

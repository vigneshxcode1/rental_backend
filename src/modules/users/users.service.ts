import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  // 🔎 Find user by phone
  async findByPhone(phone: string) {
    return this.prisma.user.findUnique({
      where: { phone },
    });
  }

  // ➕ Create new user
  async createUser(data: {
    phone: string;
    name?: string;
    gmail?: string;
  }) {
    return this.prisma.user.create({
      data,
    });
  }
}

import { BadRequestException, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { compare, hash } from "bcryptjs";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateUserDto } from "src/shared/schemas/user-create-schema";

@Injectable()
export class UserService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(data: CreateUserDto) {
    const passwordHashed = await hash(data.password, 6);

    const user = await this.prisma.user.create({
      data: {
        email:data.email,
        name: data.name,
        password: passwordHashed
      }
    });

    return {
      user,
    }
  }
}
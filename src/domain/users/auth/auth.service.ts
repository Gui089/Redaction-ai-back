import { Injectable, UnauthorizedException } from "@nestjs/common";
import { UserService } from "../user.service";
import { JwtService } from "@nestjs/jwt";
import { PrismaService } from "src/prisma/prisma.service";
import { compare } from "bcryptjs";

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService
  ) {}

  async signIn(email: string, password: string) {
    const user = await this.prisma.user.findFirst({
      where: { email }
    });

    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const passwordDoesMatches = await compare(password, user.password);

    if (!passwordDoesMatches) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const payload = { sub: user.id, username: user.name };

    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
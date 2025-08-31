import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";


@Controller('login')
export class AuthController {
  constructor(
    private readonly authService: AuthService
  ) {}

  @Post()
  async login(@Body() data: {email:string, password:string}) {
    return this.authService.signIn(data.email, data.password);
  }
}
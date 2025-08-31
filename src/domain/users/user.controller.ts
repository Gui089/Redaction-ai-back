import { Body, Controller, Post, UsePipes } from "@nestjs/common";
import { ZodValidationPipe } from "src/shared/pipes/zod-validation.pipe";
import { CreateUserDto, createUserSchema } from "src/shared/schemas/user-create-schema";
import { UserService } from "./user.service";


@Controller('user')
export class UserController {
  constructor(private readonly userService:UserService) {}
  
  @Post()
  @UsePipes(new ZodValidationPipe(createUserSchema))
  async createUser(@Body() createUserDto: CreateUserDto) {
     this.userService.create(createUserDto);
  }
}
import { Module } from "@nestjs/common";
import { RedactionController } from "./redaction.controller";
import { RedactionService } from "./redaction.service";
import { ConfigModule } from "src/config/config.module";

@Module({
  imports:[ConfigModule],
  controllers:[RedactionController],
  providers:[RedactionService]
})

export class RedactionModule {}
import { Body, Controller, Inject, Post } from "@nestjs/common";
import { RedactionService } from "./redaction.service";


@Controller("redaction")
export class RedactionController {
  constructor(
    @Inject(RedactionService)
    private readonly redactionSerive:RedactionService
  ) {}
  
  @Post()
  async createRedaction(@Body() body:{redaction:string}) {
     const textToCorrect = body.redaction;
     return this.redactionSerive.correctionRedaction(textToCorrect);
  }
}
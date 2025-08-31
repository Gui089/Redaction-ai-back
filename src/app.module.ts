import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RedactionModule } from './domain/redaction/redaction.module';
import { ConfigModule } from './config/config.module';
import { UserModule } from './domain/users/user.module';
import { AuthModule } from './domain/users/auth/auth.module';

@Module({
  imports: [RedactionModule,ConfigModule, UserModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

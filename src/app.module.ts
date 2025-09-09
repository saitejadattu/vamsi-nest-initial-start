import { Module } from '@nestjs/common';
import { DatabaseModule } from './config/databaseModule';
import { UserModule } from './user-module/user-module';
import { AuthModule } from './auth-module/auth-module';

@Module({
  imports: [DatabaseModule, UserModule, AuthModule],
})
export class AppModule {}

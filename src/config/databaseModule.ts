import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      useFactory: () => ({
        uri:
          process.env.MONGO_URI || 'mongodb+srv://killer:Dg1Z8DfSbQxm0b0t@cluster0.j1ccr.mongodb.net/',
      }),
    }),
  ],
})
export class DatabaseModule {}

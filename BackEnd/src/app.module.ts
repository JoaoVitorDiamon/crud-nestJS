import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { FarmerModule } from './farmers/farmer.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://root:root@localhost:27017/agriculture?authSource=admin'),
    FarmerModule,
  ],
})
export class AppModule {}

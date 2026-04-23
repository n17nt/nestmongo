import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Mongoose } from 'mongoose';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductModule } from './product/product.module';
import { MulterModule } from '@nestjs/platform-express';
import multer from 'multer';

@Module({
  imports: [
MulterModule.register({
  storage:multer.diskStorage({
    destination:"./upload",
    filename:(req, file, cb)=>{
      console.log(file);
      
      cb(null,file.originalname)
    }
  })
}),
MongooseModule.forRoot("mongodb://localhost:27017/nest-mango"), ProductModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

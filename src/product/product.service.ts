import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Product } from 'src/schemas/product.smema';
import { Model } from 'mongoose';

@Injectable()
export class ProductService {

  constructor( @InjectModel(Product.name)  private readonly productModel:Model<Product>){}
 async create(createProductDto: CreateProductDto) {
    let product =await this.productModel.create(createProductDto)
    return product
  }

  findAll() {
    return this.productModel.find()
  }

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}

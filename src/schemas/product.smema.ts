
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProductDocument = HydratedDocument<Product>;

@Schema()
export class Product {
  @Prop({type:String, required:true})
  name: string;

  @Prop({type:Number, required:true})
  price: number;

  @Prop({type:Number, required:true})
  quantity: Number;

  @Prop({type:String})
  color:string

  @Prop({type:String, default:"bor"})
  in_stock: string;

  @Prop({enum:['kiyim', 'elektronika', 'kitoblar'], })
   category:string
}

export const ProductSchema = SchemaFactory.createForClass(Product);

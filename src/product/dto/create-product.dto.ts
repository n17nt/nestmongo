import { ApiProperty } from "@nestjs/swagger"

export class CreateProductDto {
    @ApiProperty()
    name:string
    @ApiProperty()
    quantity:number
    @ApiProperty()
    price:number
    @ApiProperty({enum:['kiyim', 'elektronika', 'kitoblar']})
    category:string
    @ApiProperty()
    color:string
}

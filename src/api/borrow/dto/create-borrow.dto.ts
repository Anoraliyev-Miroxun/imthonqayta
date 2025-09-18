import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsInt, IsNotEmpty, IsNumber } from "class-validator";
import { NumericType } from "typeorm";

export class CreateBorrowDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    userId:number;

    @ApiProperty()
    @IsArray()
    @IsInt({ each: true })
    bookIds: number[];
}

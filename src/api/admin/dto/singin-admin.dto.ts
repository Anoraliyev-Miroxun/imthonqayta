import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString, IsStrongPassword } from "class-validator";

export class SinginUserDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsEmail()
    @IsString()
    email:string;

    
    @ApiProperty()
    @IsStrongPassword()
    @IsNotEmpty()
    @IsString()
    password:string;
}


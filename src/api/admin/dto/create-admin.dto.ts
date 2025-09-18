import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString, IsStrongPassword } from "class-validator";

export class CreateUserDto {

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    full_name:string;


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


//   @Column({ type: 'varchar' })
//   full_name: string;

//   @Column({ type: 'varchar', unique: true })
//   email: string;

//   @Column({ type: 'varchar' })
//   password: string;

//   @Column({ type: 'enum', enum: Roles, default: Roles.OQUVCHI })
//   role: Roles;

//   @OneToMany(() => Borrow, (borrow) => borrow.user)
//   borrow: Borrow[];

//   @OneToMany(() => History, (history) => history.user)
//   history: History[];
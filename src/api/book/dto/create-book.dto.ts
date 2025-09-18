import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateBookDto {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    author: string;

    @ApiProperty()
    @IsNumber()
    @IsNotEmpty()
    published_year: number;

}


//   @Column({ type: 'varchar' })
//   title: string;

//   @Column({ type: 'varchar' })
//   author: string;

//   @Column({ type: 'int' })
//   published_year: number;

//   @Column({ type: 'boolean', default: true })
//   available: boolean;

//   @OneToMany(() => History, (history) => history.book)
//   history: History[];

//   @OneToMany(() => Borrow, (borrow) => borrow.book)
//   borrow: Borrow[];
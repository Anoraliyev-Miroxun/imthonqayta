import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { BookService } from './book.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { AuthGuard } from 'src/common/guard/auth-guard';
import { RolesGuard } from 'src/common/guard/role-guard';
import { AsseccRole } from 'src/common/decorator/role-decorator';
import { Roles } from 'src/common/enum/user-role';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('book')
export class BookController {
  constructor(private readonly bookService: BookService) { }

  @UseGuards(AuthGuard, RolesGuard)
  @AsseccRole(Roles.KUTUBXONACHI,Roles.ADMIN)
  @Post()
  @ApiBearerAuth()
  create(@Body() createBookDto: CreateBookDto) {
    return this.bookService.create(createBookDto);
  }


  @Get()
  findAll() {
    return this.bookService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.bookService.byIdGet(+id);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @AsseccRole(Roles.KUTUBXONACHI,Roles.ADMIN)
  @Patch(":id")
  @ApiBearerAuth()
  update(@Param('id') id: string, @Body() updateBookDto: UpdateBookDto) {
    return this.bookService.update(+id, updateBookDto);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @AsseccRole(Roles.KUTUBXONACHI,Roles.ADMIN)
  @Delete(":id")
  @ApiBearerAuth()
  remove(@Param('id') id: string) {
    return this.bookService.delete(+id);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @AsseccRole(Roles.KUTUBXONACHI,Roles.ADMIN,Roles.SUPERADMIN)
  @Get(":id")
  @ApiBearerAuth()
  findOneBorrow(@Param('id') id: string) {
    return this.bookService.byIdGet(+id,{relations:{history:true}});
  }


  @AsseccRole(Roles.SUPERADMIN, Roles.ADMIN, Roles.KUTUBXONACHI)
  @Get('StatikaUser')
  @ApiBearerAuth()
  statistikaUser() {
    return this.bookService.engKopKitobOlganUser()
  }

  @Get('StatikaBook')
  statistikaBook() {
    return this.bookService.engKopBorrowQilinganKitob()
  }


}

import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { BorrowService } from './borrow.service';
import { CreateBorrowDto } from './dto/create-borrow.dto';
import { UpdateBorrowDto } from './dto/update-borrow.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AsseccRole } from 'src/common/decorator/role-decorator';
import { Roles } from 'src/common/enum/user-role';
import { AuthGuard } from 'src/common/guard/auth-guard';
import { RoleGuard } from 'src/common/guard/role-guard';

@ApiTags("Borrow")
@Controller('borrow')
export class BorrowController {
  constructor(private readonly borrowService: BorrowService) { }

  @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.OQUVCHI,Roles.SUPERADMIN)
  @Post()
  @ApiBearerAuth()
  create(@Body() createBorrowDto: CreateBorrowDto) {
    return this.borrowService.createBorrow(createBorrowDto);
  }

  @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.ADMIN,Roles.SUPERADMIN,Roles.KUTUBXONACHI)
  @Get()
  @ApiBearerAuth()
  findAll() {
    return this.borrowService.findAll({relations:{book:true,user:true}});
  }

  @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.ADMIN,Roles.SUPERADMIN,Roles.KUTUBXONACHI)
  @Get(":id")
  @ApiBearerAuth()
  findOne(@Param('id') id: string) {
    return this.borrowService.byIdGet(+id);
  }


  @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.ADMIN,Roles.SUPERADMIN,Roles.KUTUBXONACHI)
  @Patch(':id')
  @ApiBearerAuth()
  update(@Param('id') id: string, @Body() updateBorrowDto: UpdateBorrowDto) {
    return this.borrowService.updateBorrow(+id, updateBorrowDto);
  }

    @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.ADMIN,Roles.SUPERADMIN,Roles.KUTUBXONACHI)
  @Delete(':id')
  @ApiBearerAuth()
  remove(@Param('id') id: string) {
    return this.borrowService.delete(+id);
  }
}

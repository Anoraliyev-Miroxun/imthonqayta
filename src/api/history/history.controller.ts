import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { HistoryService } from './history.service';
import { AuthGuard } from 'src/common/guard/auth-guard';
import { RolesGuard } from 'src/common/guard/role-guard';
import { AsseccRole } from 'src/common/decorator/role-decorator';
import { Roles } from 'src/common/enum/user-role';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('history')
export class HistoryController {
  constructor(private readonly historyService: HistoryService) { }



  @UseGuards(AuthGuard, RolesGuard)
  @AsseccRole(Roles.ADMIN, Roles.SUPERADMIN, Roles.KUTUBXONACHI)
  @Get()
  @ApiBearerAuth()
  findAll() {
    return this.historyService.findAll();
  }

  @UseGuards(AuthGuard, RolesGuard)
  @AsseccRole(Roles.ADMIN, Roles.SUPERADMIN, Roles.KUTUBXONACHI,"ID")
  @Get(":id")
  @ApiBearerAuth()
  findOne(@Param('id') id: string) {
    return this.historyService.byIdGet(+id,{relations:["book","user"]});
  }

}

import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Res } from '@nestjs/common';
import { UserService } from './admin.service';
import { CreateUserDto } from './dto/create-admin.dto';
import { UpdateUserDto } from './dto/update-admin.dto';
import { AuthGuard } from 'src/common/guard/auth-guard';
import { RoleGuard } from 'src/common/guard/role-guard';
import { AsseccRole } from 'src/common/decorator/role-decorator';
import { Roles } from 'src/common/enum/user-role';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { SinginUserDto } from './dto/singin-admin.dto';
import type { Response } from 'express';
import { AuthService } from '../auth/auth.service';
import { CookieGetter } from 'src/common/decorator/cookie-parser';

@Controller('admin')
export class AdminController {
  constructor(
    private readonly UserService: UserService,
    private readonly authService: AuthService

  ) { }


  @ApiOperation({
    summary: 'generete new token',
  })
  @Post('token')
  newToken(@CookieGetter('userToken' as string) token: string) {
    return this.authService.newToken(this.UserService.getRepo, token);
  }


  @ApiOperation({
    summary: 'sing out user',
  })
  @Post('signout')
  signOut(
    @CookieGetter('userToken') token: string, @Res({ passthrough: true }) res: Response,
  ) {
    return this.authService.signOut(
      this.UserService.getRepo,
      token,
      res,
      'userToken',
    );
  }


  @ApiOperation({
    summary: 'Singin user',
  })
  @Post('signin')
  signin(
    @Body() signInDto: SinginUserDto,
    @Res({ passthrough: true }) res: Response,) {
    return this.UserService.signIn(signInDto, res);
  }

  //+++++++++++++++++ ADMIN +++++++++++++++++
  @ApiOperation({
    summary: 'admin yaratish superadmin uchun',
  })
  @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.SUPERADMIN)
  @Post("createA")
  @ApiBearerAuth()
  create(@Body() createUserDto: CreateUserDto) {
    return this.UserService.createUser(createUserDto, Roles.ADMIN);
  }

  @ApiOperation({
    summary: 'Hamma adminlarni olip kelish superadmin uchun',
  })
  @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.SUPERADMIN)
  @Get("getA")
  @ApiBearerAuth()
  findAll() {
    return this.UserService.findAll({ where: { role: Roles.ADMIN } });
  }

  @ApiOperation({
    summary: 'id boyicha adminni olip kelish superadmin uchun',
  })
  @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.SUPERADMIN, "ID")
  @Get(":id")
  @ApiBearerAuth()
  findOne(@Param('id') id: string) {
    return this.UserService.byIdGet(+id, { where: { role: Roles.ADMIN } });
  }

  @ApiOperation({
    summary: 'id bilan malumoatni ozgartish adminlarni superadmin va adminlar uchun',
  })
  @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.SUPERADMIN, "ID")
  @Patch("patchA:id")
  @ApiBearerAuth()
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.UserService.updateUser(+id, updateUserDto, Roles.ADMIN);
  }


  @ApiOperation({
    summary: 'admin ochirish superadmin uchun',
  })
  @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.SUPERADMIN)
  @Delete("deleteA/:id")
  @ApiBearerAuth()
  remove(@Param('id') id: string) {
    return this.UserService.delete(+id);
  }

  //+++++++++++++++++ ADMIN +++++++++++++++++


  //+++++++++++++++++ KUTUBXONACHI +++++++++++++++++

  @ApiOperation({
    summary: 'kutubxonachi yaratish superadmin va admin uchun',
  })
  @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.SUPERADMIN, Roles.ADMIN)
  @Post("kutubxonachi")
  @ApiBearerAuth()
  createKutubxonachi(@Body() createUserDto: CreateUserDto) {
    return this.UserService.createUser(createUserDto, Roles.KUTUBXONACHI);
  }

  @ApiOperation({
    summary: 'barcha kutubxonachilarni korish superadmin va admin uchun',
  })
  @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.ADMIN, Roles.SUPERADMIN,Roles.ADMIN)
  @Get("kutubxonachi")
  @ApiBearerAuth()
  findAllKutubxonachi() {
    return this.UserService.findAll({ where: { role: Roles.KUTUBXONACHI } });
  }

  @ApiOperation({
    summary: 'id boyicha malumot korish admin ozi va superadmin admin uchun',
  })
  @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.SUPERADMIN, Roles.ADMIN, "ID")
  @Get("kutubxonachi/:id")
  @ApiBearerAuth()
  findOneKutubxonachi(@Param('id') id: string) {
    return this.UserService.byIdGet(+id, { where: { role: Roles.KUTUBXONACHI } });
  }

  @ApiOperation({
    summary: 'update ozi va superadmin va admin uchun',
  })
  @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.SUPERADMIN, Roles.ADMIN, "ID")
  @Patch("kutubxonachi/:id")
  @ApiBearerAuth()
  updateKutubxonachi(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.UserService.updateUser(+id, updateUserDto, Roles.KUTUBXONACHI);
  }

  @ApiOperation({
    summary: 'ochirsh admin va superadmin uchun',
  })
  @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.SUPERADMIN, Roles.ADMIN)
  @Delete("kutubxonachi/:id")
  @ApiBearerAuth()
  removeKutubxonachi(@Param('id') id: string) {
    return this.UserService.delete(+id);
  }

  //+++++++++++++++++ KUTUBXONACHI +++++++++++++++++


  //+++++++++++++++++ OQUVCHI +++++++++++++++++

  @ApiOperation({
    summary: 'oqvchi registratsiyadan otish',
  })
  @Post("oquvchi")
  createOquvchi(@Body() createUserDto: CreateUserDto) {
    return this.UserService.createUser(createUserDto, Roles.OQUVCHI);
  }

  @ApiOperation({
    summary: 'get qilish hamma oquvchilarni superadmin va admin uchun',
  })
  @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.SUPERADMIN, Roles.ADMIN, Roles.KUTUBXONACHI)
  @Get("oquvchi")
  @ApiBearerAuth()
  findAllOquvchi() {
    return this.UserService.findAll({ where: { role: Roles.KUTUBXONACHI } });
  }

  @ApiOperation({
    summary: 'get qilishi id boyicha ozi va admin va superadmin kutubxonachi uchun',
  })
  @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.SUPERADMIN, Roles.ADMIN, Roles.KUTUBXONACHI, "ID")
  @Get("oquvchi/:id")
  @ApiBearerAuth()
  findOneOquvchi(@Param('id') id: string) {
    return this.UserService.byIdGet(+id, { where: { role: Roles.OQUVCHI } });
  }


  @ApiOperation({
    summary: 'update qilish id boyicha admin superadmin kutubxonachi va ozi uchun',
  })
  @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.SUPERADMIN, Roles.ADMIN, Roles.KUTUBXONACHI, "ID")
  // @Patch("oquvchi/:id")
  @Patch("patchA/:id")

  @ApiBearerAuth()
  updateOquvchi(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.UserService.updateUser(+id, updateUserDto, Roles.OQUVCHI);
  }

  @ApiOperation({
    summary: 'ochirish admin va superadmin uchun',
  })
  @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.SUPERADMIN, Roles.ADMIN)
  @Delete("oquvchi/:id")
  @ApiBearerAuth()
  removeOquvchi(@Param('id') id: string) {
    return this.UserService.delete(+id);
  }


  //oquvchi ozini borrowlarini korishi

  @ApiOperation({
    summary: 'oquvchini borrowlarini korish ozi admin superadmin kutubxonachi uchun',
  })
  @UseGuards(AuthGuard, RoleGuard)
  @AsseccRole(Roles.SUPERADMIN, Roles.ADMIN, Roles.KUTUBXONACHI, "ID")
  @Get("getborrow:id")
  @ApiBearerAuth()
  getBorrowByOquvchi(@Param('id') id: string) {
    return this.UserService.byIdGet(+id, { relations: { borrow: true } });
  }

  //+++++++++++++++++ OQUVCHI +++++++++++++++++

}

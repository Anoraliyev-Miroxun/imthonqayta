import { BadRequestException, ConflictException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-admin.dto';
import { UpdateUserDto } from './dto/update-admin.dto';
import { BaseService } from 'src/infrastructure/base/base.service';
import { User } from 'src/core/entity/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Roles } from 'src/common/enum/user-role';
import { config } from 'src/config/env.config';
import { CryptoService } from 'src/infrastructure/crypto/Crypto';
import { SinginUserDto } from './dto/singin-admin.dto';
import { IToken } from 'src/infrastructure/token/interface.token';
import { TokenService } from 'src/infrastructure/token/Token';
import { Response } from 'express';
import { getSuccess } from 'src/infrastructure/response/get-success-res';

@Injectable()
export class UserService extends BaseService<CreateUserDto, UpdateUserDto, User> {
  constructor(
    @InjectRepository(User) private readonly userRepo: Repository<User>,
    private readonly crypto: CryptoService,
    private readonly tokenService: TokenService,
  ) {
    super(userRepo)
  }

  async onModuleInit(): Promise<void> {
    try {
      const existSuperadmin = await this.userRepo.findOne({ where: { role: Roles.SUPERADMIN } })
      if (!existSuperadmin) {
        const hashedPassword = await this.crypto.encrypt(config.superAdmin.PASSWORD!);
        const superAdmin = this.userRepo.create({
          full_name: config.superAdmin.SUPERADMIN_FULLNAME,
          email: config.superAdmin.SUPERADMIN_EMAIL,
          password: hashedPassword || config.superAdmin.PASSWORD,
          role: Roles.SUPERADMIN
        })
        await this.userRepo.save(superAdmin)
        console.log("Superadmin created successfully")
      }
    } catch (error) {
      throw new InternalServerErrorException("error on createing superadmin")
    }
  }


  async signIn(signInDto: SinginUserDto, res: Response) {
    const { email, password } = signInDto;
    const admin = await this.userRepo.findOne({ where: { email } });
    const isMatchPassword = await this.crypto.decrypt(
      password,
      admin?.password || '',
    );
    if (!admin || !isMatchPassword) {
      throw new BadRequestException('email or password incorrect');
    }
    const payload: IToken = {
      id: admin.id,
      role: admin.role,
    };
    const accessToken = await this.tokenService.accessToken(payload);
    const refreshToken = await this.tokenService.refreshToken(payload);
    await this.tokenService.writeCookie(res, 'adminToken', refreshToken, 30);
    return getSuccess({ token: accessToken });
  }


  async createUser(createAdminDto: CreateUserDto,role:string) {
    const { email, password, full_name } = createAdminDto;
    const existEmail = await this.userRepo.findOne({ where: { email } })
    if (existEmail) {
      throw new ConflictException("email band boshqa email kriting")
    }
    let userRole=role as Roles;
    
    const hashedPassword = await this.crypto.encrypt(password);
    const yangiAdmin = this.userRepo.create({ password: hashedPassword, email, full_name,role:userRole })
    await this.userRepo.save(yangiAdmin);
    return getSuccess(yangiAdmin)
  }





  async updateUser(id: number, updateUserDto: UpdateUserDto,role:string) {
    const { password, email, full_name } = updateUserDto;
    const user = await this.userRepo.findOne({ where: { id } });
    let userPassword = user?.password;
    if (password) {
      userPassword = await this.crypto.encrypt(password)
    }
    let full_nameUser = user?.full_name;
    if (full_name) {
      full_nameUser = full_name
    }
    let userEmail = user?.email;
    if (email) {
      const existEmail = await this.userRepo.findOne({ where: { email } })
      if (existEmail && existEmail.id !== id) {
        throw new ConflictException("email arldy exist")
      }
      userEmail = email
    }

    const userRole=role as Roles;
    await this.userRepo.update(
      { id }, { full_name: full_nameUser, password: userPassword, email: userEmail,role:userRole }
    );

    const data = await this.userRepo.findOne({ where: { id } })
    return getSuccess(data!)
  }


}

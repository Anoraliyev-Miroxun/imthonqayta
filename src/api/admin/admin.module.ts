import { Module } from '@nestjs/common';
import { UserService } from './admin.service';
import { AdminController } from './admin.controller';
import { User } from 'src/core/entity/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthService } from '../auth/auth.service';
import { TokenService } from 'src/infrastructure/token/Token';
import { CryptoService } from 'src/infrastructure/crypto/Crypto';

@Module({
  imports:[TypeOrmModule.forFeature([User])],
  controllers: [AdminController],
  providers: [UserService,AuthService,TokenService,CryptoService],
})
export class AdminModule {}

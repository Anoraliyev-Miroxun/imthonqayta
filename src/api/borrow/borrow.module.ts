import { Module } from '@nestjs/common';
import { BorrowService } from './borrow.service';
import { BorrowController } from './borrow.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Borrow } from 'src/core/entity/borrow.entity';
import { History } from 'src/core/entity/history-book.entity';
import { User } from 'src/core/entity/user.entity';
import { Book } from 'src/core/entity/book.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Borrow,History,User,Book])],
  controllers: [BorrowController],
  providers: [BorrowService],
})
export class BorrowModule {}

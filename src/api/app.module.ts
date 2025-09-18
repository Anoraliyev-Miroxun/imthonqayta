import { Module } from '@nestjs/common';
import { Application } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { config } from 'src/config/env.config';
import { AdminModule } from './admin/admin.module';
import { BorrowModule } from './borrow/borrow.module';
import { JwtModule } from '@nestjs/jwt';
import { BookModule } from './book/book.module';
import { HistoryModule } from './history/history.module';
import { ConfigModule } from '@nestjs/config';
import { Book } from 'src/core/entity/book.entity';
import { User } from 'src/core/entity/user.entity';
import { History } from 'src/core/entity/history-book.entity';
import { Borrow } from 'src/core/entity/borrow.entity';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal:true
    }),
    TypeOrmModule.forRoot({
      type:'postgres',
      url:String(process.env.DB_URL),
      synchronize:true,
      autoLoadEntities:true,
      entities:[Book,User,History,Borrow]
  
    }),
    JwtModule.register({
      global:true
    }),
    AdminModule,
    BorrowModule,
    BookModule,
    HistoryModule
  ],
  
})
export class AppModule {}

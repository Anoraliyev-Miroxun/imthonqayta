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


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal:true
    }),
    TypeOrmModule.forRoot({
      type:'postgres',
      url:String(config.db_url),
      synchronize:true,
      autoLoadEntities:true,
  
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

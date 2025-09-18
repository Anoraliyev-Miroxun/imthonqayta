import { Injectable } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { BaseService } from 'src/infrastructure/base/base.service';
import { Book } from 'src/core/entity/book.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { getSuccess } from 'src/infrastructure/response/get-success-res';

@Injectable()
export class BookService extends BaseService<CreateBookDto, UpdateBookDto, Book> {
  constructor(
    @InjectRepository(Book) private readonly bookRepo: Repository<Book>
  ) {
    super(bookRepo)
  }

  async engKopBorrowQilinganKitob() {
    const data = await this.bookRepo
      .createQueryBuilder("book")
      .leftJoin("book.histories", "history")
      .select("book.id", "bookId")
      .addSelect("book.title", "title")
      .addSelect("COUNT(history.id)", "buyurtma_soni")
      .groupBy("book.id")
      .addGroupBy("book.title")
      .orderBy("COUNT(history.id)", "DESC")
      .limit(5)
      .getRawMany();

    return getSuccess(data);
  }


  async engKopKitobOlganUser() {
    const data = await this.bookRepo
      .createQueryBuilder("book")
      .leftJoin("book.histories", "history")
      .leftJoin("history.user", "user")
      .select("user.id", "userId")
      .addSelect("user.full_name", "full_name")
      .addSelect("COUNT(history.id)", "buyurtma_soni")
      .groupBy("user.id")
      .addGroupBy("user.full_name")
      .orderBy("COUNT(history.id)", "DESC")
      .limit(5)
      .getRawMany();

    return getSuccess(data);
  }


}

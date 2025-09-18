import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateBorrowDto } from './dto/create-borrow.dto';
import { UpdateBorrowDto } from './dto/update-borrow.dto';
import { BaseService } from 'src/infrastructure/base/base.service';
import { Borrow } from 'src/core/entity/borrow.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, In, Repository } from 'typeorm';
import { User } from 'src/core/entity/user.entity';
import { Book } from 'src/core/entity/book.entity';
import { History } from 'src/core/entity/history-book.entity';
import { ActionBorrow } from 'src/common/enum/borrow-action';
import { getSuccess } from 'src/infrastructure/response/get-success-res';

@Injectable()
export class BorrowService extends BaseService<CreateBorrowDto, UpdateBorrowDto, Borrow> {
  constructor(
    @InjectRepository(Borrow) private readonly borrowRepo: Repository<Borrow>,
    @InjectRepository(User) private readonly userRepo: Repository<User>,
    @InjectRepository(Book) private readonly bookRepo: Repository<Book>,
    @InjectRepository(History) private readonly history: Repository<History>,
    private dataSource: DataSource
  ) {
    super(borrowRepo)
  }
  async createBorrow(createBorrowDto: CreateBorrowDto) {
    const { userId, bookIds, ...rest } = createBorrowDto;
    if(bookIds.length>3){
      throw new ConflictException("birdaniga faqat 3ta gacha kitob olsa boladi sz kop ktringiz")
    }
    const user = await this.userRepo.findOne({ where: { id: userId } })
    if (!user) {
      throw new NotFoundException("user not found")
    }
    const book = await this.bookRepo.findBy({ id: In(bookIds) });
    if (book.length !== bookIds.length) {
      throw new ConflictException("book not found")
    }

    for (let i of book) {
      if (!i.available) {
        throw new ConflictException("bu uji ijaraga berilgan boshqatdan ktring")
      }
    }

    const queryReturn = this.dataSource.createQueryRunner();

    await queryReturn.connect()
    await queryReturn.startTransaction()


    try {

      const borrow = queryReturn.manager.create(Borrow, {
        user,
        book
      })

      await queryReturn.manager.save(borrow)

      const history = queryReturn.manager.create(History, {
        action: ActionBorrow.BORROW,
        date: new Date(),
        user,
        book
      })

      await queryReturn.manager.save(history)
      const books = await queryReturn.manager.findBy(Book, { id: In(bookIds) })

      for (let i of books) {
        await queryReturn.manager.update(Book, { id: i.id }, { available: false })
      }


      await queryReturn.commitTransaction();
      return getSuccess(borrow, 201);
    } catch (error) {
      await queryReturn.rollbackTransaction()
      throw error;
    } finally {
      await queryReturn.release();
    }




  }





  async updateBorrow(id: number, updateBorrowDto: UpdateBorrowDto) {
    const { bookIds, ...rest } = updateBorrowDto;
    const borrow = await this.borrowRepo.findOne({ where: { id }, relations: { book: true } })
    if (!borrow) {
      throw new NotFoundException("borrow not found")
    };

    const queryReturn = this.dataSource.createQueryRunner();

    await queryReturn.connect()
    await queryReturn.startTransaction()


    try {

      const borrows = await queryReturn.manager.findOne(Borrow, { where: { id }, relations: ['book', 'book.history'] })
      await queryReturn.manager.update(Borrow, { id: id }, { return_date: new Date() })
      const nowdate = new Date();
      if (borrows?.due_date! < nowdate) {
        await queryReturn.manager.update(Borrow, { id: id }, { overdue: true })
      }
      const history=borrows?.book;

      for (let i of history! ) {
        await queryReturn.manager.update(History, { id: i.id }, { action:ActionBorrow.RETURN })
      }

      await queryReturn.commitTransaction();
      return getSuccess(borrow, 201);
    } catch (error) {
      await queryReturn.rollbackTransaction()
      throw error;
    } finally {
      await queryReturn.release();
    }

  }

}

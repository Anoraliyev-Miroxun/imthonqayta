import { BaseEntity } from 'src/common/database/base.entity';
import { Roles } from 'src/common/enum/user-role';
import { Column, Entity, OneToMany } from 'typeorm';
import { SinglePrimitiveCriteria } from 'typeorm/common/PrimitiveCriteria.js';
import { History } from './history-book.entity';
import { Borrow } from './borrow.entity';

@Entity('book')
export class Book extends BaseEntity {
  @Column({ type: 'varchar' })
  title: string;

  @Column({ type: 'varchar' })
  author: string;

  @Column({ type: 'int' })
  published_year: number;

  @Column({ type: 'boolean', default: true })
  available: boolean;

  @OneToMany(() => History, (history) => history.book)
  history: History[];

  @OneToMany(() => Borrow, (borrow) => borrow.book)
  borrow: Borrow[];
}

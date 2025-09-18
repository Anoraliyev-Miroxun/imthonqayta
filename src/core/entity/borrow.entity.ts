import { BaseEntity } from 'src/common/database/base.entity';
import { Column, Entity, JoinTable, ManyToOne } from 'typeorm';
import { User } from './user.entity';
import { Book } from './book.entity';

@Entity('borrow')
export class Borrow extends BaseEntity {
    @Column({ type: 'timestamp', default: () => "NOW()", nullable: false })
    borrow_date: Date;

    @Column({ type: 'timestamp', default: () => "NOW()+ interval '7 days'" })
    due_date: Date;

    @Column({ type: 'timestamp', default: () => "NOW()+ interval '7 days'" })
    return_date: Date;

    @Column({ type: 'boolean', default: false })
    overdue: boolean;

    @ManyToOne(() => User, (user) => user.borrow)
    user: User;

    @ManyToOne(() => Book, (book) => book.borrow,{eager:true})
    @JoinTable()
    book: Book[];
}

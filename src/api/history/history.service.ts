import { Injectable } from '@nestjs/common';
import { CreateHistoryDto } from './dto/create-history.dto';
import { UpdateHistoryDto } from './dto/update-history.dto';
import { BaseService } from 'src/infrastructure/base/base.service';
import { History } from 'src/core/entity/history-book.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class HistoryService extends BaseService<CreateHistoryDto,UpdateHistoryDto,History> {
  constructor(
    @InjectRepository(History) private readonly historyRepo:Repository<History>
  ){
    super(historyRepo)
  }

}

import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class QueueService {
  constructor(
    @InjectQueue('csv') private csvQueue: Queue,
    @InjectQueue('call') private callQueue: Queue,
    @InjectQueue('email') private emailQueue: Queue,
  ) {}
}


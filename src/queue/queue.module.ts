import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { QueueService } from './queue.service';
import { CsvProcessor } from './processors/csv.processor';
import { CallProcessor } from './processors/call.processor';
import { EmailProcessor } from './processors/email.processor';
import { LeadsProcessor } from '../leads/leads.processor';

@Module({
  imports: [
    BullModule.registerQueue(
      { 
        name: 'csv',
        connection: {
          host: process.env.REDIS_HOST || 'localhost',
          port: parseInt(process.env.REDIS_PORT || '6379'),
          password: process.env.REDIS_PASSWORD || undefined,
        }
      },
      { 
        name: 'call',
        connection: {
          host: process.env.REDIS_HOST || 'localhost',
          port: parseInt(process.env.REDIS_PORT || '6379'),
          password: process.env.REDIS_PASSWORD || undefined,
        }
      },
      { 
        name: 'email',
        connection: {
          host: process.env.REDIS_HOST || 'localhost',
          port: parseInt(process.env.REDIS_PORT || '6379'),
          password: process.env.REDIS_PASSWORD || undefined,
        }
      },
      { 
        name: 'leads',
        connection: {
          host: process.env.REDIS_HOST || 'localhost',
          port: parseInt(process.env.REDIS_PORT || '6379'),
          password: process.env.REDIS_PASSWORD || undefined,
        }
      },
    ),
  ],
  providers: [QueueService, CsvProcessor, CallProcessor, EmailProcessor, LeadsProcessor],
  exports: [QueueService],
})
export class QueueModule {}

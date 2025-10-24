import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('csv')
export class CsvProcessor extends WorkerHost {
  async process(job: Job): Promise<any> {
    // TODO: Implement CSV processing logic
    return job.data;
  }
}


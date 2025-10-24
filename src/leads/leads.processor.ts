import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('leads')
export class LeadsProcessor extends WorkerHost {
  async process(job: Job): Promise<any> {
    // TODO: Implement lead processing logic
    return job.data;
  }
}


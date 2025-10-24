import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('call')
export class CallProcessor extends WorkerHost {
  async process(job: Job): Promise<any> {
    // TODO: Implement call processing logic
    return job.data;
  }
}


import { Module } from '@nestjs/common';
import { LeadsController } from './leads.controller';
import { LeadsService } from './leads.service';
import { LeadsProcessor } from './leads.processor';

@Module({
  controllers: [LeadsController],
  providers: [LeadsService, LeadsProcessor],
})
export class LeadsModule {}


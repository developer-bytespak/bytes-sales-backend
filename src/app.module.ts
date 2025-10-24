import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { LeadsModule } from './leads/leads.module';
import { CallsModule } from './calls/calls.module';
import { EmailsModule } from './emails/emails.module';
import { QueueModule } from './queue/queue.module';

@Module({
  imports: [
    AuthModule,
    UsersModule,
    LeadsModule,
    CallsModule,
    EmailsModule,
    QueueModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

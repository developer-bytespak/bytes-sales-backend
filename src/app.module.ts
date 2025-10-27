import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { LeadsModule } from './leads/leads.module';
import { CallsModule } from './calls/calls.module';
import { EmailsModule } from './emails/emails.module';
import { QueueModule } from './queue/queue.module';

// Only enable queues if Redis is explicitly configured
const redisAvailable = !!process.env.REDIS_HOST;

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AuthModule,
    UsersModule,
    LeadsModule,
    CallsModule,
    EmailsModule,
    ...(redisAvailable ? [QueueModule] : []),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

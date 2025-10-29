import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';
dotenv.config({ path: '.env' });
import * as cookieParser from 'cookie-parser';

console.log(process.env.DATABASE_URL);




async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(cookieParser());
  await app.listen(process.env.PORT ?? 4000);
}
bootstrap();

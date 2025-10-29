import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';
dotenv.config({ path: '.env' });
import * as cookieParser from 'cookie-parser';

console.log(process.env.DATABASE_URL);




async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: 'http://localhost:3000', // your frontend
    credentials: true, // 👈 allow cookies
  });
  
  app.use(cookieParser());
  await app.listen(process.env.PORT ?? 4000);
}
bootstrap();

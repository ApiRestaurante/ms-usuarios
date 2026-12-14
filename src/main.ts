//telemetría
import './telemetry-bootstrap'; // primera línea de src/main.ts

import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import {
  Transport,
} from '@nestjs/microservices';
import { AppModule } from './app.module';
import {
  MS_USUARIOS,
} from '@apirestaurante/contracts';

async function bootstrap() {
  const app = await NestFactory.createMicroservice(
    AppModule,
    { //indentifica al microservicio por IP, Puerto y protocolo de transporte
      transport: Transport.TCP,
      options: {
        host: MS_USUARIOS.HOST,
        port: MS_USUARIOS.PORT
      }
    }
  );

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true
    }),
  );

  const logger = new Logger(`Main:  ${MS_USUARIOS.NAME} `);
  await app.listen();
  logger.log(`${MS_USUARIOS.NAME} is running on port ${MS_USUARIOS.PORT}`)

}

void bootstrap();
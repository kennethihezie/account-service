import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { NestExpressApplication } from '@nestjs/platform-express';
import { useContainer } from 'class-validator';
import { INestApplication } from '@nestjs/common';
import { config } from './common/config/config';
import { AppModule } from './app.module';
import { Transport } from '@nestjs/microservices';
import { ACCOUNT_QUEUE } from 'dkp-common';

function bootstrap(app: INestApplication<any>) {
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Account Service')
    .setDescription('Account Service')
    .setVersion('v1')
    .addBearerAuth(
      {
        description: `Please enter token in following format: Bearer <JWT>`,
        name: 'Authorization',
        bearerFormat: 'Bearer',
        scheme: 'Bearer',
        type: 'http',
        in: 'Header',
      },
      'jwt',
    )
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document);
}

async function main() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.setGlobalPrefix('api/v1');

  bootstrap(app)

  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    preflightContinue: false,
    credentials: true,
    allowedHeaders: 'Content-Type, Authorization',
  });

  useContainer(app.select(AppModule), { fallbackOnErrors: true });

  app.connectMicroservice({
    transport: Transport.RMQ,
    options: {
      urls: [config.rabbitMQ.uri],
      queue: ACCOUNT_QUEUE,
    },
  });

  await app.startAllMicroservices();

  await app.listen(config.app.port);
}

main().then(() => {
  console.log
    (`
      ------------
      Server Application Started!
      API V1: http://localhost:${config.app.port}/
      API Docs: http://localhost:${config.app.port}/docs
      Microserservice Started Successfully
      ------------
`);
});
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {
  DocumentBuilder,
  OpenAPIObject,
  SwaggerDocumentOptions,
  SwaggerModule,
} from '@nestjs/swagger';
import * as process from 'process';

const PATH_PREFIX = 'api/v1';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix(PATH_PREFIX);
  app.enableCors();

  process.env.TZ = 'Europe/Paris';

  const config = new DocumentBuilder()
    .setTitle('Sensor sensei')
    .setDescription('Backend for Sensor sensei project')
    .setVersion('1.0.0')
    .addBearerAuth(
      {
        type: 'http',
        in: 'header',
      },
      'token',
    )
    .build();

  const options: SwaggerDocumentOptions = {
    operationIdFactory: (controllerKey: string, methodKey: string) => methodKey,
    ignoreGlobalPrefix: false,
  };
  const document: OpenAPIObject = SwaggerModule.createDocument(
    app,
    config,
    options,
  );
  SwaggerModule.setup(`${PATH_PREFIX}/swagger`, app, document);

  await app.listen(3000);
}
bootstrap();

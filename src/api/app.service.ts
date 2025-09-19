import { HttpStatus, Injectable, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { config } from 'src/config/env.config';
import { AllExeptionFilter } from 'src/infrastructure/exeption/Allexeption';
import { SwaggerModule } from '@nestjs/swagger';
import { configSwagger } from 'src/config/swagger.config';
import  cookieParser from 'cookie-parser';


export class Application {

  static async main() {
    const port = config.port || 5000;

    const app = await NestFactory.create(AppModule);

    app.useGlobalFilters(new AllExeptionFilter());

    const api = "api/v1"
    app.setGlobalPrefix(api)
    app.use(cookieParser());
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY
      })
    )

    const documentFactory = SwaggerModule.createDocument(app, configSwagger);
    SwaggerModule.setup(api, app, documentFactory);

    app.listen(port, () => console.log("bu server shu portda ishlayapti", port));
  }
}
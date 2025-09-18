import { DocumentBuilder } from '@nestjs/swagger';

export const configSwagger = new DocumentBuilder()
  .setTitle('Kutubhona')
  .setVersion('1.0.0')
  .addBearerAuth({
    type: 'http',
    scheme: 'Bearer',
    in: 'Header',
  })
  .build();

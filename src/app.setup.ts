import { INestApplication, ValidationPipe } from '@nestjs/common';

/** HTTP-level setup shared by the server and the end-to-end tests. */
export function configureApp(app: INestApplication): void {
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      // Unknown fields are a client mistake (e.g. a typo), so they are rejected.
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );
}

import { ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import {
  FastifyAdapter,
  NestFastifyApplication,
} from "@nestjs/platform-fastify";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import helmet from "@fastify/helmet";
import multipart from "@fastify/multipart";
import rateLimit from "@fastify/rate-limit";
import { existsSync, mkdirSync } from "fs";
import { resolve } from "path";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter({ trustProxy: process.env.TRUST_PROXY === "true" }),
  );
  const config = app.get(ConfigService);
  const production = config.get("NODE_ENV") === "production";

  app.setGlobalPrefix("api");
  await app.register(helmet);
  await app.register(multipart, {
    limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  });
  await app.register(rateLimit, {
    global: true,
    max: Number(config.get<string>("RATE_LIMIT_MAX", "100")),
    timeWindow: config.get<string>("RATE_LIMIT_WINDOW", "1 minute"),
  });

  if (!production || config.get("LOCAL_UPLOADS_ENABLED") === "true") {
    const uploadDirectory = resolve(
      process.cwd(),
      config.get<string>("UPLOAD_DIR", "../../uploads"),
    );
    if (!existsSync(uploadDirectory))
      mkdirSync(uploadDirectory, { recursive: true });
    app.useStaticAssets({ root: uploadDirectory, prefix: "/uploads/" });
  }

  const allowedOrigins = config
    .getOrThrow<string>("CORS_ORIGIN")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
  app.enableCors({
    origin: allowedOrigins,
    credentials: true,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  if (!production || config.get("ENABLE_SWAGGER") === "true") {
    const docs = new DocumentBuilder()
      .setTitle("Muqadsa Nawaz Portfolio API")
      .setDescription("Content, project administration, and contact API.")
      .setVersion("1.0")
      .addBearerAuth()
      .build();
    SwaggerModule.setup(
      "api/docs",
      app,
      SwaggerModule.createDocument(app, docs),
    );
  }

  await app.listen(Number(config.get<string>("PORT", "3000")), "0.0.0.0");
}

void bootstrap();

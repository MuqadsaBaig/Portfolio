import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { AuthModule } from "./auth/auth.module";
import { ContactModule } from "./contact/contact.module";
import { ContentModule } from "./content/content.module";
import { UploadsModule } from "./uploads/uploads.module";
import { DatabaseModule } from "./database/database.module";
import { HealthModule } from "./health/health.module";
import { validateEnvironment } from "./config/environment";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [".env", "../../.env"],
      validate: validateEnvironment,
    }),
    DatabaseModule,
    HealthModule,
    AuthModule,
    ContentModule,
    ContactModule,
    UploadsModule,
  ],
})
export class AppModule {}

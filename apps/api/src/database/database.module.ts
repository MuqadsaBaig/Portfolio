import { Global, Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { DataSource } from "typeorm";
import { AdminEntity } from "../auth/admin.entity";
import { ContactMessageEntity } from "../contact/contact.entity";
import { ContentBlockEntity } from "../content/content-block.entity";
import { ProjectEntity } from "../content/project.entity";
import {
  ADMIN_REPOSITORY,
  CONTACT_REPOSITORY,
  CONTENT_REPOSITORY,
  PROJECT_REPOSITORY,
} from "./database.tokens";
import { InitialSchema1761494400000 } from "./migrations/1761494400000-initial-schema";

@Global()
@Module({
  providers: [
    {
      provide: DataSource,
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => {
        const source = new DataSource({
          type: "postgres",
          url: config.getOrThrow<string>("DATABASE_URL"),
          entities: [
            AdminEntity,
            ProjectEntity,
            ContentBlockEntity,
            ContactMessageEntity,
          ],
          migrations: [InitialSchema1761494400000],
          migrationsRun: true,
          synchronize: false,
          ssl:
            config.get("DATABASE_SSL") === "true"
              ? { rejectUnauthorized: false }
              : false,
        });
        return source.initialize();
      },
    },
    {
      provide: ADMIN_REPOSITORY,
      inject: [DataSource],
      useFactory: (source: DataSource) => source.getRepository(AdminEntity),
    },
    {
      provide: PROJECT_REPOSITORY,
      inject: [DataSource],
      useFactory: (source: DataSource) => source.getRepository(ProjectEntity),
    },
    {
      provide: CONTENT_REPOSITORY,
      inject: [DataSource],
      useFactory: (source: DataSource) =>
        source.getRepository(ContentBlockEntity),
    },
    {
      provide: CONTACT_REPOSITORY,
      inject: [DataSource],
      useFactory: (source: DataSource) =>
        source.getRepository(ContactMessageEntity),
    },
  ],
  exports: [
    DataSource,
    ADMIN_REPOSITORY,
    PROJECT_REPOSITORY,
    CONTENT_REPOSITORY,
    CONTACT_REPOSITORY,
  ],
})
export class DatabaseModule {}

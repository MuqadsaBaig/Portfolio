import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1761494400000 implements MigrationInterface {
  name = "InitialSchema1761494400000";

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('CREATE EXTENSION IF NOT EXISTS "pgcrypto"');
    await queryRunner.query(
      "DO $$ BEGIN CREATE TYPE \"admins_role_enum\" AS ENUM ('admin'); EXCEPTION WHEN duplicate_object THEN null; END $$",
    );
    await queryRunner.query(
      "DO $$ BEGIN CREATE TYPE \"projects_status_enum\" AS ENUM ('draft', 'published'); EXCEPTION WHEN duplicate_object THEN null; END $$",
    );
    await queryRunner.query(
      "DO $$ BEGIN CREATE TYPE \"content_blocks_kind_enum\" AS ENUM ('profile', 'skill', 'experience', 'education', 'article'); EXCEPTION WHEN duplicate_object THEN null; END $$",
    );
    await queryRunner.query(
      "DO $$ BEGIN CREATE TYPE \"content_blocks_status_enum\" AS ENUM ('draft', 'published'); EXCEPTION WHEN duplicate_object THEN null; END $$",
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "admins" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "email" character varying NOT NULL,
        "passwordHash" character varying NOT NULL,
        "role" "admins_role_enum" NOT NULL DEFAULT 'admin',
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_admins_email" UNIQUE ("email"),
        CONSTRAINT "PK_admins_id" PRIMARY KEY ("id")
      )
    `);
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "projects" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "slug" character varying NOT NULL,
        "title" character varying NOT NULL,
        "eyebrow" character varying NOT NULL,
        "summary" text NOT NULL,
        "problem" text NOT NULL,
        "contribution" jsonb NOT NULL DEFAULT '[]',
        "technologies" jsonb NOT NULL DEFAULT '[]',
        "category" character varying NOT NULL,
        "status" "projects_status_enum" NOT NULL DEFAULT 'draft',
        "order" integer NOT NULL DEFAULT 0,
        "accent" character varying NOT NULL DEFAULT '#b9f34a',
        "architecture" jsonb NOT NULL DEFAULT '[]',
        "imageUrl" character varying,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_projects_slug" UNIQUE ("slug"),
        CONSTRAINT "PK_projects_id" PRIMARY KEY ("id")
      )
    `);
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "content_blocks" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "kind" "content_blocks_kind_enum" NOT NULL,
        "title" character varying NOT NULL,
        "slug" character varying NOT NULL,
        "data" jsonb NOT NULL DEFAULT '{}',
        "status" "content_blocks_status_enum" NOT NULL DEFAULT 'draft',
        "order" integer NOT NULL DEFAULT 0,
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_content_blocks_slug" UNIQUE ("slug"),
        CONSTRAINT "PK_content_blocks_id" PRIMARY KEY ("id")
      )
    `);
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "contact_messages" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "name" character varying NOT NULL,
        "email" character varying NOT NULL,
        "company" character varying,
        "message" text NOT NULL,
        "reviewed" boolean NOT NULL DEFAULT false,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_contact_messages_id" PRIMARY KEY ("id")
      )
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE IF EXISTS "contact_messages"');
    await queryRunner.query('DROP TABLE IF EXISTS "content_blocks"');
    await queryRunner.query('DROP TABLE IF EXISTS "projects"');
    await queryRunner.query('DROP TABLE IF EXISTS "admins"');
    await queryRunner.query('DROP TYPE IF EXISTS "content_blocks_status_enum"');
    await queryRunner.query('DROP TYPE IF EXISTS "content_blocks_kind_enum"');
    await queryRunner.query('DROP TYPE IF EXISTS "projects_status_enum"');
    await queryRunner.query('DROP TYPE IF EXISTS "admins_role_enum"');
  }
}

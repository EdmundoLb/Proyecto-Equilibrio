import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor');
  ALTER TABLE "users" ADD COLUMN "role" "enum_users_role" DEFAULT 'editor' NOT NULL;
  ALTER TABLE "site_settings" ADD COLUMN "response_time" varchar DEFAULT 'Le respondemos el mismo día';
  ALTER TABLE "site_settings" ADD COLUMN "contact_person_id" integer;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_contact_person_id_team_id_fk" FOREIGN KEY ("contact_person_id") REFERENCES "public"."team"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "site_settings_contact_person_idx" ON "site_settings" USING btree ("contact_person_id");`)

  // Quien ya tenía cuenta antes de los roles la administraba: queda como Administración para no
  // perder el acceso a las consultas. Los usuarios nuevos nacen como Edición.
  await db.execute(sql`UPDATE "users" SET "role" = 'admin';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_contact_person_id_team_id_fk";
  
  DROP INDEX "site_settings_contact_person_idx";
  ALTER TABLE "users" DROP COLUMN "role";
  ALTER TABLE "site_settings" DROP COLUMN "response_time";
  ALTER TABLE "site_settings" DROP COLUMN "contact_person_id";
  DROP TYPE "public"."enum_users_role";`)
}

import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialMigration1684520000000 implements MigrationInterface {
  name = 'InitialMigration1684520000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE TABLE "user" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "email" character varying NOT NULL, "name" character varying NOT NULL, "passwordHash" character varying NOT NULL, "role" character varying NOT NULL, CONSTRAINT "UQ_email" UNIQUE ("email"), CONSTRAINT "PK_user" PRIMARY KEY ("id"))`);
    await queryRunner.query(`CREATE TABLE "vacation_request" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "start_date" date NOT NULL, "end_date" date NOT NULL, "reason" text, "status" character varying NOT NULL DEFAULT 'Pending', "comments" text, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "userId" uuid, CONSTRAINT "PK_vacation" PRIMARY KEY ("id"))`);
    await queryRunner.query(`ALTER TABLE "vacation_request" ADD CONSTRAINT "FK_user_request" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "vacation_request" DROP CONSTRAINT "FK_user_request"`);
    await queryRunner.query(`DROP TABLE "vacation_request"`);
    await queryRunner.query(`DROP TABLE "user"`);
  }
}

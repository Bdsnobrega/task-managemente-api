import { MigrationInterface, QueryRunner } from "typeorm";

export class AddExpirationDateToUser1774539682508 implements MigrationInterface {
    name = 'AddExpirationDateToUser1774539682508'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ADD "expiration_date" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW() + INTERVAL '1 year'`);
        await queryRunner.query(`ALTER TABLE "task" DROP COLUMN "title"`);
        await queryRunner.query(`ALTER TABLE "task" ADD "title" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "task" DROP COLUMN "description"`);
        await queryRunner.query(`ALTER TABLE "task" ADD "description" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "task" DROP COLUMN "status"`);
        await queryRunner.query(`ALTER TABLE "task" ADD "status" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "task" DROP COLUMN "expiration_date"`);
        await queryRunner.query(`ALTER TABLE "task" ADD "expiration_date" TIMESTAMP WITH TIME ZONE NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user" DROP CONSTRAINT "user_name_unique"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "username"`);
        await queryRunner.query(`ALTER TABLE "user" ADD "username" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "password_hash"`);
        await queryRunner.query(`ALTER TABLE "user" ADD "password_hash" character varying NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "password_hash"`);
        await queryRunner.query(`ALTER TABLE "user" ADD "password_hash" character varying(256) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "username"`);
        await queryRunner.query(`ALTER TABLE "user" ADD "username" character varying(256) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user" ADD CONSTRAINT "user_name_unique" UNIQUE ("username")`);
        await queryRunner.query(`ALTER TABLE "task" DROP COLUMN "expiration_date"`);
        await queryRunner.query(`ALTER TABLE "task" ADD "expiration_date" TIMESTAMP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "task" DROP COLUMN "status"`);
        await queryRunner.query(`ALTER TABLE "task" ADD "status" character varying(50) NOT NULL DEFAULT 'TO_DO'`);
        await queryRunner.query(`ALTER TABLE "task" DROP COLUMN "description"`);
        await queryRunner.query(`ALTER TABLE "task" ADD "description" character varying(512)`);
        await queryRunner.query(`ALTER TABLE "task" DROP COLUMN "title"`);
        await queryRunner.query(`ALTER TABLE "task" ADD "title" character varying(256) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "expiration_date"`);
    }

}

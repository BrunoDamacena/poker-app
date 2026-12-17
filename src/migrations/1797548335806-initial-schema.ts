import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema1797548335806 implements MigrationInterface {
  name = 'InitialSchema1797548335806';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "hand" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "cards" jsonb NOT NULL DEFAULT '[]', "created_at" TIMESTAMP NOT NULL DEFAULT now(), "gameId" uuid, CONSTRAINT "PK_e123b9098c1fefd441b6c78b872" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "game" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "deckId" uuid, CONSTRAINT "UQ_49bc33456591f9cceeb119c9b91" UNIQUE ("deckId"), CONSTRAINT "REL_49bc33456591f9cceeb119c9b9" UNIQUE ("deckId"), CONSTRAINT "PK_352a30652cd352f552fef73dec5" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "deck" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "cards" jsonb NOT NULL DEFAULT '[]', "created_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_99f8010303acab0edf8e1df24f9" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "hand" ADD CONSTRAINT "FK_89e2c7977ee09b1f9fdcd4aa97b" FOREIGN KEY ("gameId") REFERENCES "game"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "game" ADD CONSTRAINT "FK_49bc33456591f9cceeb119c9b91" FOREIGN KEY ("deckId") REFERENCES "deck"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "game" DROP CONSTRAINT "FK_49bc33456591f9cceeb119c9b91"`,
    );
    await queryRunner.query(
      `ALTER TABLE "hand" DROP CONSTRAINT "FK_89e2c7977ee09b1f9fdcd4aa97b"`,
    );
    await queryRunner.query(`DROP TABLE "deck"`);
    await queryRunner.query(`DROP TABLE "game"`);
    await queryRunner.query(`DROP TABLE "hand"`);
  }
}

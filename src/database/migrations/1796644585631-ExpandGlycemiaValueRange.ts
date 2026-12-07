import { MigrationInterface, QueryRunner } from 'typeorm';

export class ExpandGlycemiaValueRange1796644585631 implements MigrationInterface {
  name = 'ExpandGlycemiaValueRange1796644585631';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // MySQL DOUBLE acomoda a faixa de números finitos usada pelo DTO.
    // A validação da API continua limitando a entrada a duas casas decimais.
    await queryRunner.query(
      'ALTER TABLE `glicemias` MODIFY `valor` DOUBLE NOT NULL',
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const rows = (await queryRunner.query(
      'SELECT COUNT(*) AS total FROM `glicemias` WHERE `valor` > 999.99',
    )) as unknown as Array<{ total: number | string }>;
    if (Number(rows[0]?.total ?? 0) > 0) {
      throw new Error(
        'Não é possível reverter: há valores de glicemia acima de 999,99 mg/dL.',
      );
    }

    await queryRunner.query(
      'ALTER TABLE `glicemias` MODIFY `valor` DECIMAL(5,2) NOT NULL',
    );
  }
}

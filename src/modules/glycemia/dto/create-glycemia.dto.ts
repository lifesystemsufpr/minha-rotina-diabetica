import { IsNotFutureDateTime } from '../../../common/decorators/is-not-future-date-time.decorator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';
import { MomentoGlicemia } from '../enums/momento-glicemia.enum';

// O status (NORMAL/ALTA/BAIXA) não faz parte da entrada: é calculado pela API.
export class CreateGlycemiaDto {
  // Valor em mg/dL, positivo, finito e com até duas casas decimais.
  @ApiProperty({ example: 110, description: 'Valor em mg/dL' })
  @Type(() => Object)
  @IsNumber({ allowNaN: false, allowInfinity: false, maxDecimalPlaces: 2 })
  @IsPositive()
  valor!: number;

  @ApiProperty({ enum: MomentoGlicemia, example: MomentoGlicemia.JEJUM })
  @IsEnum(MomentoGlicemia)
  momento!: MomentoGlicemia;

  @ApiProperty({
    example: '2026-10-12T08:30:00-03:00',
    description:
      'Data e hora da medição em ISO 8601 (o app junta os campos data e hora). Não pode estar no futuro (tolerância de 5 minutos)',
  })
  @IsDateString({ strict: true })
  @IsNotFutureDateTime()
  dataHora!: string;

  @ApiPropertyOptional({ example: 'Depois de caminhar', maxLength: 255 })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  observacao?: string;
}

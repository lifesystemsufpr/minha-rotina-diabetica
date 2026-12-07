import { PartialType } from '@nestjs/swagger';
import { CreateGlycemiaDto } from './create-glycemia.dto';

// Reutiliza as mesmas validações do cadastro para manter POST e PATCH alinhados.
export class UpdateGlycemiaDto extends PartialType(CreateGlycemiaDto) {}

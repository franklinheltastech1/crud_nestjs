import { CreateProyectoDto } from './create-proyecto.dto';
import { PartialType } from '@nestjs/mapped-types';
import { CreateProyectoDto } from './create-proyecto.dto';

export class UpdateProyectoDto extends PartialType(CreateProyectotDto) {}

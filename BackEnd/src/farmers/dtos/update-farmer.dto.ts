import { IsNotEmpty, IsOptional, IsBoolean, MaxDate, IsNotEmptyObject } from 'class-validator';
import { IsNotFutureDate } from '../validator/birtyDate.validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateFarmerDto {

  @ApiProperty({ example: 'João da Silva', description: 'Nome completo do agricultor', required: false })
  @IsOptional()
  @IsNotEmpty({ message: 'Full name cannot be empty' })
  fullName?: string;

  @ApiProperty({ example: '15-05-2000', description: 'Data de nascimento', required: false })
  @IsOptional()
  @IsNotFutureDate()
  birthDate?: Date;

  @ApiProperty({ example: '11999999999', description: 'Telefone', required: false })
  @IsOptional()
  phone?: string;

  @ApiProperty({ example: true, description: 'Status do agricultor', required: false })
  @IsOptional()
  @IsBoolean()
  active?: boolean;
}

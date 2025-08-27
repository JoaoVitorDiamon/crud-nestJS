import { IsNotEmpty, IsOptional, IsBoolean, MaxDate } from 'class-validator';
import { IsCPF } from '../validator/cpf.validator';
import { IsNotFutureDate } from '../validator/birtyDate.validator';
import { ApiProperty } from '@nestjs/swagger';


export class CreateFarmerDto {
  @ApiProperty({ example: 'João da Silva', description: 'Nome completo do agricultor' })
  @IsNotEmpty({ message: 'Full name is required' })
  fullName: string;

  @ApiProperty({ example: '12345678909', description: 'CPF do agricultor' })
  @IsNotEmpty({ message: 'CPF is required' })
  @IsCPF()
  cpf: string;

  @ApiProperty({ example: '15-05-2000', description: 'Data de nascimento', required: false })
  @IsOptional()
  @IsNotFutureDate()
  birthDate?: Date;

  @ApiProperty({ example: '11999999999', description: 'Telefone', required: false })
  @IsOptional()
  phone?: string;

  @ApiProperty({ example: true, description: 'Status do agricultor', required: false, default: true })
  @IsOptional()
  @IsBoolean()
  active?: boolean = true;
}

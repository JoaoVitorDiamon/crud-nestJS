import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { FarmerService } from '../service/farmer.service';
import { CreateFarmerDto } from '../dtos/create-farmer.dto';
import { Farmer } from '../schema/farmer.schema';
import { UpdateFarmerDto } from '../dtos/update-farmer.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Farmers')
@Controller('farmer')
export class FarmerController {
  constructor(private readonly farmerService: FarmerService) {}

  @Post()
  @ApiOperation({ summary: 'Criar agricultor' })
  @ApiResponse({ status: 201, description: 'Agricultor criado com sucesso.' })
  async createFarmer(@Body() body: CreateFarmerDto): Promise<Farmer>  {
    return this.farmerService.create(body);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os agricultores' })
  @ApiResponse({ status: 200, description: 'Lista de agricultores retornada com sucesso.' })
  async getAllFarmers(): Promise<Farmer[]> {
    return this.farmerService.findAll();
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar agricultor pelo ID' })
  async updateFarmer(@Param('id') id: string, @Body() body: UpdateFarmerDto): Promise<Farmer> {
    return this.farmerService.update(id, body);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Deletar agricultor pelo ID' })
  async deleteFarmer(@Param('id') id: string): Promise<String> {
    return this.farmerService.delete(id);
  }

}

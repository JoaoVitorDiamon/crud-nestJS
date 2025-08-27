import { BadRequestException, ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Farmer, FarmerDocument } from '../schema/farmer.schema';
import { Model } from 'mongoose';
import { CreateFarmerDto } from '../dtos/create-farmer.dto';
import { UpdateFarmerDto } from '../dtos/update-farmer.dto';

@Injectable()
export class FarmerService {
  constructor(
    @InjectModel(Farmer.name) private farmerModel: Model<FarmerDocument>

  ) {}
  
  async create(farmerDTO: CreateFarmerDto): Promise<Farmer> {
  try {
    const farmer = new this.farmerModel(farmerDTO);
    return await farmer.save();
  } catch (error) {
    if (error.code === 11000) {
      throw new ConflictException('CPF is already in use');
    }
    throw new InternalServerErrorException('Error creating farmer');
  }
  }

  async findAll(): Promise<Farmer[]> {
    return this.farmerModel.find().exec();
  }

  async update(id: string, updateData: UpdateFarmerDto): Promise<Farmer> {
    try {
      const updatedFarmer = await this.farmerModel.findByIdAndUpdate
      (id, updateData, { new: true }).exec();

      if (!updatedFarmer) {
        throw new NotFoundException(`Farmer with id ${id} not found`);
      }

      return updatedFarmer;
    } catch (error) {
      throw new InternalServerErrorException('Error updating farmer');
    }
  }

  async delete(id: string): Promise<String> {
    const farmer = await this.farmerModel.findById(id).exec();

    if (!farmer) {
      throw new NotFoundException(`Farmer with id ${id} not found`);
    }
    if (farmer.active) {
      throw new BadRequestException('Cannot delete an active farmer. Set active to false first.');
    }
    await this.farmerModel.findByIdAndDelete(id).exec();
    return "Farmer deleted successfully";
  }
}

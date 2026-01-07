import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Usine } from './usine.entity';
import { CreateUsineDto } from './dto/create-usine.dto';
import {  Repository } from 'typeorm';
import { UpdateUsineDto } from './dto/update-usine.dto';
import { ObjectId } from 'mongodb'; 


@Injectable()
export class UsineService {

    constructor(
    @InjectRepository(Usine)
    private readonly usineRepository: Repository<Usine>,
  ) {}

 
  async create(createUsineDto: CreateUsineDto): Promise<Usine> {
    const usine = this.usineRepository.create(createUsineDto); 
    return this.usineRepository.save(usine);
  }

  
  async findAll(): Promise<Usine[]> {
    return this.usineRepository.find();
  }

  async findOne(id: string): Promise<Usine> {
      const appointment = await this.usineRepository.findOneBy({ 
        _id: new ObjectId(id) 
      } as any);
      
      if (!appointment) {
        throw new NotFoundException(`Rendez-vous avec l'id ${id} non trouvé`);
      }
      
      return appointment;
    }
async update(id: string, updateUsineDto: UpdateUsineDto): Promise<Usine> {
    const usine = await this.findOne(id); 
    Object.assign(usine, updateUsineDto);

    return this.usineRepository.save(usine); 
  }

  
  async remove(id: string): Promise<void> {
    const usine = await this.findOne(id); 

    await this.usineRepository.remove(usine); 
  }
  async calculateSumByStatus(): Promise<{ activeSum: number; inactiveSum: number }> {
    const usines = await this.usineRepository.find();

    const activeSum = usines
      .filter((usine) => usine.statut === true) 
      .reduce((sum, usine) => sum + usine.nbrEmployee, 0);

    const inactiveSum = usines
      .filter((usine) => usine.statut === false) 
      .reduce((sum, usine) => sum + usine.nbrEmployee, 0);

    return { activeSum, inactiveSum };
  }
}

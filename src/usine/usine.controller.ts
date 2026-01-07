import { Body, Controller, Delete, Get, Param, Post, Put, UseInterceptors } from '@nestjs/common';
import { UsineService } from './usine.service';
import { CreateUsineDto } from './dto/create-usine.dto';
import { Usine } from './usine.entity';
import { UpdateUsineDto } from './dto/update-usine.dto';
import { UsineStatusNomPrenomInterceptor } from './usine-emna-messaoudi.interceptor';
import { UsineGateway } from './usine.gateway';

@Controller('usine')
@UseInterceptors(UsineStatusNomPrenomInterceptor)
export class UsineController {
  constructor(
    private readonly usineService: UsineService,
  ) {}

  // Créer une nouvelle usine
  @Post()
  async create(@Body() createUsineDto: CreateUsineDto): Promise<Usine> {
    return this.usineService.create(createUsineDto);
  }

  // Récupérer toutes les usines
  @Get()
  async findAll(): Promise<Usine[]> {
    return this.usineService.findAll();
  }

  // Récupérer une usine par ID
  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Usine> {
    return this.usineService.findOne(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateUsineDto: UpdateUsineDto,
  ): Promise<Usine> {
    return this.usineService.update(id, updateUsineDto);
  }

  // Supprimer une usine
  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    return this.usineService.remove(id);
  }

  @Get('stats/sum-by-status')
  async calculateSumByStatus() {
    const { activeSum, inactiveSum } = await this.usineService.calculateSumByStatus();
    return { activeSum, inactiveSum };
  }
}

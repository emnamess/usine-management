import { Module } from '@nestjs/common';
import { UsineService } from './usine.service';
import { UsineController } from './usine.controller';
import { Usine } from './usine.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsineGateway } from './usine.gateway';

@Module({
  imports: [
    TypeOrmModule.forFeature([Usine]) 
  ],
  providers: [UsineService,UsineGateway],
  controllers: [UsineController],
})
export class UsineModule {}

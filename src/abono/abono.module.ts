import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AbonoService } from './abono.service';
import { AbonoController } from './abono.controller';
import { Abono } from './entities/abono.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Abono])],
  controllers: [AbonoController],
  providers: [AbonoService],
})
export class AbonoModule {}

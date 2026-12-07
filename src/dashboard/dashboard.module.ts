import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { Venta } from '../venta/entities/venta.entity';
import { DetalleVenta } from '../venta/entities/detalle-venta.entity';
import { ProductoEntity } from '../producto/producto.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Venta, DetalleVenta, ProductoEntity])],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}

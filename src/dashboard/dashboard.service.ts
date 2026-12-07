import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThanOrEqual, Repository } from 'typeorm';
import { Venta } from '../venta/entities/venta.entity';
import { DetalleVenta } from '../venta/entities/detalle-venta.entity';
import { ProductoEntity } from '../producto/producto.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(Venta)
    private readonly ventaRepository: Repository<Venta>,
    @InjectRepository(DetalleVenta)
    private readonly detalleRepository: Repository<DetalleVenta>,
    @InjectRepository(ProductoEntity)
    private readonly productoRepository: Repository<ProductoEntity>,
  ) {}

  async getResumen() {
    const ventasMesRaw = await this.ventaRepository
      .createQueryBuilder('venta')
      .select('COALESCE(SUM(venta.total), 0)', 'totalMes')
      .addSelect('COUNT(venta.id)', 'cantidadVentas')
      .where('MONTH(venta.fecha) = MONTH(CURRENT_DATE())')
      .andWhere('YEAR(venta.fecha) = YEAR(CURRENT_DATE())')
      .getRawOne();

    const porCobrarRaw = await this.ventaRepository
      .createQueryBuilder('venta')
      .select('COALESCE(SUM(venta.saldoPendiente), 0)', 'totalPorCobrar')
      .where('venta.estatus = :estatus', { estatus: 'PENDIENTE' })
      .getRawOne();

    const ventasPorDiaRaw = await this.ventaRepository
      .createQueryBuilder('venta')
      .select("DATE_FORMAT(venta.fecha, '%d/%m')", 'dia')
      .addSelect('SUM(venta.total)', 'total')
      .where('MONTH(venta.fecha) = MONTH(CURRENT_DATE())')
      .andWhere('YEAR(venta.fecha) = YEAR(CURRENT_DATE())')
      .groupBy('dia')
      .orderBy('MIN(venta.fecha)', 'ASC')
      .getRawMany();

    const topProductosRaw = await this.detalleRepository
      .createQueryBuilder('detalle')
      .innerJoin('detalle.producto', 'producto')
      .select('producto.nombre', 'nombre')
      .addSelect('SUM(detalle.cantidad)', 'unidadesVendidas')
      .addSelect('SUM(detalle.cantidad * detalle.precioUnitario)', 'ingresosGenerados')
      .groupBy('producto.id')
      .addGroupBy('producto.nombre')
      .orderBy('unidadesVendidas', 'DESC')
      .limit(5)
      .getRawMany();

    const productosBajoStock = await this.productoRepository.find({
      where: { stock: LessThanOrEqual(5) },
      relations: { categoria: true },
      order: { stock: 'ASC' },
    });

    return {
      kpis: {
        totalVentasMes: Number(ventasMesRaw.totalMes),
        cantidadVentasMes: Number(ventasMesRaw.cantidadVentas),
        totalPorCobrar: Number(porCobrarRaw.totalPorCobrar),
        alertasStock: productosBajoStock.length,
      },
      ventasPorDia: ventasPorDiaRaw.map((item) => ({
        dia: item.dia,
        total: Number(item.total),
      })),
      topProductos: topProductosRaw.map((item) => ({
        nombre: item.nombre,
        unidadesVendidas: Number(item.unidadesVendidas),
        ingresosGenerados: Number(item.ingresosGenerados),
      })),
      productosBajoStock,
    };
  }
}

import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { CreateAbonoDto } from './dto/create-abono.dto';
import { UpdateAbonoDto } from './dto/update-abono.dto';
import { Abono } from './entities/abono.entity';
import { Venta } from 'src/venta/entities/venta.entity';

@Injectable()
export class AbonoService {
  constructor(private readonly dataSource: DataSource) {}

  async registrarAbono(dto: CreateAbonoDto, cajeroEmail: string): Promise<{ abono: Abono; venta: Venta }> {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const venta = await queryRunner.manager.findOne(Venta, {
        where: { id: dto.ventaId },
      });

      if (!venta) {
        throw new NotFoundException(`La venta con ID ${dto.ventaId} no existe`);
      }

      if (venta.estatus === 'PAGADO' || Number(venta.saldoPendiente) <= 0) {
        throw new BadRequestException('Esta venta ya se encuentra liquidada en su totalidad');
      }

      const saldoActual = Number(venta.saldoPendiente);
      const montoAbono = Number(dto.monto);

      if (montoAbono > saldoActual) {
        throw new BadRequestException(
          `El abono ($${montoAbono}) excede el saldo pendiente de la venta ($${saldoActual.toFixed(2)})`,
        );
      }

      const nuevoAbono = queryRunner.manager.create(Abono, {
        monto: montoAbono,
        metodoPago: dto.metodoPago,
        referencia: dto.referencia,
        cajero: cajeroEmail,
        venta,
      });
      const abonoGuardado = await queryRunner.manager.save(nuevoAbono);

      const nuevoSaldo = Number((saldoActual - montoAbono).toFixed(2));
      venta.saldoPendiente = nuevoSaldo;
      if (nuevoSaldo === 0) {
        venta.estatus = 'PAGADO';
      }

      const ventaActualizada = await queryRunner.manager.save(venta);

      await queryRunner.commitTransaction();
      return { abono: abonoGuardado, venta: ventaActualizada };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  findAll() {
    return `This action returns all abono`;
  }

  findOne(id: number) {
    return `This action returns a #${id} abono`;
  }

  update(id: number, updateAbonoDto: UpdateAbonoDto) {
    return `This action updates a #${id} abono`;
  }

  remove(id: number) {
    return `This action removes a #${id} abono`;
  }
}

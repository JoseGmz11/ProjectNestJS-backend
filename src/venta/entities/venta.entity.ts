import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { DetalleVenta } from './detalle-venta.entity';
import { Cliente } from 'src/cliente/entities/cliente.entity';
import { Abono } from 'src/abono/entities/abono.entity';

@Entity({ name: 'ventas'})
export class Venta {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'varchar', length: 30, unique: true})
    folio!: string;

    @CreateDateColumn()
    fecha!: Date;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    total!: number;

    @Column({ name: 'saldo_pendiente', type: 'decimal', precision: 10, scale: 2, default: 0 })
    saldoPendiente!: number;

    @Column({ name: 'tipo_pago', type: 'varchar', length: 20, default: 'CONTADO' })
    tipoPago!: 'CONTADO' | 'CREDITO';

    @Column({ type: 'varchar', length: 20, default: 'PAGADO' })
    estatus!: 'PAGADO' | 'PENDIENTE';

    @Column({ type: 'varchar', length: 100 })
    cajero!: string;

    @ManyToOne(() => Cliente, (cliente) => cliente.ventas, { nullable: true })
    @JoinColumn({ name: 'cliente_id' })
    cliente?: Cliente | null;

    @OneToMany(() => DetalleVenta, (detalle) => detalle.venta, { cascade: true })
    detalles!: DetalleVenta[];

    @OneToMany(() => Abono, (abono) => abono.venta)
    abonos!: Abono[];
}

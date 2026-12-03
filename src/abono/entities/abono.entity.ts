import { Column, Entity, CreateDateColumn, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Venta } from 'src/venta/entities/venta.entity';

@Entity({ name: 'abonos' })
export class Abono {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    monto!: number;

    @Column({ name: 'metodoPago', type: 'varchar', length: 20 })
    metodoPago!: 'EFECTIVO' | 'TRANSFERENCIA';

    @Column({ type: 'varchar', length: 100, nullable: true })
    referencia?: string;

    @CreateDateColumn()
    fecha!: Date;

    @Column({ type: 'varchar', length: 100 })
    cajero!: string;

    @ManyToOne(() => Venta, (venta) => venta.abonos, {onDelete: 'CASCADE' })
    @JoinColumn({ name: 'venta_id' })
    venta!: Venta;
}

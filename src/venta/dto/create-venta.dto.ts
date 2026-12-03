import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsInt, IsIn, IsOptional, Min, ValidateNested } from 'class-validator';

export class DetalleVentaDto{
    @IsInt()
    @Min(1)
    productoId!: number;

    @IsInt()
    @Min(1, { message: 'La cantidad mínima por producto es 1' })
    cantidad!: number;
}

export class CreateVentaDto {
    @IsIn(['CONTADO', 'CREDITO'], { message: 'El tipo de pago debe ser CONTADO o CREDITO' })
    tipoPago!: 'CONTADO' | 'CREDITO';

    @IsOptional()
    @IsInt()
    @Min(1)
    clienteId?: number;

    @IsArray()
    @ArrayMinSize(1, { message: 'El carrito debe contener al menos un producto' })
    @ValidateNested({ each: true })
    @Type(() => DetalleVentaDto)
    detalles!: DetalleVentaDto[];
}

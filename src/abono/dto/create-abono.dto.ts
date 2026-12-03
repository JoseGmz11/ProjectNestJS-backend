import { IsIn, IsInt, IsNumber, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreateAbonoDto {
  @IsInt()
  @Min(1)
  ventaId!: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01, { message: 'El monto del abono debe ser mayor a 0' })
  monto!: number;

  @IsIn(['EFECTIVO', 'TRANSFERENCIA'], { message: 'Método de pago inválido' })
  metodoPago!: 'EFECTIVO' | 'TRANSFERENCIA';

  @IsOptional()
  @IsString()
  @MaxLength(100)
  referencia?: string;
}